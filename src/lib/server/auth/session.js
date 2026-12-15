import { passwordVerifier } from '../storage/file-store.js';
import 'server-only';
import { createHash, scrypt, randomBytes, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import { promisify } from 'node:util';
import { getStore } from '../storage/store.js';
import { getCookie } from './http.js';

export const SESSION_COOKIE = '__Host-equbalmaths-submissions';
const derive = promisify(scrypt);
export const sessionAge = 8 * 60 * 60;
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;
const sessionSchema = z.object({
  version: z.literal(1),
  issuedAt: z.number().int().nonnegative(),
  expiresAt: z.number().int().positive(),
  revokedAt: z.number().int().nonnegative().nullable(),
});

export async function verifyPassword(candidate, scope = 'admin') {
  if (typeof candidate !== 'string' || candidate.length > 512) return false;
  const [, salt, digest] = (await passwordVerifier(scope)).split(':');
  const expected = Buffer.from(digest, 'hex');
  return timingSafeEqual(await derive(candidate, Buffer.from(salt, 'hex'), expected.length), expected);
}

async function sessionPath(token, scope) {
  const verifier = await passwordVerifier(scope);
  const digest = createHash('sha256').update(scope).update(verifier).update(token).digest('hex');
  return 'auth/' + scope + '-sessions/' + digest + '.json';
}

export function sessionCookie(token, maxAge = sessionAge, cookieName = SESSION_COOKIE) {
  if (token && !tokenPattern.test(token)) throw new Error('Invalid session token');
  return `${cookieName}=${token || ''}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Strict`;
}

export async function createSession(scope = 'admin') {
  const token = randomBytes(32).toString('base64url');
  const now = Date.now();
  const created = await getStore().create(await sessionPath(token, scope), {
    version: 1, issuedAt: now, expiresAt: now + sessionAge * 1000, revokedAt: null,
  }, { ttlDays: 1 });
  if (!created) throw new Error('Operator session could not be issued');
  return token;
}

export async function readSession(token, scope = 'admin') {
  if (!token || !tokenPattern.test(token)) return null;
  const pathname = await sessionPath(token, scope);
  const entry = await getStore().read(pathname);
  if (!entry) return null;
  const session = sessionSchema.parse(entry.value);
  const now = Date.now();
  if (session.revokedAt !== null || session.expiresAt <= now || session.issuedAt > now + 60_000) return null;
  return { pathname, session, etag: entry.etag };
}

export function requestSession(request) {
  return readSession(getCookie(request.headers, SESSION_COOKIE));
}

export async function revokeSession(entry) {
  if (!entry) return;
  const store = getStore();
  if (await store.compareAndSet(entry.pathname, entry.etag, { ...entry.session, revokedAt: Date.now() }, { ttlDays: 1 })) return;
  const current = await store.read(entry.pathname);
  if (current && sessionSchema.parse(current.value).revokedAt === null) throw new Error('Operator session revocation did not commit');
}
