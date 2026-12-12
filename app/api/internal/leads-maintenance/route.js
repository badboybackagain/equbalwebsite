import { createBackup } from '../../../../lib/server/leads/backups.js';
import { getConsolidatedLeads } from '../../../../lib/server/leads/repository.js';
import { authorizedWorker, privateResponse } from '../../../../lib/server/storage/internal-auth.js';
import { getStore } from '../../../../lib/server/storage/store.js';
import { readSmallJson, RequestBodyError } from '../../../../lib/server/validation/request.js';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request) {
  if (!authorizedWorker(request)) return privateResponse({ error: 'Unauthorized' }, 401);
  try {
    const payload = await readSmallJson(request, 512);
    if (payload?.action === 'backup') return privateResponse(await createBackup(getStore(), process.env.LEADS_BACKUP_KEY), 201);
    if (payload?.action === 'rebuild') {
      const snapshot = await getConsolidatedLeads({ rebuild: true });
      return privateResponse({ count: snapshot.leads.length, updatedAt: snapshot.updatedAt });
    }
    return privateResponse({ error: 'Unknown maintenance action' }, 400);
  } catch (error) {
    if (error instanceof RequestBodyError) return privateResponse({ error: 'Invalid request' }, error.status);
    return privateResponse({ error: 'Maintenance did not complete' }, 503);
  }
}
