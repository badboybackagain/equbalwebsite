import 'server-only';
import { getConsolidatedLeads } from '../leads/repository.js';
import { getStore } from '../storage/store.js';
import { filterLeads, matchesDelivery } from './query.js';

export async function loadOperatorView(filters) {
  const snapshot = await getConsolidatedLeads();
  const candidates = filterLeads(snapshot.leads, { ...filters, status: '' });
  const deliveries = filters.status ? await readDeliveries(candidates) : null;
  const matches = deliveries ? candidates.filter(lead => matchesDelivery(deliveries.get(lead.id), filters.status)) : candidates;
  return { snapshot, deliveries, matches };
}

export async function readDeliveries(leads) {
  const deliveries = new Map();
  const store = getStore();
  const { notifications } = await store.snapshot();
  for (const { id } of leads) {
    const { status, attempts, lastAttemptAt, acknowledgedAt, failure, leaseExpiresAt } = notifications[id];
    const expired = status === 'delivering' && Date.parse(leaseExpiresAt) <= Date.now();
    deliveries.set(id, { status: expired ? 'failed' : status, attempts, lastAttemptAt, acknowledgedAt,
      failure: expired ? 'timeout' : failure });
  }
  return deliveries;
}
