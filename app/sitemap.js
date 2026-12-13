import { articles } from '@/lib/content/journal.js';
import { stagedPaths } from '@/lib/seo/routes.js';
import { pages } from '@/lib/content/pages.js';
import { canonical, indexable } from '@/lib/seo/site.js';

export default function sitemap() {
  const excluded = new Set([...stagedPaths, '/resources']);
  return indexable ? ['/', ...Object.keys(pages).filter(path => !excluded.has(path)), ...(articles.length ? ['/journal', ...articles.map(article => '/journal/' + article.slug)] : [])].map(path => ({ url: canonical(path) })) : [];
}
