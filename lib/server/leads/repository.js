import 'server-only';
import { randomInt } from 'node:crypto';
import { setTimeout } from 'node:timers/promises';
import { getStore, StorageError } from '../storage/store.js';
import { consolidatedSchema, leadId, recordedLead } from '../validation/enquiry.js';

export const recordPrefix = 'leads/records/';
export const archivePath = 'leads.json';
export const recordPath = (id) => `${recordPrefix}${leadId.parse(id)}.json`;

export function decodeLead(value, expectedId) {
  const verified = recordedLead.safeParse(value);
  if (!verified.success || (expectedId && verified.data.id !== expectedId)) throw new StorageError('invalid-json');
  return verified.data;
}

function samePayload(lead, fields) {
  return ['parentName', 'phone', 'grade', 'board', 'message'].every((key) => lead[key] === fields[key]);
}

const newestFirst = (a, b) => b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id);

export function createLeadRepository(store, now = () => new Date()) {
  async function find(candidate) {
    const parsed = leadId.safeParse(candidate);
    if (!parsed.success) return null;
    const item = await store.read(recordPath(parsed.data));
    return item ? decodeLead(item.value, parsed.data) : null;
  }

  async function accept(id, fields) {
    const validId = leadId.parse(id);
    const lead = recordedLead.parse({
      schemaVersion: 1, id: validId, createdAt: now().toISOString(), parentName: fields.parentName, phone: fields.phone,
      grade: fields.grade, board: fields.board, message: fields.message, consentVersion: 1, source: 'equbal-website',
      ...(fields.sourcePage ? { sourcePage: fields.sourcePage } : {}),
    });
    let existing;
    if (store.kind === 'file') {
      const result = await store.createEnquiry(validId, lead);
      if (result.created) return { lead: result.created, created: true };
      existing = result.existing;
    } else {
      if (await store.create(recordPath(validId), lead)) return { lead, created: true };
      existing = await find(validId);
    }
    if (!existing) throw new StorageError('unavailable');
    if (!samePayload(existing, lead)) return { conflict: true };
    return { lead: existing, created: false };
  }

  async function consolidated({ rebuild = false } = {}) {
    if (store.kind === 'file') return consolidatedSchema.parse((await store.read(archivePath)).value);
    for (let attempt = 0; attempt < 8; attempt++) {
      let snapshot;
      try {
        snapshot = await store.read(archivePath);
      } catch (error) {
        if (!rebuild || error.code !== 'invalid-json' || !error.etag) throw error;
        snapshot = { etag: error.etag };
      }
      const current = snapshot ? consolidatedSchema.safeParse(snapshot.value) : null;
      if (current && !current.success && !rebuild) throw new StorageError('invalid-json');
      const known = new Map((current?.success ? current.data.leads : []).map((record) => [record.id, record]));
      const added = new Map();
      let pending = [];
      const pull = async (id) => {
        const lead = await find(id);
        if (!lead) throw new StorageError('unavailable');
        added.set(id, lead);
      };
      for await (const key of store.list(recordPrefix)) {
        const parsed = leadId.safeParse(key.slice(recordPrefix.length, -'.json'.length));
        if (!key.endsWith('.json') || !parsed.success || recordPath(parsed.data) !== key) throw new StorageError('invalid-json');
        if (rebuild || !known.has(parsed.data)) pending.push(parsed.data);
        if (pending.length === 10) { await Promise.all(pending.map(pull)); pending = []; }
      }
      await Promise.all(pending.map(pull));
      if (rebuild && current && !current.success && added.size === 0) throw new StorageError('invalid-json');
      if (!rebuild && current?.success && added.size === 0) {
        if ((await store.read(archivePath))?.etag === snapshot.etag) return current.data;
      } else {
        const union = new Map([...known, ...added]);
        const materialized = { schemaVersion: 1, updatedAt: now().toISOString(), leads: [...union.values()].sort(newestFirst) };
        const saved = snapshot ? await store.compareAndSet(archivePath, snapshot.etag, materialized) : await store.create(archivePath, materialized);
        if (saved) return materialized;
      }
      await setTimeout(randomInt(12, 48));
    }
    throw new StorageError('contention');
  }

  return { accept, find, findByRequest: store.findByRequest ?? find, consolidated, updateStatus: (id, status) => {
    if (!store.updateStatus) throw new StorageError('configuration');
    return store.updateStatus(id, status);
  } };
}

export function getLeadRepository() { return createLeadRepository(getStore()); }
export function getConsolidatedLeads(options) { return getLeadRepository().consolidated(options); }
