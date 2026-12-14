import { articles } from '@/lib/content/journal.js';
import { excludedMarketingPaths } from '@/lib/seo/routes.js';
import { pages } from '@/lib/content/pages.js';
import { canonical, indexable } from '@/lib/seo/site.js';

export default function sitemap() {
  if (!indexable) return [];
  const paths = ['/', ...Object.keys(pages).filter(path => !excludedMarketingPaths.has(path))];
  if (articles.length) paths.push('/journal', ...articles.map(article => '/journal/' + article.slug));
  return paths.map(path => ({ url: canonical(path) }));
}
