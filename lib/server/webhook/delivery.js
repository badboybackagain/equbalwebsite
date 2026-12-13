import 'server-only';
import { randomUUID } from 'node:crypto';
import { deliveryState, pendingDelivery as pending } from './state.js';
import { createLeadRepository } from '../leads/repository.js';
import { getStore, StorageError } from '../storage/store.js';
import { leadId } from '../validation/enquiry.js';

const leaseDuration = 45_000;
const attemptTimeout = 6000;
const stamp = (value) => new Date(value).toISOString();
export const deliveryPath = (id) => `leads/delivery/${leadId.parse(id)}.json`;

export function decodeDelivery(value) {
  const validated = deliveryState.safeParse(value);
  if (!validated.success) throw new StorageError('invalid-json');
  return validated.data;
}

function safeDelivery(state) {
  // Lease tokens are only useful inside the worker, never to an operator or integration client.
  const { status, attempts, lastAttemptAt, nextAttemptAt, acknowledgedAt, failure } = state;
  return { status, attempts, lastAttemptAt, nextAttemptAt, acknowledgedAt, failure };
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
    if (!endpoint || !config.secret?.trim()) return { failure: 'configuration' };
    try {
      const response = await fetcher(endpoint, {
        method: 'POST', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(attemptTimeout),
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': lead.id,
          Authorization: `Bearer ${config.secret}` },
        body: JSON.stringify({ id: lead.id, parentName: lead.parentName, phone: lead.phone,
          grade: lead.grade, board: lead.board, message: lead.message, createdAt: lead.createdAt, source: lead.source }),
      });
      // Acknowledgement only records the HTTP handoff, not downstream workflow completion.
      void response.body?.cancel().catch(() => {});
      if (response.ok) return { acknowledged: true };
      if (response.status === 429 || response.status >= 500 || response.status === 408) {
        return { failure: response.status === 429 ? 'rate-limit' : 'upstream' };
      }
      return { failure: 'rejected' };
    } catch (error) {
      return { failure: error.name === 'TimeoutError' || error.name === 'AbortError' ? 'timeout' : 'network' };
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
    if (!force && old.status !== 'pending') return safeDelivery(old);
    const claim = { ...old, status: 'delivering', attempts: old.attempts + 1, lastAttemptAt: stamp(at), nextAttemptAt: null,
      failure: null, leaseToken: randomUUID(), leaseExpiresAt: stamp(at + leaseDuration) };
    const acquired = current ? await store.compareAndSet(key, current.etag, claim) : await store.create(key, claim);
    if (!acquired) return read(lead.id);

    const outcome = await postLead(lead);
    const finishedAt = now();
    const final = { ...claim, status: outcome.acknowledged ? 'delivered' : 'failed',
      acknowledgedAt: outcome.acknowledged ? stamp(finishedAt) : null, failure: outcome.failure ?? null,
      nextAttemptAt: null,
      leaseToken: null, leaseExpiresAt: null };
    const head = await store.read(key);
    if (head && decodeDelivery(head.value).leaseToken === claim.leaseToken && await store.compareAndSet(key, head.etag, final)) return safeDelivery(final);
    return read(lead.id);
  }

  return { read, retry };
}

export function getDelivery() {
  const store = getStore();
  return createWebhookDelivery(store, createLeadRepository(store), {
    url: process.env.N8N_WEBHOOK_URL, secret: process.env.N8N_WEBHOOK_SECRET, local: store.local,
  });
}
export function retryDelivery(id, options) { return getDelivery().retry(id, options); }
