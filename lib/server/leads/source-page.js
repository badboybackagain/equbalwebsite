import 'server-only';
import { articles } from '../../content/journal.js';
import { enquirySourcePath } from '../../seo/routes.js';

const journalPaths = new Set(articles.map(({ slug }) => `/journal/${slug}`));

export function verifiedSourcePage(path) {
  return journalPaths.has(path) ? path : enquirySourcePath(path);
}
