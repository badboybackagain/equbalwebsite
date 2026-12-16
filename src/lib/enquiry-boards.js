const junior = ['CBSE', 'ICSE'];
const senior = ['CBSE', 'ICSE', 'HSC'];
export const enquiryBoards = [
  'CBSE',
  'ICSE',
  'ISC',
  'HSC',
  'Maharashtra State Board',
  'Maharashtra HSC',
];

export function boardsForGrade(grade) {
  if ([7, 8, 9, 10].includes(grade)) return junior;
  if ([11, 12].includes(grade)) return senior;
  return [];
}
