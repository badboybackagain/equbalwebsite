import { NextResponse } from 'next/server';
import { previewLocked } from './lib/seo/site.js';
import { getCookie } from './lib/server/auth/http.js';
import { previewCookie, validPreviewSession } from './lib/server/auth/preview.js';

export function proxy(request) {
  if (!previewLocked) return NextResponse.next();
  const path = request.nextUrl.pathname;
  const intake = path === '/api/enquiry' || path === '/api/leads';
  // Operator and maintenance APIs already enforce their own session or worker credentials.
  if (path.startsWith('/api/') && !intake) return NextResponse.next();

  const headers = { 'Cache-Control': 'private, no-store, max-age=0', 'X-Robots-Tag': 'noindex, nofollow, noarchive' };
  if (validPreviewSession(getCookie(request.headers, previewCookie))) return NextResponse.next({ headers });
  if (intake) return NextResponse.json({ error: 'Preview access required.' }, { status: 401, headers });

  const destination = new URL('/coming-soon', request.url);
  if (path !== '/') destination.searchParams.set('next', path);
  const response = NextResponse.redirect(destination);
  for (const [key, value] of Object.entries(headers)) response.headers.set(key, value);
  return response;
}

export const config = {
  // The image optimizer fetches public brand artwork internally without a browser session.
  matcher: ['/((?!coming-soon$|robots\\.txt$|sitemap\\.xml$|favicon\\.ico$|fonts/|images/brand/|_next/static/|_next/webpack-hmr).*)'],
};
