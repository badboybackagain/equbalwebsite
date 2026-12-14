export const classSevenPath = '/class-7-maths-tuition';
export const programmesPath = '/maths-classes';
export const cbsePath = '/cbse-maths-tuition';
export const icsePath = '/icse-maths-tuition';
export const admissionsFormId = 'enquiry-form';
export const admissionsFormPath = `/admissions#${admissionsFormId}`;

export function programmePath(grade) {
  return '/class-' + grade + '-maths-tuition';
}

export const excludedMarketingPaths = new Set(['/resources']);

const additionalProgrammePaths = [
  ...[8, 9, 10, 11, 12].map(programmePath), cbsePath, icsePath,
];

export const reviewRedirects = [
  ...[7, 8, 9, 10, 11, 12].map(grade => ({ source: '/classes/class-' + grade, destination: programmePath(grade), permanent: true })),
  { source: '/classes', destination: programmesPath, permanent: true },
  { source: '/boards/cbse', destination: cbsePath, permanent: true },
  { source: '/boards/icse', destination: icsePath, permanent: true },
  { source: '/resources/reading-a-linear-graph', destination: admissionsFormPath, permanent: false },
];

const sourcePaths = new Set(['/', classSevenPath, programmesPath, '/admissions', '/about', '/results',
  '/contact', '/journal', '/resources', ...additionalProgrammePaths]);

export function enquirySourcePath(path) {
  const route = reviewRedirects.find(entry => entry.source === path)?.destination ?? path;
  return sourcePaths.has(route) ? route : undefined;
}
