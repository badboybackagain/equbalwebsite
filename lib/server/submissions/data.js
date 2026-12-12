import 'server-only';
import { getConsolidatedLeads } from '../leads/repository.js';
import { getStore } from '../storage/store.js';
import { readDelivery } from '../webhook/delivery.js';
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
  if (store.kind === 'file') {
    const { notifications } = await store.snapshot();
    for (const { id } of leads) {
      const { status, attempts, lastAttemptAt, nextAttemptAt, acknowledgedAt, failure } = notifications[id];
      deliveries.set(id, { status, attempts, lastAttemptAt, nextAttemptAt, acknowledgedAt, failure });
    }
    return deliveries;
  }
  for (let index = 0; index < leads.length; index += 12) {
    await Promise.all(leads.slice(index, index + 12).map(async ({ id }) => {
      const delivery = await readDelivery(id);
      deliveries.set(id, delivery ?? { status: 'pending', attempts: 0 });
    }));
  }
  return deliveries;
}
