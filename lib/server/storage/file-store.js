import 'server-only';
import { createHash, randomUUID } from 'node:crypto';
import { access, open, link, rename, unlink, mkdir, realpath, lstat, readFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { z } from 'zod';
import { recordedLead, leadId } from '../validation/enquiry.js';
import { leadStatuses } from '../leads/lead-status.js';
import { deliveryState, pendingDelivery } from '../webhook/state.js';
import { StorageError } from './storage-error.js';

const time = z.iso.datetime({ precision: 3 });
const fileLead = recordedLead.required({ status: true, updatedAt: true, statusUpdatedAt: true, idempotencyKey: true });
const schema = z.strictObject({
  schemaVersion: z.literal(1),
  updatedAt: time.nullable(),
  leads: z.array(fileLead),
  notifications: z.record(leadId, deliveryState),
  operations: z.record(z.string(), z.strictObject({ value: z.json(), expiresAt: z.number().optional() })),
}).refine(state => new Set(state.leads.map(row => row.id)).size === state.leads.length &&
  new Set(state.leads.map(row => row.idempotencyKey)).size === state.leads.length &&
  state.leads.every(row => Object.hasOwn(state.notifications, row.id)));
const recordPrefix = 'leads/records/';
const deliveryPrefix = 'leads/delivery/';
const tag = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const nested = (parent, child) => {
  const path = relative(parent, child);
  return !path || (!isAbsolute(path) && path !== '..' && !path.startsWith('..' + sep));
};

export function filePath(env = process.env) {
  if (!env.LEADS_FILE_PATH && env.NODE_ENV === 'development') return resolve(/* turbopackIgnore: true */ '.local-data/leads.json');
  if (!isAbsolute(env.LEADS_FILE_PATH || '')) throw new StorageError('configuration');
  return resolve(env.LEADS_FILE_PATH);
}

function assertPrivatePath(path, root, hosted) {
  if (dirname(path).split(sep).some(part => /^(?:hbuilds|public_html|public|current|\.next)$/i.test(part)) ||
    (nested(root, path) && (hosted || !nested(join(root, '.local-data'), path)))) {
    throw new StorageError('configuration');
  }
}

async function resolvedDirectory(path, create) {
  try { return await realpath(path); }
  catch (error) {
    if (!create || error.code !== 'ENOENT' || path === dirname(path)) throw error;
    // A dangling symlink is not a new directory. Reject it before mkdir.
    try { await lstat(path); throw new StorageError('configuration'); }
    catch (cause) { if (cause.code !== 'ENOENT') throw cause; }
    return join(/* turbopackIgnore: true */ await resolvedDirectory(dirname(path), true), basename(path));
  }
}

async function verifiedPath(path, hosted, { create = false, inside } = {}) {
  if (!isAbsolute(path)) throw new StorageError('configuration');
  const cwd = /* turbopackIgnore: true */ process.cwd();
  assertPrivatePath(resolve(path), cwd, hosted);
  const directory = await resolvedDirectory(dirname(path), create);
  const actual = join(/* turbopackIgnore: true */ directory, basename(path));
  assertPrivatePath(actual, await realpath(cwd), hosted);
  if (inside && !nested(inside, actual)) throw new StorageError('configuration');
  if (create) await mkdir(directory, { recursive: true, mode: 0o700 });
  if (hosted && process.platform !== 'win32' && ((await lstat(directory)).mode & 0o077)) {
    throw new StorageError('permissions');
  }
  return actual;
}

async function syncDirectory(path) {
  if (process.platform === 'win32') return;
  const handle = await open(dirname(path), 'r');
  try { await handle.sync(); } finally { await handle.close(); }
}

export async function publishJson(path, value, { exclusive = false } = {}) {
  const temp = join(dirname(path), '.' + basename(path) + '.' + randomUUID() + '.tmp');
  try {
    const handle = await open(temp, 'wx', 0o600);
    try {
      await handle.writeFile(JSON.stringify(value, null, 2) + '\n', 'utf8');
      await handle.sync();
    } finally { await handle.close(); }
    if (exclusive) await link(temp, path);
    else {
      for (let attempt = 0; ; attempt++) {
        try { await rename(temp, path); break; }
        catch (error) {
          if (process.platform !== 'win32' || !['EPERM', 'EBUSY', 'EACCES'].includes(error.code) || attempt === 5) throw error;
          await setTimeout(15 * (attempt + 1));
        }
      }
    }
    await syncDirectory(path);
  } finally {
    await unlink(temp).catch(error => { if (error.code !== 'ENOENT') throw error; });
  }
}

export async function initializeStore(path, { hosted = false, importData } = {}) {
  const template = schema.parse(JSON.parse(await readFile(new URL('../../../data/leads.json', import.meta.url), 'utf8')));
  if (template.leads.length || Object.keys(template.notifications).length || Object.keys(template.operations).length) {
    throw new StorageError('invalid-template');
  }
  const actual = await verifiedPath(path, hosted, { create: true });
  await publishJson(actual, schema.parse(importData ?? template), { exclusive: true });
}

async function readState(path, hosted) {
  try {
    const attributes = await lstat(path);
    if (!attributes.isFile()) throw new StorageError('configuration');
    if (hosted && process.platform !== 'win32' && (attributes.mode & 0o077)) throw new StorageError('permissions');
    return schema.parse(JSON.parse(await readFile(path, 'utf8')));
  } catch (cause) {
    if (cause instanceof StorageError) throw cause;
    const code = cause instanceof SyntaxError || cause instanceof z.ZodError ? 'invalid-json' :
      cause.code === 'ENOENT' ? 'missing' : ['EACCES', 'EPERM'].includes(cause.code) ? 'permissions' : 'unavailable';
    throw new StorageError(code, { cause });
  }
}

function idAt(key, prefix) {
  return key.startsWith(prefix) && key.endsWith('.json') ? leadId.parse(key.slice(prefix.length, -5)) : null;
}

function entry(state, key) {
  if (key === 'leads.json') return {
    schemaVersion: 1, updatedAt: state.updatedAt ?? '1970-01-01T00:00:00.000Z', leads: state.leads,
  };
  const id = idAt(key, recordPrefix);
  if (id) return state.leads.find(row => row.id === id);
  const deliveryId = idAt(key, deliveryPrefix);
  if (deliveryId) return state.notifications[deliveryId];
  const item = Object.hasOwn(state.operations, key) && state.operations[key];
  if (item && (!item.expiresAt || item.expiresAt > Date.now())) return item.value;
}

export function createFileStore(path, { hosted = false, local = false } = {}) {
  const actual = async () => {
    try { return await verifiedPath(path, hosted); }
    catch (cause) { throw cause instanceof StorageError ? cause : new StorageError(cause.code === 'ENOENT' ? 'missing' : ['EACCES', 'EPERM'].includes(cause.code) ? 'permissions' : 'unavailable', { cause }); }
  };
  const snapshot = async () => readState(await actual(), hosted);
  async function withLock(operation) {
    const file = await actual();
    const lock = file + '.lock';
    let handle;
    const deadline = Date.now() + 6000;
    while (!handle) {
      try { handle = await open(lock, 'wx', 0o600); }
      catch (cause) {
        if (cause.code !== 'EEXIST' && !(process.platform === 'win32' && ['EPERM', 'EBUSY'].includes(cause.code))) throw new StorageError('lock-unavailable', { cause });
        if (Date.now() >= deadline) throw new StorageError('contention', { cause });
        await setTimeout(12 + Math.random() * 32);
      }
    }
    try {
      await handle.writeFile(JSON.stringify({ pid: process.pid, acquiredAt: new Date().toISOString() }));
      return await operation(file);
    } finally {
      // Stop all writers before removing an orphan lock during recovery.
      await handle.close();
      await unlink(lock);
    }
  }
  async function change(mutate) {
    return withLock(async file => {
      const state = await readState(file, hosted);
      const result = mutate(state);
      if (!result) return result;
      for (const [key, value] of Object.entries(state.operations)) {
        if (value.expiresAt && value.expiresAt <= Date.now()) delete state.operations[key];
      }
      state.updatedAt = new Date().toISOString();
      try { await publishJson(file, schema.parse(state)); }
      catch (cause) { throw new StorageError('write-failed', { cause }); }
      return result;
    });
  }

  async function write(key, value, { etag, ttlDays } = {}) {
    return change(state => {
      const old = entry(state, key);
      if (etag ? old === undefined || tag(old) !== etag : old !== undefined) return false;
      if (key === 'leads.json') throw new StorageError('configuration');
      const id = idAt(key, recordPrefix);
      const deliveryId = idAt(key, deliveryPrefix);
      if (id) {
        if (old || value.id !== id) throw new StorageError('configuration');
        state.leads.push(fileLead.parse({
          ...value, status: value.status ?? 'new', updatedAt: value.updatedAt ?? value.createdAt,
          statusUpdatedAt: value.statusUpdatedAt ?? value.createdAt, idempotencyKey: value.idempotencyKey ?? id,
        }));
        state.notifications[id] ??= pendingDelivery();
      } else if (deliveryId) {
        state.notifications[deliveryId] = deliveryState.parse(value);
      } else {
        Object.defineProperty(state.operations, key, { enumerable: true, configurable: true, value: {
          value, ...(ttlDays ? { expiresAt: Date.now() + ttlDays * 86400000 } : {}),
        } });
      }
      return true;
    });
  }

  return {
    kind: 'file', local, snapshot,
    snapshotForBackup: () => withLock(file => readState(file, hosted)),
    async check() {
      const file = await actual();
      await readState(file, hosted);
      try {
        await access(file, constants.R_OK | constants.W_OK);
        await access(dirname(file), constants.R_OK | constants.W_OK | constants.X_OK);
      } catch (cause) { throw new StorageError('permissions', { cause }); }
    },
    async findByRequest(key) {
      const idempotencyKey = leadId.parse(key);
      return (await snapshot()).leads.find(row => row.idempotencyKey === idempotencyKey) ?? null;
    },
    async createEnquiry(key, value) {
      const idempotencyKey = leadId.parse(key);
      let existing;
      const created = await change(state => {
        existing = state.leads.find(row => row.idempotencyKey === idempotencyKey);
        if (existing) return false;
        const row = fileLead.parse({
          ...value, id: randomUUID(), idempotencyKey, status: 'new',
          updatedAt: value.createdAt, statusUpdatedAt: value.createdAt,
        });
        state.leads.push(row);
        state.notifications[row.id] = pendingDelivery();
        return row;
      });
      return { created, existing };
    },
    async writeBackup(key, value) {
      if (!/^backups\/[-\dTZ.]+\/[a-f\d-]{36}\.json$/i.test(key)) throw new StorageError('configuration');
      const root = dirname(await actual());
      const file = await verifiedPath(join(root, key), hosted, { create: true, inside: root });
      await publishJson(file, value, { exclusive: true });
      const expected = createHash('sha256').update(JSON.stringify(value, null, 2) + '\n').digest('hex');
      const actualDigest = createHash('sha256').update(await readFile(/* turbopackIgnore: true */ file)).digest('hex');
      if (expected !== actualDigest) throw new StorageError('invalid-json');
      return actualDigest;
    },
    async read(key) {
      const value = entry(await snapshot(), key);
      return value === undefined ? null : { value, etag: tag(value) };
    },
    create: (key, value, options) => write(key, value, options),
    compareAndSet: (key, etag, value, options) => write(key, value, { ...options, etag }),
    async listPage(prefix, { limit = 200, cursor } = {}) {
      const keys = (await snapshot()).leads.map(row => recordPrefix + row.id + '.json').sort();
      const paths = keys.filter(key => key.startsWith(prefix) && (!cursor || key > cursor)).slice(0, limit + 1);
      return { paths: paths.slice(0, limit), cursor: paths.length > limit ? paths[limit - 1] : undefined };
    },
    async updateStatus(id, status) {
      leadId.parse(id);
      z.enum(leadStatuses).parse(status);
      return change(state => {
        const lead = state.leads.find(row => row.id === id);
        if (!lead) return null;
        if (lead.status !== status) {
          lead.status = status;
          lead.updatedAt = lead.statusUpdatedAt = new Date().toISOString();
        }
        return lead;
      });
    },
  };
}
