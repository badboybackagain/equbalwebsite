import { fileURLToPath } from 'node:url';
import { reviewRedirects } from './lib/seo/routes.js';
import { indexable } from './lib/seo/site.js';

const privateHeaders = [
  { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
  { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
  { key: 'Referrer-Policy', value: 'same-origin' },
];
const privateRuntimePaths = ['./.local-data/**/*', './.lead-test/**/*', './equbal-data/**/*', './lead-backups/**/*', './backups/**/*', './.env*'];

/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: ['127.0.0.1'],
  logging: { incomingRequests: { ignore: [/^\/submissions(?:[/?]|$)/, /^\/api\/(?:enquiry|submissions|auth)(?:[/?]|$)/] } },
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  outputFileTracingIncludes: { '/media/review/*': ['./private-media/**/*'] },
  outputFileTracingExcludes: { '/*': privateRuntimePaths, 'next-server': privateRuntimePaths },
  async redirects() { return reviewRedirects; },
  async headers() {
    return [
      { source: '/:path*', headers: [
        ...(!indexable ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' }] : []),
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '') + "; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; frame-src https://maps.google.com https://www.google.com; frame-ancestors 'none'" },
      ] },
      { source: '/submissions/:path*', headers: privateHeaders },
      { source: '/api/:path*', headers: privateHeaders },
    ];
  },
};

export default config;
