import 'server-only';
import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from 'node:crypto';
import { z } from 'zod';
import { createLeadRepository, decodeLead, recordPath } from './repository.js';
import { consolidatedSchema } from '../validation/enquiry.js';
import { decodeDelivery, deliveryPath, restoredDelivery } from '../webhook/delivery.js';
import { StorageError } from '../storage/store.js';

const envelope = z.strictObject({
  schemaVersion: z.literal(1), algorithm: z.literal('aes-256-gcm'),
  iv: z.base64(), tag: z.base64(), data: z.base64(),
});

export function backupKey(value) {
  const key = typeof value === 'string' && /^[A-Za-z0-9+/]{43}=$/.test(value) ? Buffer.from(value, 'base64') : null;
  if (!key || key.length !== 32) throw new StorageError('configuration');
  return key;
}

export function seal(payload, key) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const text = JSON.stringify(payload);
  const sha256 = createHash('sha256').update(text).digest('hex');
  const data = Buffer.concat([cipher.update(JSON.stringify({ text, sha256 }), 'utf8'), cipher.final()]);
  return { schemaVersion: 1, algorithm: 'aes-256-gcm', iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64'), data: data.toString('base64') };
}

export function unseal(value, key) {
  try {
    const item = envelope.parse(value);
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(item.iv, 'base64'), { authTagLength: 16 });
    decipher.setAuthTag(Buffer.from(item.tag, 'base64'));
    const { text, sha256 } = JSON.parse(Buffer.concat([decipher.update(Buffer.from(item.data, 'base64')), decipher.final()]).toString('utf8'));
    if (createHash('sha256').update(text).digest('hex') !== sha256) throw new Error('Checksum mismatch');
    const snapshot = JSON.parse(text);
    const archive = consolidatedSchema.parse(snapshot.archive);
    if (!Array.isArray(snapshot.delivery) || archive.leads.length !== snapshot.delivery.length) throw new Error('Incomplete backup');
    return { archive, delivery: snapshot.delivery.map((state) => state ? decodeDelivery(state) : null) };
  } catch (cause) {
    throw new StorageError('invalid-json', { cause });
  }
}

export async function createBackup(store, secret) {
  const key = backupKey(secret);
  const snapshot = store.kind === 'file' ? await store.snapshotForBackup() : null;
  const archive = snapshot ? {
    schemaVersion: 1, updatedAt: snapshot.updatedAt ?? new Date().toISOString(), leads: snapshot.leads,
  } : await createLeadRepository(store).consolidated();
  const delivery = [];
  for (let offset = 0; offset < archive.leads.length; offset += 10) {
    const batch = await Promise.all(archive.leads.slice(offset, offset + 10).map(async ({ id }) => {
      if (snapshot) return snapshot.notifications[id];
      const state = await store.read(deliveryPath(id));
      return state ? decodeDelivery(state.value) : null;
    }));
    delivery.push(...batch);
  }
  const createdAt = new Date().toISOString();
  const path = `backups/${createdAt.replaceAll(':', '-')}/${randomUUID()}.json`;
  const encrypted = seal({ archive, delivery }, key);
  const saved = snapshot ? await store.writeBackup(path, encrypted) : await store.create(path, encrypted);
  if (!saved) throw new StorageError('contention');
  return { path, createdAt, count: archive.leads.length, ...(snapshot && { sha256: saved }) };
}

export async function restoreBackup(target, encrypted, secret) {
  if (!['synthetic', 'isolated'].includes(target.kind)) throw new StorageError('configuration');
  const { archive, delivery } = unseal(encrypted, backupKey(secret));
  const repository = createLeadRepository(target);
  for (const [index, lead] of archive.leads.entries()) {
    const path = recordPath(lead.id);
    const existing = await target.read(path);
    if (existing) {
      if (JSON.stringify(decodeLead(existing.value, lead.id)) !== JSON.stringify(lead)) throw new StorageError('contention');
      continue;
    }
    // Initialize delivery before copying the lead so a retry worker cannot send a restored record.
    const statusPath = deliveryPath(lead.id);
    const status = restoredDelivery(delivery[index]);
    if (!await target.create(statusPath, status)) {
      const current = await target.read(statusPath);
      if (!current || JSON.stringify(decodeDelivery(current.value)) !== JSON.stringify(status)) throw new StorageError('contention');
    }
    if (!await target.create(path, lead)) {
      const concurrent = await target.read(path);
      if (!concurrent || JSON.stringify(decodeLead(concurrent.value, lead.id)) !== JSON.stringify(lead)) throw new StorageError('contention');
    }
  }
  const current = await repository.consolidated({ rebuild: true });
  const ids = new Set(current.leads.map(({ id }) => id));
  if (!archive.leads.every(({ id }) => ids.has(id))) throw new StorageError('unavailable');
  return { restored: archive.leads.length, total: current.leads.length };
}
