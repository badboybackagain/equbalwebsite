import { isTrustedOrigin, privateText, readForm, redirectPrivate } from '@/lib/server/auth/http.js';
import { createSession, sessionCookie, verifyPassword } from '@/lib/server/auth/session.js';
import { consumeRateLimit } from '@/lib/server/storage/rate-limit.js';

export async function POST(request) {
  if (!isTrustedOrigin(request)) return privateText('Request origin is not allowed.', 403);
  const form = await readForm(request);
  if (!form || form.getAll('password').length !== 1) return privateText('The sign-in request is invalid.', 400);
  try {
    const options = { limit: 5, windowMs: 15 * 60 * 1000 };
    const client = await consumeRateLimit('operator-login', 'all', options);
    if (!client.allowed) return limited(client.retryAfter);
    if (!await verifyPassword(form.get('password'))) return redirectPrivate('/submissions/login?notice=invalid');
    const token = await createSession();
    return redirectPrivate('/submissions', { 'Set-Cookie': sessionCookie(token) });
  } catch {
    return privateText('Sign-in is temporarily unavailable. Please try again later.', 503);
  }
}

function limited(seconds) {
  return privateText('Too many sign-in attempts. Please try again after the retry period.', 429, { 'Retry-After': String(seconds) });
}
