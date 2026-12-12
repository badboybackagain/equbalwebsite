import { canonical, indexable } from '@/lib/seo/site.js';

export default function robots() {
  return indexable ? {
    rules: { userAgent: '*', allow: '/', disallow: ['/submissions', '/api/'] },
    sitemap: canonical('/sitemap.xml'),
  } : { rules: { userAgent: '*', disallow: '/' } };
}
