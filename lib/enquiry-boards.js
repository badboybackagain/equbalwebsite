const junior = ['CBSE', 'ICSE', 'Maharashtra State Board'];
const senior = ['CBSE', 'ISC', 'Maharashtra HSC'];
export const enquiryBoards = [...new Set([...junior, ...senior])];

export function boardsForGrade(grade) {
  if ([7, 8, 9, 10].includes(grade)) return junior;
  if ([11, 12].includes(grade)) return senior;
  return [];
}
