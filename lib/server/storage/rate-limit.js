import 'server-only';
import { randomInt } from 'node:crypto';
import { setTimeout } from 'node:timers/promises';
import { getStore, StorageError } from './store.js';

// Shared budgets avoid trusting client-supplied proxy headers.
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
