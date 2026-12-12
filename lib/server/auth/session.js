import 'server-only';
import { createHash, createHmac, scrypt, randomBytes, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import { promisify } from 'node:util';
import { getStore } from '../storage/store.js';
import { getCookie } from './http.js';

export const SESSION_COOKIE = '__Host-eqbal-submissions';
const derive = promisify(scrypt);
const sessionAge = 8 * 60 * 60;
const tokenPattern = /^[A-Za-z0-9_-]{43}$/;
const sessionSchema = z.object({
  version: z.literal(1),
  issuedAt: z.number().int().nonnegative(),
  expiresAt: z.number().int().positive(),
  revokedAt: z.number().int().nonnegative().nullable(),
});

function config() {
  const secret = process.env.SESSION_SECRET;
  const storedHash = process.env.SUBMISSIONS_PASSWORD_HASH;
  const legacy = process.env.EQBAL_DATA_ENV === 'local' || !process.env.LEADS_FILE_PATH;
  const password = storedHash || (legacy ? process.env.SUBMISSIONS_PASSWORD : undefined);
  if (!secret || Buffer.byteLength(secret) < 32 || !password || password.length > 512 ||
    (process.env.VERCEL_ENV === 'production' && password.length < 12)) {
    throw new Error('Operator authentication configuration unavailable');
  }
  return { secret, password, storedHash };
}

export async function verifyPassword(candidate) {
  const { password, storedHash } = config();
  if (typeof candidate !== 'string' || candidate.length > 512) return false;
  if (storedHash) {
    const match = /^scrypt:([0-9a-f]{32}):([0-9a-f]{128})$/.exec(storedHash);
    if (!match) throw new Error('Operator password hash is invalid');
    const [, salt, digest] = match;
    return timingSafeEqual(await derive(candidate, Buffer.from(salt, 'hex'), 64), Buffer.from(digest, 'hex'));
  }
  const hash = value => createHash('sha256').update(value).digest();
  return typeof candidate === 'string' && candidate.length <= 512 && timingSafeEqual(hash(candidate), hash(password));
}

function sessionPath(token) {
  const { secret, password } = config();
  const namespace = createHmac('sha256', secret).update('eqbal-operator-password\0').update(password).digest();
  const digest = createHmac('sha256', namespace).update('session\0').update(token).digest('hex');
  return `auth/operator-sessions/${digest}.json`;
}

export function sessionCookie(token, maxAge = sessionAge) {
  if (token && !tokenPattern.test(token)) throw new Error('Invalid session token');
  return `${SESSION_COOKIE}=${token || ''}; Path=/; Max-Age=${maxAge}; Secure; HttpOnly; SameSite=Strict`;
}

export async function createSession() {
  const token = randomBytes(32).toString('base64url');
  const now = Date.now();
  const created = await getStore().create(sessionPath(token), {
    version: 1, issuedAt: now, expiresAt: now + sessionAge * 1000, revokedAt: null,
  }, { ttlDays: 1 });
  if (!created) throw new Error('Operator session could not be issued');
  return token;
}

export async function readSession(token) {
  if (!token || !tokenPattern.test(token)) return null;
  const pathname = sessionPath(token);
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
