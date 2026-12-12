import 'server-only';
import { createHmac, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

export const previewCookie = '__Host-eqbal-preview';
export const previewMaxAge = 8 * 60 * 60;
const hashPattern = /^scrypt:([0-9a-f]{32}):([0-9a-f]{128})$/;
const derive = promisify(scrypt);

export async function matchesPreviewPassword(password) {
  const match = hashPattern.exec(process.env.PREVIEW_PASSWORD_HASH || '');
  if (!match) throw new Error('Preview password configuration unavailable');
  if (typeof password !== 'string' || password.length > 128) return false;
  const salt = Buffer.from(match[1], 'hex');
  const verifier = Buffer.from(match[2], 'hex');
  return timingSafeEqual(await derive(password, salt, verifier.length), verifier);
}

function previewSignature(expires, secret) {
  const verifier = process.env.PREVIEW_PASSWORD_HASH || '';
  if (!hashPattern.test(verifier) || typeof secret !== 'string' || Buffer.byteLength(secret) < 32) return null;
  return createHmac('sha256', secret).update('eqbal-preview\0').update(verifier).update(expires).digest('base64url');
}

export function issuePreviewSession(secret = process.env.SESSION_SECRET) {
  const expires = String(Math.floor(Date.now() / 1000) + previewMaxAge);
  const signature = previewSignature(expires, secret);
  if (!signature) throw new Error('Preview session configuration unavailable');
  return `${expires}.${signature}`;
}

export function validPreviewSession(value, secret = process.env.SESSION_SECRET) {
  const match = /^(\d{10})\.([A-Za-z0-9_-]{43})$/.exec(value || '');
  if (!match || Number(match[1]) <= Date.now() / 1000) return false;
  const [, expires, signature] = match;
  const expected = previewSignature(expires, secret);
  return Boolean(expected && timingSafeEqual(Buffer.from(signature), Buffer.from(expected)));
}

export function previewDestination(value) {
  const origin = 'https://preview.invalid';
  if (typeof value !== 'string' || !/^\/(?![\\/])/.test(value)) return '/';
  try {
    const url = new URL(value, origin);
    return url.origin === origin && /^\/(?!\/)/.test(url.pathname) && url.pathname !== '/coming-soon'
      ? url.pathname : '/';
  } catch { return '/'; }
}
