import { publishedArticles } from '@/lib/content/journal.js';
import { stagedPaths } from '@/lib/seo/routes.js';
import { pages } from '@/lib/content/pages.js';
import { canonical, indexable } from '@/lib/seo/site.js';

export default function sitemap() {
  const excluded = new Set([...stagedPaths, '/resources']);
  return indexable ? ['/', ...Object.keys(pages).filter(path => !excluded.has(path)), ...(publishedArticles.length ? ['/journal', ...publishedArticles.map(article => '/journal/' + article.slug)] : [])].map(path => ({ url: canonical(path) })) : [];
}
