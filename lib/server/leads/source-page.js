import 'server-only';
import { articles, publishedArticles, visibleArticles } from '../../content/journal.js';
import { enquirySourcePath } from '../../seo/routes.js';

const journalPaths = entries => new Set(entries.map(({ slug }) => `/journal/${slug}`));
const publicPaths = journalPaths(publishedArticles);
const localPaths = journalPaths(articles);

export function verifiedSourcePage(path, { allowDrafts = visibleArticles === articles } = {}) {
  const eligible = allowDrafts ? localPaths : publicPaths;
  return eligible.has(path) ? path : enquirySourcePath(path);
}
