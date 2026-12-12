import { editorialArticles, journalLanding } from './journal-copy.js';

export const categories = [
  'Mathematics & the Mind',
  'Academic Journey',
  'Beyond the Classroom',
  'The Parent’s Perspective',
  'Academic Transitions',
];

export { journalLanding };
export const articles = editorialArticles;
export const publishedArticles = articles.filter(article => article.author && article.reviewedAt && article.publishedAt);
export const visibleArticles = process.env.NODE_ENV === 'development' && process.env.EQBAL_DATA_ENV === 'local'
  ? articles : publishedArticles;
