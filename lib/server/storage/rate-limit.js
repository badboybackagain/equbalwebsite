import 'server-only';
import { createHmac, randomInt } from 'node:crypto';
import { isIP } from 'node:net';
import { setTimeout } from 'node:timers/promises';
import { getStore, StorageError } from './store.js';

export function clientRateKey(request) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new StorageError('configuration');
  const proxyHeader = process.env.EQBAL_TRUSTED_CLIENT_IP_HEADER;
  const ip = process.env.VERCEL === '1' ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() :
    ['x-real-ip', 'cf-connecting-ip'].includes(proxyHeader) ? request.headers.get(proxyHeader)?.trim() : '';
  return createHmac('sha256', secret).update(`rate-limit:${isIP(ip ?? '') ? ip : 'unattributed'}`).digest('hex');
}

export async function consumeRateLimit(scope, key, { limit, windowMs, store = getStore(), now = Date.now }) {
  const time = now();
  const window = Math.floor(time / windowMs);
  const path = `limits/${scope}/${key}/${window}.json`;
  const retryAfter = Math.max(1, Math.ceil(((window + 1) * windowMs - time) / 1000));
  const options = { ttlDays: Math.max(1, Math.ceil(windowMs / 86_400_000)) };

  for (let attempt = 0; attempt < 8; attempt++) {
    const current = await store.read(path);
    const count = current ? current.value?.count : 0;
    if (!Number.isSafeInteger(count) || count < 0) throw new StorageError('invalid-json');
    if (count >= limit) return { allowed: false, retryAfter };
    const next = { count: count + 1 };
    const updated = current ? await store.compareAndSet(path, current.etag, next, options) : await store.create(path, next, options);
    if (updated) return { allowed: true, retryAfter };
    await setTimeout(randomInt(8, 35));
  }
  throw new StorageError('contention');
}
