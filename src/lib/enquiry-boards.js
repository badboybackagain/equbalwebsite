const boards = ['CBSE', 'ICSE', 'HSC'];
export const enquiryBoards = [
  'CBSE',
  'ICSE',
  'ISC',
  'HSC',
  'Maharashtra State Board',
  'Maharashtra HSC',
];

export function boardsForGrade(grade) {
  if ([7, 8, 9, 10, 11, 12].includes(grade)) return boards;
  return [];
}
