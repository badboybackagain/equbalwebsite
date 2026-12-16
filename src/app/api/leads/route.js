import { after } from 'next/server';
import { hasPreviewSession } from '../../../lib/server/auth/preview.js';
import { getLeadRepository } from '../../../lib/server/leads/repository.js';
import { StorageError } from '../../../lib/server/storage/store.js';
import { getDelivery } from '../../../lib/server/webhook/delivery.js';
import { consumeRateLimit } from '../../../lib/server/storage/rate-limit.js';
import { enquiry, leadId } from '../../../lib/server/validation/enquiry.js';
import { readSmallJson, RequestBodyError, sameOrigin } from '../../../lib/server/validation/request.js';
import { verifiedSourcePage } from '../../../lib/server/leads/source-page.js';

export const maxDuration = 30;

function respond(value, status, headers) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'private, no-store', ...headers } });
}

const fieldMessages = {
  parentName: 'Enter a parent or guardian name of 2 to 80 characters.', phone: 'Enter a valid Indian mobile number with 10 digits.',
  grade: 'Select a class from 7 to 12.', board: 'Select a board available for this class.', message: 'Keep the message within 500 characters.',
  consent: 'Confirm that we may use your details to respond to this enquiry.',
};

function sourcePage(request, bodySourcePage) {
  const fromBody = verifiedSourcePage(bodySourcePage);
  if (fromBody) return fromBody;
  try {
    const referrer = new URL(request.headers.get('referer'));
    if (referrer.origin !== request.headers.get('origin')) return undefined;
    return verifiedSourcePage(referrer.pathname);
  } catch { return undefined; }
}

export async function POST(request) {
  try {
    if (!sameOrigin(request)) return respond({ error: 'Submit this enquiry from Equbal Classes.' }, 403);
    if (!await hasPreviewSession(request).catch(() => false)) return respond({ error: 'Preview access required.' }, 401);
    const id = leadId.safeParse(request.headers.get('Idempotency-Key'));
    if (!id.success) return respond({ error: 'Refresh the form and try again.' }, 400);
    const parsed = enquiry.safeParse(await readSmallJson(request, 8192));
    if (!parsed.success) {
      const fields = Object.fromEntries(parsed.error.issues.flatMap((issue) =>
        Object.hasOwn(fieldMessages, issue.path[0]) ? [[issue.path[0], fieldMessages[issue.path[0]]]] : []));
      return respond({ error: 'Review the enquiry fields and try again.', fields }, 422);
    }

    const repository = getLeadRepository();
    if (!await repository.findByRequest(id.data)) {
      const quota = await consumeRateLimit('intake', 'all', { limit: 8, windowMs: 10 * 60_000 });
      if (!quota.allowed) return respond({ error: 'Too many enquiries. Please try again later.' }, 429, { 'Retry-After': String(quota.retryAfter) });
    }
    const stored = await repository.accept(id.data, { ...parsed.data, sourcePage: sourcePage(request, parsed.data.sourcePage) });
    if (stored.conflict) return respond({ error: 'This submission has already been used for a different enquiry.' }, 409);

    if (stored.created) after(async () => {
      try { await getDelivery().retry(stored.lead.id); }
      catch { console.error('Enquiry saved. Check webhook status in the dashboard.'); }
    });
    return respond({ id: stored.lead.id }, stored.created ? 201 : 200);
  } catch (error) {
    if (error instanceof RequestBodyError) return respond({ error: 'The enquiry could not be read. Check the form and try again.' }, error.status);
    if (error instanceof StorageError) console.error('Enquiry storage unavailable:', error.code);
    return respond({ error: 'Enquiries are temporarily unavailable. Please try again or call us.' }, 503, { 'Retry-After': '60' });
  }
}
