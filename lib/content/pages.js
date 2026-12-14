import { admissionsFormPath, cbsePath, icsePath, classSevenPath, programmePath, programmesPath } from '../seo/routes.js';

import { gradeProgrammes } from './grade-programmes.js';

const grades = [7, 8, 9, 10, 11, 12];
export const gradePaths = grades.map(programmePath);

export const pages = {
  '/about': {
    title: 'About Equbal Classes',
    seoTitle: 'About Our Maths Institute in Kharadi',
    description: 'Meet Equbal Sir and explore mathematics tuition for Classes 7–12 at Equbal Classes in Kharadi, Pune, established in 2015.',
    label: 'Since 2015 · Kharadi',
    links: [['Academic results','/results'], ['Explore classes',programmesPath]],
  },
  [programmesPath]: {
    title: 'Maths Classes 7–12 in Kharadi',
    description: 'Explore mathematics programmes for Classes 7–12 at Equbal Classes in Kharadi.',
    label: 'The learning pathway',
    sections: [['Boards by class', 'Classes 7–10 follow CBSE, ICSE or Maharashtra State Board, including SSC preparation in Class 10. For Classes 11–12, we cover CBSE, ISC and Maharashtra HSC. Enquire with your school subject name for senior course options.'], ['Batch size and assessments', 'Each batch has up to 20 students. We offer weekly and chapter-wise tests, with extra classes for all grades on Sundays from 10 AM to 2 PM.']],
    links: [['CBSE mathematics',cbsePath], ['ICSE mathematics',icsePath], ['Admissions','/admissions']],
  },
  [cbsePath]: {
    title: 'CBSE Maths Tuition in Kharadi',
    description: 'Explore CBSE mathematics coaching at Equbal Classes in Kharadi, with Class 10 board results and admissions information.',
    label: 'Board information',
    sections: [
      ['CBSE maths courses', 'If you’re enquiring for Class 10, tell us whether your child takes Mathematics Basic or Standard. For Classes 11–12, share whether the school lists Mathematics or Applied Mathematics so we can check class availability.'],
      ['Class 10 results', 'The highest overall score shown in our 2025–26 CBSE results was 98.4%.'],
    ],
    source: ['CBSE Academic curriculum, 2026–27', 'https://cbseacademic.nic.in/curriculum_2027.html'],
    links: [['Class 10',programmePath(10)], ['See academic results','/results'], ['Admissions','/admissions']],
  },
  [icsePath]: {
    title: 'ICSE Maths Tuition in Kharadi',
    description: 'Find ICSE mathematics coaching information and current class availability at Equbal Classes in Kharadi, Pune.',
    label: 'Board information',
    sections: [
      ['Enquire about your child’s class', 'We teach ICSE maths for Classes 7–10. For Classes 11–12, enquire about ISC maths with the subject name on your school syllabus.'],
      ['Algebra, mensuration and geometry', 'A labelled diagram or equation can help students decide which information they need and how to show their working.'],
    ],
    source: ['CISCE regulations and syllabuses for ICSE 2027', 'https://cisce.org/regulations-and-syllabus-icse-2027/'],
    links: [['Class 9',programmePath(9)], ['Class 10',programmePath(10)], ['See academic results','/results'], ['Ask about admissions','/admissions']],
  },
  '/results': {
    title: 'Class 10 Academic Results',
    description: 'See Equbal Classes’ Class 10 overall scores and Mathematics subject marks from 2022–23 to 2025–26.',
    label: 'The achievement record',
    links: [['Class 10 programme',programmePath(10)], ['CBSE',cbsePath], ['ICSE',icsePath]],
  },
  '/admissions': {
    title: 'Admissions and Enquiries',
    description: 'Enquire about maths tuition fees and batches for Classes 7–12 in Kharadi, Pune. Equbal Classes responds within 24 hours.',
    links: [['Explore classes',programmesPath], ['Find the classroom','/contact']],
  },
  '/contact': {
    title: 'Contact Us',
    description: 'Contact Equbal Classes in Kharadi, Pune. Find our classroom near EON Free Zone, get Google Maps directions, check class hours or ask about maths admissions.',
    links: [['Open the enquiry form', admissionsFormPath], ['Explore Classes 7–12', programmesPath]],
  },
  '/resources': {
    title: 'Mathematics Learning Resources',
    description: 'Explore class topics and ask about maths admissions.',
    label: 'Mathematics in motion',
    links: [['Explore classes', programmesPath], ['Enquire about classes', '/admissions']],
  },
};

pages[classSevenPath] = {
  title: 'Class 7 Maths Tuition in Kharadi, Pune',
  description: 'Class 7 maths tuition at Equbal Classes in Kharadi, Pune. Build foundations for algebra, geometry and independent problem solving with Equbal Sir.',
  links: [],
};

for (const [grade, programme] of Object.entries(gradeProgrammes)) {
  pages[programmePath(grade)] = {
    title: `Class ${grade} Maths Tuition`,
    seoTitle: `Class ${grade} Maths Tuition in Kharadi, Pune`,
    description: programme.description,
    grade: Number(grade),
    label: 'Equbal Classes · Mathematics programme',
    programme,
    links: [['All maths classes', programmesPath], ['About Equbal Sir', '/about'], ['Find the classroom', '/contact']],
  };
}
