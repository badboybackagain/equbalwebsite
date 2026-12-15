import { NextResponse } from 'next/server';
import { privateHeaders } from './lib/server/auth/http.js';
import { hasPreviewSession } from './lib/server/auth/preview.js';

export async function proxy(request) {
  const path = request.nextUrl.pathname.replace(/\/$/, '') || '/';
  // The submissions dashboard and operator APIs enforce the existing admin session.
  if (path.startsWith('/api/') || path === '/submissions' || path.startsWith('/submissions/')) {
    return NextResponse.next();
  }

  const headers = privateHeaders();
  if (path === '/coming-soon') {
    // A native form POST needs its same-origin Origin header for the sign-in check.
    headers.set('Referrer-Policy', 'same-origin');
    return NextResponse.next({ headers });
  }

  if (await hasPreviewSession(request).catch(() => false)) {
    return NextResponse.next({ headers });
  }

  const destination = new URL('/coming-soon/', request.url);
  if (path !== '/') destination.searchParams.set('next', request.nextUrl.pathname);
  return NextResponse.redirect(destination, { status: 307, headers });
}

export const config = {
  matcher: ['/((?!_next/static/|_next/webpack-hmr|fonts/|images/equbal-logo\\.webp$|icon\\.png$|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$).*)'],
};
