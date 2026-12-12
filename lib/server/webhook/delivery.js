import 'server-only';
import { randomInt, randomUUID } from 'node:crypto';
import { deliveryState, pendingDelivery as pending } from './state.js';
import { createLeadRepository, recordPrefix } from '../leads/repository.js';
import { getStore, StorageError } from '../storage/store.js';
import { leadId } from '../validation/enquiry.js';

const maxAttempts = 7;
const leaseDuration = 45_000;
const attemptTimeout = 6000;
const maximumBackoff = 6 * 60 * 60_000;
const stamp = (value) => new Date(value).toISOString();
export const deliveryPath = (id) => `leads/delivery/${leadId.parse(id)}.json`;

export function decodeDelivery(value) {
  const validated = deliveryState.safeParse(value);
  if (!validated.success) throw new StorageError('invalid-json');
  return validated.data;
}

export function restoredDelivery(state) {
  const clean = state ? decodeDelivery(state) : pending();
  if (clean.status === 'delivered') return clean;
  return { ...clean, status: 'failed', failure: 'restored-unconfirmed', nextAttemptAt: null, leaseToken: null, leaseExpiresAt: null };
}

function safeDelivery(state) {
  // Lease tokens are only useful inside the worker, never to an operator or integration client.
  const { status, attempts, lastAttemptAt, nextAttemptAt, acknowledgedAt, failure } = state;
  return { status, attempts, lastAttemptAt, nextAttemptAt, acknowledgedAt, failure };
}

function retryAfter(header, now) {
  if (!header) return 0;
  const duration = /^\d+$/.test(header) ? Number(header) * 1000 : Date.parse(header) - now;
  return Number.isFinite(duration) ? Math.max(duration, 0) : 0;
}

function webhookUrl({ url, local }) {
  try {
    const endpoint = new URL(url);
    if (endpoint.username || endpoint.password || endpoint.hash) return null;
    const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(endpoint.hostname);
    if (local) return loopback && ['http:', 'https:'].includes(endpoint.protocol) ? endpoint : null;
    return endpoint.protocol === 'https:' && !loopback ? endpoint : null;
  } catch { return null; }
}

export function createWebhookDelivery(store, repository, config) {
  const now = config.now ?? Date.now;
  const fetcher = config.fetch ?? fetch;

  async function read(id) {
    const key = deliveryPath(id);
    const item = await store.read(key);
    return safeDelivery(item ? decodeDelivery(item.value) : pending());
  }

  async function postLead(lead) {
    const endpoint = webhookUrl(config);
    if (!endpoint) return { failure: 'configuration', retryable: true };
    try {
      const response = await fetcher(endpoint, {
        method: 'POST', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(attemptTimeout),
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': lead.id,
          ...(config.secret ? { Authorization: `Bearer ${config.secret}` } : {}) },
        body: JSON.stringify({ id: lead.id, parentName: lead.parentName, phone: lead.phone,
          grade: lead.grade, board: lead.board, message: lead.message, createdAt: lead.createdAt, source: lead.source }),
      });
      // Acknowledgement only records the HTTP handoff, not downstream workflow completion.
      void response.body?.cancel().catch(() => {});
      if (response.ok) return { acknowledged: true };
      if (response.status === 429 || response.status >= 500 || response.status === 408) {
        return { failure: response.status === 429 ? 'rate-limit' : 'upstream', retryable: true,
          retryAfter: retryAfter(response.headers.get('retry-after'), now()) };
      }
      return { failure: 'rejected', retryable: false };
    } catch (error) {
      return { failure: error.name === 'TimeoutError' || error.name === 'AbortError' ? 'timeout' : 'network', retryable: true };
    }
  }

  async function retry(candidate, { force = false } = {}) {
    const parsed = leadId.safeParse(candidate);
    if (!parsed.success) return null;
    const lead = await repository.find(parsed.data);
    if (!lead) return null;
    const key = deliveryPath(lead.id);
    const current = await store.read(key);
    const old = current ? decodeDelivery(current.value) : pending();
    const at = now();
    if (old.status === 'delivered' || (old.leaseExpiresAt && Date.parse(old.leaseExpiresAt) > at)) return safeDelivery(old);
    if (!force && (old.attempts >= maxAttempts || (old.status === 'failed' && (!old.nextAttemptAt || Date.parse(old.nextAttemptAt) > at)))) {
      if (old.status === 'delivering') {
        const exhausted = { ...old, status: 'failed', failure: 'timeout', leaseToken: null, leaseExpiresAt: null };
        if (await store.compareAndSet(key, current.etag, exhausted)) return safeDelivery(exhausted);
        return read(lead.id);
      }
      return safeDelivery(old);
    }
    const claim = { ...old, status: 'delivering', attempts: old.attempts + 1, lastAttemptAt: stamp(at), nextAttemptAt: null,
      failure: null, leaseToken: randomUUID(), leaseExpiresAt: stamp(at + leaseDuration) };
    const acquired = current ? await store.compareAndSet(key, current.etag, claim) : await store.create(key, claim);
    if (!acquired) return read(lead.id);

    const outcome = await postLead(lead);
    const finishedAt = now();
    const wait = Math.min(maximumBackoff, Math.max(outcome.retryAfter ?? 0, 45_000 * 2 ** Math.min(claim.attempts - 1, 8) + randomInt(0, 6000)));
    const final = { ...claim, status: outcome.acknowledged ? 'delivered' : 'failed',
      acknowledgedAt: outcome.acknowledged ? stamp(finishedAt) : null, failure: outcome.failure ?? null,
      nextAttemptAt: outcome.retryable && claim.attempts < maxAttempts ? stamp(finishedAt + wait) : null,
      leaseToken: null, leaseExpiresAt: null };
    const head = await store.read(key);
    if (head && decodeDelivery(head.value).leaseToken === claim.leaseToken && await store.compareAndSet(key, head.etag, final)) return safeDelivery(final);
    return read(lead.id);
  }

  async function processDue({ limit = 20 } = {}) {
    const cursorPath = 'leads/worker/cursor.json';
    const cursor = await store.read(cursorPath);
    const resume = cursor?.value?.cursor ?? undefined;
    if (resume !== undefined && typeof resume !== 'string') throw new StorageError('invalid-json');
    const page = await store.listPage(recordPrefix, { limit, cursor: resume });
    let queued = 0;
    async function handle(record) {
      if (!record.startsWith(recordPrefix) || !record.endsWith('.json')) throw new StorageError('invalid-json');
      const id = record.slice(recordPrefix.length, -'.json'.length);
      const state = await read(id);
      const dueAt = state.nextAttemptAt && Date.parse(state.nextAttemptAt) <= now();
      if (state.status === 'pending' || state.status === 'delivering' || (state.status === 'failed' && dueAt)) {
        queued++;
        await retry(id);
      }
    }
    for (let slot = 0; slot < page.paths.length; slot += 4) await Promise.all(page.paths.slice(slot, slot + 4).map(handle));
    const progress = { cursor: page.cursor ?? null };
    if (cursor) await store.compareAndSet(cursorPath, cursor.etag, progress);
    else await store.create(cursorPath, progress);
    return { scanned: page.paths.length, queued };
  }

  return { read, retry, processDue };
}

export function getDelivery() {
  const store = getStore();
  return createWebhookDelivery(store, createLeadRepository(store), {
    url: process.env.N8N_WEBHOOK_URL, secret: process.env.N8N_WEBHOOK_SECRET, local: store.kind === 'synthetic' || store.local,
  });
}
export function readDelivery(id) { return getDelivery().read(id); }
export function retryDelivery(id, options) { return getDelivery().retry(id, options); }
