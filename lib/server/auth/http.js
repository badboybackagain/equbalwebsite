import 'server-only';

export function privateHeaders(extra) {
  const headers = new Headers(extra);
  headers.set('Cache-Control', 'private, no-store, max-age=0');
  headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  headers.set('Referrer-Policy', 'no-referrer');
  return headers;
}

export function privateText(message, status, extra) {
  return new Response(message, { status, headers: privateHeaders(extra) });
}

export function redirectPrivate(path, extra) {
  const headers = privateHeaders(extra);
  headers.set('Location', path);
  return new Response(null, { status: 303, headers });
}

export function isTrustedOrigin(request, env = process.env) {
  const origin = request.headers.get('origin');
  if (!origin || request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const origins = env.VERCEL_ENV === 'preview'
    ? [env.VERCEL_URL, env.VERCEL_BRANCH_URL].filter(Boolean).map(host => `https://${host}`)
    : [env.SITE_URL || 'https://equbalmaths.com'];
  const loopback = env.EQBAL_DATA_ENV === 'local' && !env.VERCEL && !env.VERCEL_ENV;
  return origins.some(site => {
    try {
      const trusted = new URL(site);
      if (trusted.origin === origin) return true;
      if (!loopback || !['http:', 'https:'].includes(trusted.protocol) ||
        !['localhost', '127.0.0.1'].includes(trusted.hostname)) return false;
      trusted.hostname = trusted.hostname === 'localhost' ? '127.0.0.1' : 'localhost';
      return trusted.origin === origin;
    }
    catch { return false; }
  });
}

export function getCookie(headers, name) {
  const value = headers.get('cookie') || '';
  const matches = value.split(';').map(pair => pair.trim()).filter(pair => pair.startsWith(`${name}=`));
  return matches.length === 1 ? matches[0].slice(name.length + 1) : undefined;
}

export async function readForm(request, limit = 4096) {
  if (!/^application\/x-www-form-urlencoded(?:\s*;\s*charset=(?:utf-8|"utf-8"))?$/i.test(request.headers.get('content-type') || '')) return null;
  if (Number(request.headers.get('content-length')) > limit || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let value = '';
  try {
    for (;;) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      bytes += chunk.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return null;
      }
      value += decoder.decode(chunk, { stream: true });
    }
    return new URLSearchParams(value + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
