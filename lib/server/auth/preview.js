import 'server-only';
import { createSession, readSession, sessionAge, verifyPassword } from './session.js';

export const previewCookie = '__Host-eqbal-preview';
export const previewMaxAge = sessionAge;
export const matchesPreviewPassword = password => typeof password === 'string' && password.length <= 128 && verifyPassword(password, 'preview');
export const issuePreviewSession = () => createSession('preview');
export const validPreviewSession = async token => Boolean(await readSession(token, 'preview'));

export function previewDestination(value) {
  const origin = 'https://preview.invalid';
  if (typeof value !== 'string' || !/^\/(?![\\/])/.test(value)) return '/';
  try {
    const url = new URL(value, origin);
    return url.origin === origin && /^\/(?!\/)/.test(url.pathname) && url.pathname !== '/coming-soon'
      ? url.pathname : '/';
  } catch { return '/'; }
}
