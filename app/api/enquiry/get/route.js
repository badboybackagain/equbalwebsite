import { privateHeaders } from '@/lib/server/auth/http.js';
import { requestSession } from '@/lib/server/auth/session.js';
import { loadOperatorView, readDeliveries } from '@/lib/server/submissions/data.js';
import { admissionStats, FilterError, readFilters, stats } from '@/lib/server/submissions/query.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const respond = (data, status = 200) => Response.json(data, { status, headers: privateHeaders() });

export async function GET(request) {
  try {
    if (!await requestSession(request)) return respond({ error: 'Sign-in required.' }, 401);
    const params = new URL(request.url).searchParams;
    if ([...new Set(params.keys())].some(key => params.getAll(key).length > 1)) throw new FilterError('Enquiry filters must be specified once.');
    const filters = readFilters(Object.fromEntries(params));
    const view = await loadOperatorView(filters);
    const pages = Math.max(1, Math.ceil(view.matches.length / 20));
    const page = Math.min(pages, filters.page);
    const leads = view.matches.slice((page - 1) * 20, page * 20);
    const deliveries = view.deliveries ?? await readDeliveries(leads);
    return respond({
      leads: leads.map(lead => ({ ...lead, notification: deliveries.get(lead.id) })),
      page, pages, matching: view.matches.length, summary: { ...stats(view.snapshot.leads), ...admissionStats(view.snapshot.leads) },
    });
  } catch (error) {
    if (error instanceof FilterError) return respond({ error: error.message }, 400);
    return respond({ error: 'Enquiries are temporarily unavailable.' }, 503);
  }
}
