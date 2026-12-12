import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value) => createHash('sha256').update(value).digest();

export function authorizedWorker(request) {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret && secret.length >= 32 &&
    timingSafeEqual(digest(request.headers.get('Authorization') ?? ''), digest(`Bearer ${secret}`)));
}

export function privateResponse(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' } });
}
