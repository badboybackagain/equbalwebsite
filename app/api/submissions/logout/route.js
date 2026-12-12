import { isTrustedOrigin, privateText, redirectPrivate } from '@/lib/server/auth/http.js';
import { requestSession, revokeSession, sessionCookie } from '@/lib/server/auth/session.js';

export async function POST(request) {
  if (!isTrustedOrigin(request)) return privateText('Request origin is not allowed.', 403);
  try {
    await revokeSession(await requestSession(request));
    return redirectPrivate('/submissions/login', { 'Set-Cookie': sessionCookie('', 0) });
  } catch {
    return privateText('Sign-out is temporarily unavailable. Please retry.', 503);
  }
}
