import { isTrustedOrigin, privateText, readForm, redirectPrivate } from '@/lib/server/auth/http.js';
import { issuePreviewSession, matchesPreviewPassword, previewCookie, previewDestination, previewMaxAge } from '@/lib/server/auth/preview.js';
import { clientRateKey, consumeRateLimit } from '@/lib/server/storage/rate-limit.js';

export async function POST(request) {
  if (!isTrustedOrigin(request)) return privateText('Open the preview page to sign in.', 403);
  const form = await readForm(request, 1024);
  if (!form || form.getAll('password').length !== 1) return privateText('Enter the preview password.', 400);

  const destination = previewDestination(form.get('next'));
  const errorPage = new URLSearchParams({ next: destination });
  try {
    const limit = await consumeRateLimit('site-preview', clientRateKey(request), { limit: 15, windowMs: 5 * 60_000 });
    if (!limit.allowed) {
      errorPage.set('error', 'wait');
      return redirectPrivate('/coming-soon?' + errorPage);
    }
    if (!await matchesPreviewPassword(form.get('password'))) {
      errorPage.set('error', 'password');
      return redirectPrivate('/coming-soon?' + errorPage);
    }
    const cookie = `${previewCookie}=${issuePreviewSession()}; Path=/; Max-Age=${previewMaxAge}; HttpOnly; Secure; SameSite=Lax`;
    return redirectPrivate(destination, { 'Set-Cookie': cookie });
  } catch {
    errorPage.set('error', 'unavailable');
    return redirectPrivate('/coming-soon?' + errorPage);
  }
}
