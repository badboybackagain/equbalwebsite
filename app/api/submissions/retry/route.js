import { z } from 'zod';
import { isTrustedOrigin, privateText, readForm, redirectPrivate } from '@/lib/server/auth/http.js';
import { requestSession } from '@/lib/server/auth/session.js';
import { retryDelivery } from '@/lib/server/webhook/delivery.js';

export async function POST(request) {
  if (!isTrustedOrigin(request)) return privateText('Request origin is not allowed.', 403);
  try {
    if (!await requestSession(request)) return privateText('Sign-in required.', 401);
    const form = await readForm(request);
    const id = z.uuid().safeParse(form?.get('id'));
    if (!id.success || form.getAll('id').length !== 1) return privateText('The enquiry ID is invalid.', 400);
    const delivery = await retryDelivery(id.data, { force: true });
    if (!delivery) return privateText('Enquiry not found.', 404);
    return redirectPrivate(`/submissions?notice=${delivery.status === 'delivered' ? 'acknowledged' : 'retry'}`);
  } catch {
    return privateText('Retry is temporarily unavailable. Please check the delivery status before retrying.', 503);
  }
}
