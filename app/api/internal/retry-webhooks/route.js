import { getDelivery } from '../../../../lib/server/webhook/delivery.js';
import { getConsolidatedLeads } from '../../../../lib/server/leads/repository.js';
import { authorizedWorker, privateResponse } from '../../../../lib/server/storage/internal-auth.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(request) {
  if (!authorizedWorker(request)) return privateResponse({ error: 'Unauthorized' }, 401);
  const [delivery, archive] = await Promise.allSettled([
    Promise.resolve().then(() => getDelivery().processDue()), Promise.resolve().then(() => getConsolidatedLeads()),
  ]);
  if (delivery.status === 'rejected' || archive.status === 'rejected') {
    return privateResponse({ error: 'Worker needs attention', delivery: delivery.status, archive: archive.status }, 503);
  }
  return privateResponse({ ...delivery.value, archive: 'current' });
}

export const POST = GET;
