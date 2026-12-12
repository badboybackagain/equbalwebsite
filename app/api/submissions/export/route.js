import { privateHeaders, privateText } from '@/lib/server/auth/http.js';
import { requestSession } from '@/lib/server/auth/session.js';
import { loadOperatorView, readDeliveries } from '@/lib/server/submissions/data.js';
import { csvCell, exportFilename, FilterError, istTime, readFilters } from '@/lib/server/submissions/query.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    if (!await requestSession(request)) return privateText('Sign-in required.', 401);
    const params = new URL(request.url).searchParams;
    const scope = params.get('scope') || 'filtered';
    if (!['all', 'filtered'].includes(scope) || [...new Set(params.keys())].some(key => params.getAll(key).length > 1)) {
      return privateText('The export filters are invalid.', 400);
    }
    const filters = readFilters(scope === 'all' ? {} : Object.fromEntries(params));
    const { matches: entries, deliveries: filteredDeliveries } = await loadOperatorView(filters);
    const deliveries = filteredDeliveries ?? await readDeliveries(entries);
    const encoder = new TextEncoder();
    let index = -1;
    const stream = new ReadableStream({
      pull(controller) {
        if (index === -1) controller.enqueue(encoder.encode('\ufeff' + row(['Enquiry ID', 'Submitted at UTC', 'Submitted at IST', 'Parent or guardian', 'Phone', 'Class', 'Board', 'Enquiry', 'Admission status', 'Webhook status', 'Source page'])));
        else if (index >= entries.length) return controller.close();
        else {
          const lead = entries[index];
          controller.enqueue(encoder.encode(row([lead.id, lead.createdAt, istTime(lead.createdAt), lead.parentName,
            lead.phone, lead.grade, lead.board, lead.message, lead.status ?? 'new', deliveries.get(lead.id)?.status, lead.sourcePage])));
        }
        index += 1;
      },
    });
    return new Response(stream, { headers: privateHeaders({
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${exportFilename(filters)}"`,
    }) });
  } catch (error) {
    if (error instanceof FilterError) return privateText(error.message, 400);
    return privateText('The export is temporarily unavailable.', 503);
  }
}

function row(values) {
  return values.map(csvCell).join(',') + '\r\n';
}
