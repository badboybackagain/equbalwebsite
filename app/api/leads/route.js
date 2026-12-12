import { after } from 'next/server';
import { getLeadRepository } from '../../../lib/server/leads/repository.js';
import { getStore, StorageError } from '../../../lib/server/storage/store.js';
import { getDelivery } from '../../../lib/server/webhook/delivery.js';
import { clientRateKey, consumeRateLimit } from '../../../lib/server/storage/rate-limit.js';
import { enquiry, leadId } from '../../../lib/server/validation/enquiry.js';
import { readSmallJson, RequestBodyError, sameOrigin } from '../../../lib/server/validation/request.js';
import { classSevenPath } from '../../../lib/seo/routes.js';
import { verifiedSourcePage } from '../../../lib/server/leads/source-page.js';

export const runtime = 'nodejs';
export const maxDuration = 30;

function respond(value, status, headers) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'private, no-store', ...headers } });
}

const fieldMessages = {
  parentName: 'Enter a parent or guardian name of 2–80 characters.', phone: 'Enter a valid 10-digit Indian mobile number.',
  grade: 'Select a class from 7 to 12.', board: 'Select CBSE or ICSE.', message: 'Keep the message within 500 characters.',
  consent: 'Confirm that we may use your details to respond to this enquiry.',
};

function sourcePage(request) {
  try {
    const referrer = new URL(request.headers.get('referer'));
    if (referrer.origin !== request.headers.get('origin')) return undefined;
    if (referrer.pathname === '/admissions' && referrer.searchParams.get('from') === 'class-7') return classSevenPath;
    return verifiedSourcePage(referrer.pathname);
  } catch { return undefined; }
}

export async function POST(request) {
  try {
    if (!sameOrigin(request)) return respond({ error: 'Submit this enquiry from Equbal Classes.' }, 403);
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
      const quota = await consumeRateLimit('intake', clientRateKey(request), { limit: 8, windowMs: 10 * 60_000 });
      if (!quota.allowed) return respond({ error: 'Too many enquiries. Please try again later.' }, 429, { 'Retry-After': String(quota.retryAfter) });
    }
    const stored = await repository.accept(id.data, { ...parsed.data, sourcePage: sourcePage(request) });
    if (stored.conflict) return respond({ error: 'This submission has already been used for a different enquiry.' }, 409);

    after(async () => {
      const events = await Promise.allSettled([getStore().kind === 'file' ? Promise.resolve() : repository.consolidated(), Promise.resolve().then(() => getDelivery().retry(stored.lead.id))]);
      if (events[0].status === 'rejected') console.error('Enquiry archive synchronisation failed. Reconciliation is required.');
      if (events[1].status === 'rejected') console.error('Enquiry delivery state unavailable. The worker will retry.');
    });
    return respond({ id: stored.lead.id }, stored.created ? 201 : 200);
  } catch (error) {
    if (error instanceof RequestBodyError) return respond({ error: 'The enquiry could not be read. Check the form and try again.' }, error.status);
    if (error instanceof StorageError) console.error('Enquiry storage unavailable:', error.code);
    return respond({ error: 'Enquiries are temporarily unavailable. Please try again or call us.' }, 503, { 'Retry-After': '60' });
  }
}
