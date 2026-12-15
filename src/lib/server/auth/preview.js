import 'server-only';
import { createSession, readSession, sessionAge, sessionCookie, verifyPassword } from './session.js';
import { getCookie } from './http.js';

const previewCookie = '__Host-equbalmaths-preview';

export const matchesPreviewPassword = password =>
  typeof password === 'string' && password.length <= 128 && verifyPassword(password, 'preview');

export async function issuePreviewSession() {
  return sessionCookie(await createSession('preview'), sessionAge, previewCookie);
}

export async function hasPreviewSession(request) {
  return Boolean(await readSession(getCookie(request.headers, previewCookie), 'preview'));
}

export function previewDestination(value) {
  const origin = 'https://preview.invalid';
  if (typeof value !== 'string' || !/^\/(?![\\/])/.test(value)) return '/';
  try {
    const url = new URL(value, origin);
    return url.origin === origin && /^\/(?!\/)/.test(url.pathname) && !/^\/coming-soon\/?$/.test(url.pathname)
      ? url.pathname : '/';
  } catch { return '/'; }
}
