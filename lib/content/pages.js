import { admissionsFormPath, cbsePath, icsePath, classSevenPath, programmePath, programmesPath } from '../seo/routes.js';

import { gradeProgrammes } from './grade-programmes.js';

const grades = [7, 8, 9, 10, 11, 12];
export const gradePaths = grades.map(programmePath);

export const pages = {
  '/about': {
    title: 'About Equbal Classes',
    description: 'Learn about Equbal Classes, a mathematics coaching institution established in 2015 in Kharadi, Pune.',
    label: 'Since 2015 · Kharadi',
    sections: [
      ['Mathematics at every school stage', 'Equbal Classes has focused on mathematics in Kharadi since 2015. The institute serves Classes 7–12, with work that moves from algebraic foundations to the connected ideas used in senior mathematics.'],
      ['Experience and structure', 'Equbal Sir is an Engineer with an M.Sc. in Mathematics and 15 years of teaching experience. Batches have a maximum of 20 students. Chapter-wise tests, weekly tests and a test series are available at the institute; ask which options fit the current grade.'],
    ],
    links: [['Academic results','/results'], ['Explore classes',programmesPath]],
  },
  [programmesPath]: {
    title: 'Maths Classes 7–12 in Kharadi',
    description: 'Explore mathematics programmes for Classes 7–12 at Equbal Classes in Kharadi.',
    label: 'The learning pathway',
    sections: [['Batch size and assessments', 'Each maths batch has up to 20 students. Assessment options include chapter-wise tests, weekly tests and a test series. Ask which formats are available for your child’s class.']],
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
      ['Enquire about your child’s class', 'Share your child’s grade and current school syllabus so we can check which ICSE maths batches are available. You can also bring a recent question you’d like to discuss.'],
      ['Algebra, mensuration and geometry', 'A labelled diagram or equation can help students decide which information they need and how to show their working.'],
    ],
    source: ['CISCE regulations and syllabuses for ICSE 2027', 'https://cisce.org/icse-regulations-and-syllabuses-2027/'],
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
    description: 'Enquire about mathematics coaching for Classes 7–12 at Equbal Classes in Kharadi, Pune.',
    label: 'Start a conversation',
    sections: [
      ['Class hours', 'Regular batches run between 4 and 9 PM from Monday to Saturday. Sunday extra classes run from 10 AM to 2 PM. Ask about your child’s batch timings.'],
      ['After you enquire', 'We use your contact details to follow up about the programme, available batches and fees.'],
    ],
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
    description: programme.description,
    grade: Number(grade),
    label: 'Equbal Classes · Mathematics programme',
    programme,
    links: [['All maths classes', programmesPath], ['About Equbal Sir', '/about'], ['Find the classroom', '/contact']],
  };
}
