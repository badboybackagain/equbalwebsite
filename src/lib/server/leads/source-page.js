import 'server-only';

const enquiryPages = new Set([
  '/',
  '/about',
  '/contact',
  '/results',
  '/maths-tuition-kharadi',
  '/cbse-maths-tuition',
  '/icse-maths-tuition',
  '/maharashtra-board-maths-tuition',
]);

export function verifiedSourcePage(path) {
  if (typeof path !== 'string' || !path.startsWith('/')) return undefined;
  const normalized = path.replace(/\/$/, '') || '/';
  return enquiryPages.has(normalized) || /^\/class-(?:[7-9]|1[0-2])-maths-tuition$/.test(normalized)
    ? normalized
    : undefined;
}
