export type BoardSlug = "cbse" | "icse" | "maharashtra-board";
export type GradeNumber = 7 | 8 | 9 | 10 | 11 | 12;

export interface AudienceFit {
  profile: string;
  detail: string;
}

export interface CourseBenefit {
  title: string;
  outcome: string;
}

export interface SnapshotArea {
  area: string;
  summary: string;
}

export interface RoadmapStep {
  phase: string;
  detail: string;
}

export interface BoardInfo {
  slug: BoardSlug;
  path: string;
  name: string;
  shortName: string;
  title: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  whoIsThisFor: AudienceFit[];
  benefits: CourseBenefit[];
  curriculumSnapshot: SnapshotArea[];
  roadmap: RoadmapStep[];
  faqs: { question: string; answer: string }[];
}

export interface ClassInfo {
  grade: GradeNumber;
  path: string;
  label: string;
  stageLabel: string;
  title: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  whoIsThisFor: AudienceFit[];
  benefits: CourseBenefit[];
  boardNote: {
    board: string;
    path: string;
    fitSummary: string;
  }[];
  curriculumSnapshot: SnapshotArea[];
  roadmap: RoadmapStep[];
  faqs: { question: string; answer: string }[];
}

export const BOARDS_DATA: Record<BoardSlug, BoardInfo> = {
  cbse: {
    slug: "cbse",
    path: "/cbse-maths-tuition/",
    name: "CBSE Mathematics",
    shortName: "CBSE",
    title: "CBSE Maths Tuition in Kharadi, Pune (Classes 7 to 12) | Equbal Classes",
    metaDescription:
      "CBSE Mathematics tuition in Kharadi, Pune for Classes 7 to 12 at Equbal Classes. Max 20 students per batch, weekly tests, Sunday extra support, and strong NCERT & competency exam prep.",
    heroHeadline: "CBSE Mathematics Built for Real Understanding and Confident Board Scores.",
    heroSubheadline:
      "For CBSE students in Classes 7 to 12. We explain core concepts, set weekly tests, and practise questions from NCERT textbooks and the NCERT Exemplar, along with case studies.",
    whoIsThisFor: [
      {
        profile: "Students who can solve textbook examples but struggle when questions are worded differently or presented as case studies",
        detail:
          "CBSE assessments ask students to apply what they know. We explain why each rule works so students can use it in unfamiliar questions.",
      },
      {
        profile: "Parents who want to identify gaps before the school’s midyear exams",
        detail:
          "Weekly tests and tests at the end of each chapter help identify gaps before school or board exams.",
      },
      {
        profile: "Students who hesitate to ask questions in coaching groups of 50",
        detail:
          "Each CBSE batch has up to 20 students. Extra classes on Sundays from 10 AM to 2 PM give students time to revisit difficult topics.",
      },
      {
        profile: "CBSE students in Classes 10 and 12 who want to finish their exam papers on time",
        detail:
          "Timed practice with full CBSE papers helps students pace themselves. Reviewing how marks are awarded for each step helps them avoid common errors.",
      },
    ],
    benefits: [
      {
        title: "Understanding NCERT and Exemplar Problems",
        outcome:
          "Students learn how formulas are derived and why methods work. They apply that understanding to questions that ask them to evaluate a claim and its reason, as well as to problems that require deeper reasoning.",
      },
      {
        title: "Weekly Written Tests and Chapter Tests",
        outcome:
          "Regular tests show parents how their child is progressing and highlight topics that need more practice before school assessments.",
      },
      {
        title: "Maximum 20 Students Per Batch",
        outcome:
          "We review each student’s written work regularly to catch sign errors and missing steps in their reasoning.",
      },
      {
        title: "Sunday Extra Support (10 AM to 2 PM)",
        outcome:
          "Students can bring questions from their schoolwork and revisit chapters they find difficult.",
      },
    ],
    curriculumSnapshot: [
      {
        area: "Middle School CBSE (Classes 7 to 8)",
        summary: "Number logic, foundational algebra, proportional reasoning, and visual geometry.",
      },
      {
        area: "Secondary CBSE (Classes 9 to 10)",
        summary: "Polynomials, deductive geometry, trigonometry, quadratics, and mastery of the full board exam format.",
      },
      {
        area: "Senior Secondary CBSE (Classes 11 to 12)",
        summary: "Functions, higher trigonometry, calculus, vectors, 3D geometry, and probability.",
      },
    ],
    roadmap: [
      {
        phase: "1. Repair & Concept Building",
        detail: "Identify earlier calculation or algebra gaps and explain each CBSE chapter from first principles.",
      },
      {
        phase: "2. Weekly Practice and Sunday Support",
        detail: "Students solve problems in groups of up to 20, take weekly tests, and can bring questions to extra Sunday sessions.",
      },
      {
        phase: "3. Structured Test Series",
        detail: "Timed papers in the CBSE format with case study and step marking feedback ahead of school & board exams.",
      },
    ],
    faqs: [
      {
        question: "Do you support both CBSE Standard and Basic Mathematics in Class 10?",
        answer:
          "Yes. Both Basic and Standard Mathematics students build strong NCERT fundamentals, with students taking Standard Mathematics getting extra practice on Exemplar and case study problems.",
      },
      {
        question: "How does Equbal Classes track my child's CBSE progress?",
        answer:
          "Through chapter tests, weekly tests, and structured test series so gaps are caught well before school examinations.",
      },
      {
        question: "What is the batch size and how do I check timings?",
        answer:
          "Batches are capped at 20 students. Submit the admission enquiry form or call +91 91758 91704 and we will respond within 24 hours with batch options.",
      },
    ],
  },
  icse: {
    slug: "icse",
    path: "/icse-maths-tuition/",
    name: "ICSE & ISC Mathematics",
    shortName: "ICSE / ISC",
    title: "ICSE & ISC Maths Tuition in Kharadi, Pune (Classes 7 to 12) | Equbal Classes",
    metaDescription:
      "Focused ICSE (Classes 7 to 10) & ISC (Classes 11 to 12) Maths tuition in Kharadi, Pune at Equbal Classes. Max 20 students per batch, weekly tests, and Sunday extra support.",
    heroHeadline: "ICSE & ISC Maths Coaching Built for Precision, Breadth, and Calm Execution.",
    heroSubheadline:
      "Designed for CISCE students (ICSE Classes 7 to 10 & ISC Classes 11 to 12) who need structured guidance across broad analytical topics, clean geometric proofs, and multistep problems.",
    whoIsThisFor: [
      {
        profile: "ICSE students overwhelmed by the breadth of the syllabus",
        detail:
          "From Commercial Mathematics (GST, Banking) to Circles and Coordinate Geometry, ICSE covers wide ground. We pace chapters steadily so nothing gets rushed.",
      },
      {
        profile: "Students losing marks in Section A short questions or multipart Section B problems",
        detail:
          "Weekly timed drills build accuracy on quick Section A items and clear step by step structure for multiconcept Section B questions.",
      },
      {
        profile: "Class 11 & 12 ISC students stepping into higher Calculus and Section B/C topics",
        detail:
          "Smaller batches of up to 20 students ensure abstract functions, differentiation, and integration are understood rather than crammed.",
      },
      {
        profile: "Students who need extra practice on neat geometric reasons and calculation tables",
        detail:
          "Teachers review students’ written work. Extra Sunday classes from 10 AM to 2 PM give students time to ask questions.",
      },
    ],
    benefits: [
      {
        title: "Dedicated CISCE Syllabus Alignment",
        outcome:
          "Lessons follow the pace and level of each syllabus, with ICSE for Classes 7 to 10 and ISC for Classes 11 to 12.",
      },
      {
        title: "Cleaner Working & Fewer Calculation Slips",
        outcome:
          "Organised columns and explicit geometric reasons protect marks in Banking, GST, Mensuration, and Circles.",
      },
      {
        title: "Chapter & Weekly Assessments",
        outcome:
          "Check understanding of each topic before school preliminary exams.",
      },
      {
        title: "Small Batches (Max 20) + Sunday Support",
        outcome:
          "Ample room for individual doubts during weekday batches and dedicated Sunday extra classes.",
      },
    ],
    curriculumSnapshot: [
      {
        area: "ICSE Middle School (Classes 7 to 8)",
        summary: "Arithmetic rigour, commercial percentage/interest basics, early algebra, and geometry foundations.",
      },
      {
        area: "ICSE Secondary (Classes 9 to 10)",
        summary: "Commercial Maths, expansions, logarithms, deductive geometry, trigonometry, and Section A/B board prep.",
      },
      {
        area: "ISC Senior Secondary (Classes 11 to 12)",
        summary: "Relations, higher algebra, calculus, probability, and Section B/C vectors & 3D geometry.",
      },
    ],
    roadmap: [
      {
        phase: "1. Concept & Presentation Foundation",
        detail: "Practise explaining each step clearly and presenting written work in line with CISCE marking expectations.",
      },
      {
        phase: "2. Weekly Tests and Chapter Assessments",
        detail: "Regular testing checks accuracy on problems covering several topics and prevents forgotten earlier modules.",
      },
      {
        phase: "3. Prelim & Board Test Series",
        detail: "Full ICSE/ISC paper simulations build speed, calm question selection, and calculation stamina.",
      },
    ],
    faqs: [
      {
        question: "Do you teach both ICSE (Classes 7 to 10) and ISC (Classes 11 to 12)?",
        answer:
          "Yes. Equbal Classes teaches ICSE Mathematics for Classes 7 to 10 and ISC Mathematics for Classes 11 to 12 in Kharadi.",
      },
      {
        question: "My child switched to ICSE and finds Commercial Maths and Geometry tough. Can you help?",
        answer:
          "Yes. Small batches (max 20 students) and Sunday extra classes (10 AM to 2 PM) help bridge foundational gaps smoothly.",
      },
      {
        question: "How do I enquire about batch availability and fees?",
        answer:
          "Submit the enquiry form or call +91 91758 91704. We respond within 24 hours.",
      },
    ],
  },
  "maharashtra-board": {
    slug: "maharashtra-board",
    path: "/maharashtra-board-maths-tuition/",
    name: "Maharashtra State Board Mathematics",
    shortName: "State Board (SSC / HSC)",
    title: "Maharashtra State Board Maths Tuition in Kharadi, Pune | Equbal Classes",
    metaDescription:
      "Maharashtra State Board (SSC & HSC) Maths tuition in Kharadi, Pune for Classes 7 to 12 at Equbal Classes. Balanced Algebra & Geometry mastery, max 20 students, weekly tests.",
    heroHeadline: "Master SSC Algebra & Geometry and HSC Maths Without Memorising Proofs.",
    heroSubheadline:
      "Designed for Maharashtra State Board students (Classes 7 to 12 SSC & HSC) seeking balanced command over Maths Part 1 and Part 2, regular weekly tests, and calm exam confidence.",
    whoIsThisFor: [
      {
        profile: "SSC students confident in Algebra (Part 1) who lose marks in Geometry (Part 2)",
        detail:
          "Many students treat theorems as paragraphs to memorise. We teach how to read a diagram and construct proofs logically.",
      },
      {
        profile: "Students who finish textbook exercises yet struggle with Problem Set or HOTS questions",
        detail:
          "Structured practice goes beyond solved examples so challenging board activity sheet and Problem Set questions feel familiar.",
      },
      {
        profile: "HSC Class 11 & 12 students adjusting to Paper 1 & Paper 2 Calculus and Vectors",
        detail:
          "Lessons connect SSC foundations to HSC topics such as differentiation, integration, and logic.",
      },
      {
        profile: "Parents wanting consistent weekly accountability in a small batch",
        detail:
          "With up to 20 students per batch, weekly tests, chapter assessments, and extra Sunday classes (10 AM to 2 PM), students receive support throughout the year.",
      },
    ],
    benefits: [
      {
        title: "Balanced Attention to Part 1 & Part 2",
        outcome:
          "Neither Algebra nor Geometry pulls down your child's overall Mathematics score.",
      },
      {
        title: "Logical Geometry Proof Training",
        outcome:
          "Students understand 'Given', 'To Prove', and diagram clues instead of blanking out during exams.",
      },
      {
        title: "Weekly Tests and Chapter Assessments",
        outcome:
          "Continuous written tests catch recurring sign and construction errors well before prelims.",
      },
      {
        title: "Sunday Extra Support (10 AM to 2 PM)",
        outcome:
          "Dedicated extra time to revisit difficult HSC or SSC chapters and clear doubts individually.",
      },
    ],
    curriculumSnapshot: [
      {
        area: "Classes 7 to 8 (State Board)",
        summary: "Core arithmetic fluency, algebraic operations, variation, and foundational geometry properties.",
      },
      {
        area: "Classes 9 to 10 SSC (Maths 1 & 2)",
        summary: "Preparation for both papers covering Algebra problem sets, Geometry theorems, constructions, and board formats.",
      },
      {
        area: "Classes 11 to 12 HSC (Maths 1 & 2)",
        summary: "Logic, matrices, trigonometry, vectors, 3D geometry, calculus, and board test series.",
      },
    ],
    roadmap: [
      {
        phase: "1. Understanding Both Papers",
        detail: "Build strong fundamentals across both Algebra and Geometry / Paper 1 and Paper 2 from week one.",
      },
      {
        phase: "2. Weekly Written Evaluation",
        detail: "Verify every chapter through weekly and chapter tests plus Sunday doubt resolution.",
      },
      {
        phase: "3. SSC / HSC Board Test Series",
        detail: "Timed practice with full papers focused on neat presentation, constructions, and time management.",
      },
    ],
    faqs: [
      {
        question: "Are both Maths Part 1 (Algebra) and Maths Part 2 (Geometry) covered equally?",
        answer:
          "Yes. Both papers are taught and tested regularly with equal emphasis on theorems, constructions, and Balbharati Problem Sets.",
      },
      {
        question: "Do you offer HSC Class 11 and 12 Maharashtra State Board coaching?",
        answer:
          "Yes. Both Class 11 and Class 12 HSC Mathematics (Part 1 & Part 2) are taught in batches capped at 20 students.",
      },
      {
        question: "How can parents enquire about available batches?",
        answer:
          "Use the enquiry form below or call +91 91758 91704. We respond within 24 hours.",
      },
    ],
  },
};

export const CLASSES_DATA: Record<GradeNumber, ClassInfo> = {
  7: {
    grade: 7,
    path: "/class-7-maths-tuition/",
    label: "Class 7 Maths Tuition",
    stageLabel: "Middle School Foundation",
    title: "Class 7 Maths Tuition in Kharadi, Pune | CBSE, ICSE & State Board | Equbal Classes",
    metaDescription:
      "Class 7 Maths tuition in Kharadi, Pune at Equbal Classes. Designed to build strong fundamentals before algebra and geometry get harder. Max 20 students/batch.",
    heroHeadline: "Class 7 Is Where Arithmetic Turns Into Algebra. Build the Right Habits Early.",
    heroSubheadline:
      "Designed for Class 7 students across CBSE, ICSE, and Maharashtra State Board to reduce sign errors, understand variables clearly, and gain lasting confidence.",
    whoIsThisFor: [
      {
        profile: "Students who did well up to Class 6 but feel confused by negative integers and 'x' in Class 7",
        detail:
          "Class 7 shifts away from pure numbers into abstract variables and equations. Getting this transition right prevents years of struggle.",
      },
      {
        profile: "Children making frequent careless mistakes in fractions, decimals, and ratios",
        detail:
          "Weekly tests and reviews of students' rough work help catch calculation errors early.",
      },
      {
        profile: "Parents wanting strong foundations before Class 8 and 9 pressure begins",
        detail:
          "A calm, encouraging batch of up to 20 students lets your child ask basic questions freely without embarrassment.",
      },
    ],
    benefits: [
      {
        title: "Eliminates Early Maths Fear",
        outcome:
          "Patient explanations help your child understand the rules and explain them in their own words.",
      },
      {
        title: "Weekly Tests and Chapter Assessments",
        outcome:
          "Confirm your child understands each chapter before the school term test exposes gaps.",
      },
      {
        title: "Max 20 Students + Sunday Extra Classes",
        outcome:
          "Personal attention on notebook steps plus Sunday support (10 AM to 2 PM) whenever extra practice is needed.",
      },
    ],
    boardNote: [
      { board: "CBSE Class 7", path: "/cbse-maths-tuition/", fitSummary: "Clear explanations of integers, equations, ratios, and triangles based on the NCERT syllabus." },
      { board: "ICSE Class 7", path: "/icse-maths-tuition/", fitSummary: "Broad CISCE pacing covering commercial arithmetic, algebraic products, and geometry." },
      { board: "State Board Class 7", path: "/maharashtra-board-maths-tuition/", fitSummary: "Strong foundational arithmetic, indices, equations, and angle reasoning." },
    ],
    curriculumSnapshot: [
      { area: "Number & Sign Fluency", summary: "Negative numbers, fractions, decimals, and rational operations without guesswork." },
      { area: "Early Algebra & Equations", summary: "Turning everyday word statements into clean linear equations." },
      { area: "Applied & Visual Geometry", summary: "Ratios, percentages, lines, angles, and triangle properties understood visually." },
    ],
    roadmap: [
      { phase: "1. Strengthen Number Sense", detail: "Fix fraction, decimal, and integer sign habits early in the term." },
      { phase: "2. Guided Weekly Practice", detail: "Learn to present solutions clearly, with weekly feedback in a small batch." },
      { phase: "3. Chapter & Term Readiness", detail: "Verify retention with chapter tests ahead of every school assessment." },
    ],
    faqs: [
      {
        question: "Why consider Maths tuition in Class 7 if school grades are currently average or decent?",
        answer:
          "Many primary school students rely on memory and hit a sudden wall when algebra and deductive geometry start in Classes 7 to 9. Class 7 builds the thinking habits needed for higher classes.",
      },
      {
        question: "Will my child get individual attention if they are shy about asking questions?",
        answer:
          "Yes. With up to 20 students per batch, the teacher can encourage quieter students to ask questions and review their work individually. Extra support is available on Sundays.",
      },
    ],
  },
  8: {
    grade: 8,
    path: "/class-8-maths-tuition/",
    label: "Class 8 Maths Tuition",
    stageLabel: "Bridge to Secondary School",
    title: "Class 8 Maths Tuition in Kharadi, Pune | CBSE, ICSE & State Board | Equbal Classes",
    metaDescription:
      "Class 8 Maths tuition in Kharadi, Pune at Equbal Classes. Strengthen algebra, factorisation, and geometry before the transition to Class 9 board foundations.",
    heroHeadline: "Build a Strong Foundation in Class 8 for Classes 9 and 10",
    heroSubheadline:
      "Designed for Class 8 students (CBSE, ICSE & State Board) to build algebraic fluency, geometric reasoning, and disciplined weekly test habits before high school begins.",
    whoIsThisFor: [
      {
        profile: "Students who get confused by algebraic identities, brackets, and factorisation",
        detail:
          "Factorisation and rearranging equations are used throughout Classes 9 and 10. Students practise both in Class 8.",
      },
      {
        profile: "Students who memorise mensuration or interest formulas without knowing when to apply them",
        detail:
          "Visual derivation helps students choose the right formula for word problems.",
      },
      {
        profile: "Parents preparing their child for the sharper pace of Class 9",
        detail:
          "Structured chapter tests and Sunday extra classes help students strengthen their foundations before secondary school.",
      },
    ],
    benefits: [
      {
        title: "Smooth Transition Into Class 9",
        outcome:
          "Closes hidden Class 6 to 7 arithmetic gaps while building Class 8 algebraic speed and accuracy.",
      },
      {
        title: "Regular Weekly Testing",
        outcome:
          "Builds exam temperament and catches small conceptual slips before unit tests.",
      },
      {
        title: "Focused Batches of Up to 20 Students",
        outcome:
          "The teacher reviews students’ written work regularly so they learn to present solutions clearly.",
      },
    ],
    boardNote: [
      { board: "CBSE Class 8", path: "/cbse-maths-tuition/", fitSummary: "NCERT & Exemplar grounding in equations, quadrilaterals, factorisation, and mensuration." },
      { board: "ICSE Class 8", path: "/icse-maths-tuition/", fitSummary: "Thorough CISCE practice in compound interest, inequations, sets, and solid figures." },
      { board: "State Board Class 8", path: "/maharashtra-board-maths-tuition/", fitSummary: "Expansion formulae, factorisation, parallel lines, and variation mastery." },
    ],
    curriculumSnapshot: [
      { area: "Algebraic Engine", summary: "Linear equations, identities, exponents, and confident factorisation." },
      { area: "Proportional & Commercial Maths", summary: "Direct/inverse variation, percentages, and interest word problems." },
      { area: "Geometry & Mensuration", summary: "Polygon reasoning, 3D surface areas, and volume logic." },
    ],
    roadmap: [
      { phase: "1. Repair Gaps Before Algebra", detail: "Ensure fractions, signs, and basic equations are completely solid." },
      { phase: "2. Master Factorisation & Logic", detail: "Practise progressive problem sets with weekly testing and mistake analysis." },
      { phase: "3. Class 9 Readiness", detail: "Cumulative revision ahead of finals so Class 9 starts from a position of confidence." },
    ],
    faqs: [
      {
        question: "Why is Class 8 considered a bridge year for board Maths?",
        answer:
          "Nearly every major topic in Classes 9 and 10, including quadratics, trigonometry, coordinate geometry, and mensuration, depends directly on Class 8 algebra and proportion skills.",
      },
      {
        question: "How are doubts resolved if my child misses a concept in school?",
        answer:
          "Students can ask questions in class and revisit difficult topics in extra Sunday sessions from 10 AM to 2 PM.",
      },
    ],
  },
  9: {
    grade: 9,
    path: "/class-9-maths-tuition/",
    label: "Class 9 Maths Tuition",
    stageLabel: "Board Foundation Year",
    title: "Class 9 Maths Tuition in Kharadi, Pune | CBSE, ICSE & SSC | Equbal Classes",
    metaDescription:
      "Class 9 Maths tuition in Kharadi, Pune for CBSE, ICSE, and Maharashtra SSC at Equbal Classes. Prevent the Class 9 score drop with max 20 students, weekly tests, and clear Geometry proofs.",
    heroHeadline: "Stop the Sudden Class 9 Maths Drop Before It Becomes Class 10 Stress.",
    heroSubheadline:
      "Designed for Class 9 students (CBSE, ICSE & SSC) adjusting to formal Geometry proofs, deeper Polynomials, and faster school pacing. Batches have up to 20 students.",
    whoIsThisFor: [
      {
        profile: "Students whose marks dropped sharply between Class 8 and Class 9",
        detail:
          "Class 9 shifts abruptly from calculation to abstract proofs and multistep algebra. Guided structure restores stability quickly.",
      },
      {
        profile: "Students who freeze on 'Prove that...' Geometry riders",
        detail:
          "Instead of memorising textbook proofs, students learn how to mark diagrams, spot triangle/circle clues, and write logical reasons.",
      },
      {
        profile: "Parents planning a calm Class 10 Board year ahead",
        detail:
          "Strong Class 9 clarity removes half the anxiety of Class 10 because Class 10 theorems and quadratics build straight on Class 9.",
      },
    ],
    benefits: [
      {
        title: "Demystifies Geometry Proofs",
        outcome:
          "Students learn how proofs are constructed step by step instead of cramming paragraphs before exams.",
      },
      {
        title: "Chapter & Weekly Accountability",
        outcome:
          "Identify which specific chapter or theorem type is shaky months before annual finals.",
      },
      {
        title: "Sunday Extra Support (10 AM to 2 PM)",
        outcome:
          "Extra weekend practice helps close gaps in algebra from Classes 7 and 8 while students work through their current Class 9 chapters.",
      },
    ],
    boardNote: [
      { board: "CBSE Class 9", path: "/cbse-maths-tuition/", fitSummary: "Polynomials, triangle congruence, circle theorems, coordinate plane, and Exemplar depth." },
      { board: "ICSE Class 9", path: "/icse-maths-tuition/", fitSummary: "Logarithms, expansions, midpoint & Pythagoras theorems, and introductory trigonometry." },
      { board: "Maharashtra SSC Class 9", path: "/maharashtra-board-maths-tuition/", fitSummary: "Balanced Part 1 (Algebra) and Part 2 (Geometry proofs, circles, trigonometry) mastery." },
    ],
    curriculumSnapshot: [
      { area: "Real Numbers & Polynomials", summary: "Surds, factor/remainder logic, and linear equations in two variables." },
      { area: "Deductive Geometry", summary: "Triangle congruence, quadrilaterals, and circle proof reasoning." },
      { area: "Mensuration & Trigonometry", summary: "3D surface/volume problems and early trigonometric ratios (ICSE/SSC)." },
    ],
    roadmap: [
      { phase: "1. Bridge Class 8 to Class 9", detail: "Stabilise algebra speed and introduce proofreading habits from day one." },
      { phase: "2. Weekly Written Testing", detail: "Strict feedback on reasoning steps, diagrams, and calculation precision." },
      { phase: "3. Annual Exams and Class 10 Readiness", detail: "Cumulative revision tests so Class 10 opens smoothly." },
    ],
    faqs: [
      {
        question: "Why do strong Class 8 students suddenly find Class 9 Maths tough?",
        answer:
          "Class 9 introduces formal Geometry proofs and deeper algebraic abstraction at a faster pace. Students practise organising their proofs and explaining each step.",
      },
      {
        question: "What is the maximum batch size for Class 9?",
        answer:
          "Each batch has up to 20 students. Students take weekly tests and can ask questions in extra Sunday classes.",
      },
    ],
  },
  10: {
    grade: 10,
    path: "/class-10-maths-tuition/",
    label: "Class 10 Board Maths Tuition",
    stageLabel: "Board Examination Year",
    title: "Class 10 Board Maths Tuition in Kharadi, Pune | CBSE, ICSE & SSC | Equbal Classes",
    metaDescription:
      "Class 10 Board Maths tuition in Kharadi, Pune for CBSE, ICSE, and SSC at Equbal Classes. Weekly tests, structured board test series, max 20 students, and documented 98.5% / 98.4% board achievers.",
    heroHeadline: "Walk Into the Class 10 Board Maths Exam Prepared, Calm, and On Time.",
    heroSubheadline:
      "For Class 10 students preparing for CBSE, ICSE, and SSC board exams. Lessons cover the full syllabus, with weekly tests, chapter assessments, and timed practice.",
    whoIsThisFor: [
      {
        profile: "Students aiming for 90% or higher in their board exams",
        detail:
          "Equbal Classes reported 18 listed CBSE students scoring 90%+ in 2025 to 2026 (highest 98.4%) and 20 listed CBSE/ICSE students scoring 90%+ in 2024 to 2025 (highest 98.5%).",
      },
      {
        profile: "Students who understand the material but lose marks under time pressure or make avoidable errors",
        detail:
          "Our structured test series and weekly mistake reviews train pacing for a three hour paper, rough work hygiene, and step marking precision.",
      },
      {
        profile: "Students struggling with Trigonometry identities, Quadratic word problems, or Circle riders",
        detail:
          "Concept teaching and extra Sunday classes (10 AM to 2 PM) give students more time to work through difficult topics.",
      },
    ],
    benefits: [
      {
        title: "Structured Board Test Series",
        outcome:
          "Repeated practice with full papers helps students get used to the pace of a three hour board exam.",
      },
      {
        title: "Chapter & Weekly Assessments",
        outcome:
          "Early chapters stay fresh through January instead of fading during preboard season.",
      },
      {
        title: "Small Batch Accountability (Max 20)",
        outcome:
          "Individual feedback shows students where they lose marks for errors in signs, units, or presentation.",
      },
    ],
    boardNote: [
      { board: "CBSE Class 10", path: "/cbse-maths-tuition/", fitSummary: "Practice with NCERT textbooks and the Exemplar, plus questions that test reasoning and apply concepts to case studies." },
      { board: "ICSE Class 10", path: "/icse-maths-tuition/", fitSummary: "Commercial Maths (GST, Banking, Shares), Similarity, Circles, and Section A/B speed." },
      { board: "Maharashtra SSC Class 10", path: "/maharashtra-board-maths-tuition/", fitSummary: "Full Maths 1 & Maths 2 coverage, Problem Sets, theorems, and board activity format." },
    ],
    curriculumSnapshot: [
      { area: "Algebra & Number Systems", summary: "Linear systems, quadratic modelling, AP, and financial/commercial modules." },
      { area: "Trigonometry & Similarity", summary: "Logical identities, heights & distances, triangle similarity, and circle tangents." },
      { area: "Mensuration, Coordinate & Stats", summary: "Combined solids, coordinate geometry, probability, and clean calculation accuracy." },
    ],
    roadmap: [
      { phase: "1. Complete Conceptual Syllabus", detail: "Finish all board chapters clearly with chapter tests well ahead of school prelims." },
      { phase: "2. Cumulative Revision & Doubts", detail: "Weekly tests + Sunday extra support target weak chapters and recurring error patterns." },
      { phase: "3. Board Test Series for the Full Syllabus", detail: "Timed mock exams graded with step marking in the board format to build calm execution." },
    ],
    faqs: [
      {
        question: "What Class 10 Board results has Equbal Classes reported?",
        answer:
          "On its published posters, Equbal Classes reported a highest score of 98.4% with 18 listed CBSE achievers scoring 90%+ in 2025 to 2026, 98.5% with 20 listed CBSE/ICSE achievers scoring 90%+ in 2024 to 2025, and up to 100% in individual Mathematics marks in 2023 to 2024.",
      },
      {
        question: "How do you help Class 10 students finish the paper on time?",
        answer:
          "Through regular weekly timed tests and a structured test series covering the full syllabus that builds section pacing and reduces hesitation.",
      },
    ],
  },
  11: {
    grade: 11,
    path: "/class-11-maths-tuition/",
    label: "Class 11 Maths Tuition",
    stageLabel: "Senior Secondary Transition",
    title: "Class 11 Maths Tuition in Kharadi, Pune | CBSE, ISC & HSC | Equbal Classes",
    metaDescription:
      "Class 11 Maths tuition in Kharadi, Pune for CBSE, ISC, and Maharashtra HSC at Equbal Classes. Bridge the transition from Class 10 to Class 11 with max 20 students, weekly tests, and Sunday doubt support.",
    heroHeadline: "Handle the Steepest Jump in School Maths With Clarity From Class 10 to Class 11.",
    heroSubheadline:
      "Designed for Class 11 students (CBSE, ISC & HSC) stepping into Functions, Radian Trigonometry, Combinatorics, Conics, and Limits without letting the syllabus pace overwhelm them.",
    whoIsThisFor: [
      {
        profile: "Strong Class 10 students suddenly shocked by the jump in Class 11 Maths difficulty",
        detail:
          "Class 11 introduces dozens of trigonometric identities, domain/range thinking, and calculus roots much faster than Class 10.",
      },
      {
        profile: "Parents who know neglecting Class 11 directly hurts Class 12 Board Maths",
        detail:
          "Class 12 Integration, Differential Equations, and Inverse Trigonometry rely heavily on Class 11 foundations.",
      },
      {
        profile: "Students needing mentorship in small batches to ask 'why' on abstract chapters",
        detail:
          "Max 20 students per batch and Sunday extra classes (10 AM to 2 PM) keep pace manageable and doubts resolved.",
      },
    ],
    benefits: [
      {
        title: "Visual & Logical Formula Mastery",
        outcome:
          "Students learn how trigonometric and coordinate identities connect so they don't drown in memorisation.",
      },
      {
        title: "Weekly Accountability All Year",
        outcome:
          "Prevents the common mistake of treating Class 11 casually until Term 2 exams arrive.",
      },
      {
        title: "Foundations for Class 12 Calculus",
        outcome:
          "Students build a foundation in functions, limits, and derivatives before moving on to Class 12 calculus.",
      },
    ],
    boardNote: [
      { board: "CBSE Class 11", path: "/cbse-maths-tuition/", fitSummary: "Sets, functions, trigonometry, complex numbers, P&C, conics, and limits & derivatives." },
      { board: "ISC Class 11", path: "/icse-maths-tuition/", fitSummary: "CISCE Section A/B/C coverage from quadratic theory and conics to limits & statistics." },
      { board: "Maharashtra HSC Class 11", path: "/maharashtra-board-maths-tuition/", fitSummary: "Full HSC Part 1 & Part 2 topics aligned to college unit and annual exams." },
    ],
    curriculumSnapshot: [
      { area: "Functions & Trigonometry", summary: "Graphical intuition for domain, range, and trigonometric transformations." },
      { area: "Higher Algebra & Counting", summary: "Complex numbers, binomial reasoning, and structured Permutations & Combinations." },
      { area: "Coordinate & Early Calculus", summary: "Straight lines, circles, conics, limits, and derivatives from first principles." },
    ],
    roadmap: [
      { phase: "1. Bridge Class 10 to 11", detail: "Smooth transition into sets, functions, and radian trigonometry." },
      { phase: "2. Weekly Concept Checks", detail: "Regular written tests keep abstract algebra and conics structured." },
      { phase: "3. Class 12 Readiness", detail: "Consolidate limits, derivatives, and trigonometry before entering Class 12." },
    ],
    faqs: [
      {
        question: "Why does Class 11 Maths feel so much harder than Class 10?",
        answer:
          "Class 11 introduces higher abstraction at a steeper pace, with functions, radian trigonometry, combinatorics, and limits. Steady weekly guidance keeps it manageable.",
      },
      {
        question: "Do you cover CBSE, ISC, and Maharashtra HSC Class 11?",
        answer:
          "Yes, all three boards are supported in small batches of up to 20 students.",
      },
    ],
  },
  12: {
    grade: 12,
    path: "/class-12-maths-tuition/",
    label: "Class 12 Board Maths Tuition",
    stageLabel: "Senior Secondary Board",
    title: "Class 12 Board Maths Tuition in Kharadi, Pune | CBSE, ISC & HSC | Equbal Classes",
    metaDescription:
      "Class 12 Board Maths tuition in Kharadi, Pune for CBSE, ISC, and Maharashtra HSC at Equbal Classes. Master Calculus, Vectors & Matrices with weekly tests, max 20 students, and structured board test series.",
    heroHeadline: "Master Class 12 Calculus, Vectors, and Matrices for Board Day.",
    heroSubheadline:
      "Designed for Class 12 Board students (CBSE, ISC & HSC) seeking deep clarity in Differential & Integral Calculus, structured weekly testing, and board mock exams covering the full syllabus.",
    whoIsThisFor: [
      {
        profile: "Class 12 students who freeze on Integration or Differential Equations",
        detail:
          "We teach clear decision maps that show how to recognise substitution, parts, or partial fractions logically rather than guessing.",
      },
      {
        profile: "Students who enter Class 12 unsure about Class 11 trigonometry or functions",
        detail:
          "Early bridge reinforcement and Sunday extra classes (10 AM to 2 PM) fix essential Class 11 dependencies quickly.",
      },
      {
        profile: "Board aspirants wanting disciplined evaluation of timed mock papers",
        detail:
          "Structured test series and step by step script reviews protect marks across Calculus, Matrices, Vectors, 3D, and Probability.",
      },
    ],
    benefits: [
      {
        title: "Systematic Calculus Mastery",
        outcome:
          "Helps students prepare for the section of the Class 12 paper worth the most marks.",
      },
      {
        title: "Weekly Tests and Chapter Assessments",
        outcome:
          "Tracks retention across Part 1 and Part 2 continuously so no unit is left to the last month.",
      },
      {
        title: "Small Batches (Max 20) + Sunday Support",
        outcome:
          "Students can ask questions about difficult derivations, visualise 3D geometry, and work through board exam case studies.",
      },
    ],
    boardNote: [
      { board: "CBSE Class 12", path: "/cbse-maths-tuition/", fitSummary: "ITF, matrices, calculus, vectors & 3D, linear programming, probability, and case studies." },
      { board: "ISC Class 12", path: "/icse-maths-tuition/", fitSummary: "CISCE Section A/B/C coverage across calculus, determinants, probability, and 3D/vectors." },
      { board: "Maharashtra HSC Class 12", path: "/maharashtra-board-maths-tuition/", fitSummary: "Complete HSC Maths 1 (Logic, Matrices, Vectors, 3D) & Maths 2 (Differentiation, Integration, DE)." },
    ],
    curriculumSnapshot: [
      { area: "Differential & Integral Calculus", summary: "Continuity, applications of derivatives, systematic integration, and differential equations." },
      { area: "Linear Algebra, Vectors & 3D", summary: "Matrices, determinants, spatial lines/planes, and clean calculation accuracy." },
      { area: "Logic, LPP & Probability", summary: "Strategies for accurate scoring in structured board modules." },
    ],
    roadmap: [
      { phase: "1. Class 11 Bridge + Calculus Core", detail: "Reinforce prerequisite trigonometry and build Calculus from strong roots." },
      { phase: "2. Weekly Written Evaluation", detail: "Chapter and weekly tests with Sunday extra doubt resolution." },
      { phase: "3. Board Test Series with Full Papers", detail: "Timed CBSE, ISC, or HSC mock papers with detailed step marking feedback." },
    ],
    faqs: [
      {
        question: "What if my child's understanding of Class 11 trigonometry or limits was weak before starting Class 12?",
        answer:
          "We reinforce essential Class 11 trigonometry, functions, and derivative basics early, with support from Sunday extra classes (10 AM to 2 PM), so Class 12 Calculus makes sense.",
      },
      {
        question: "Are CBSE, ISC, and Maharashtra HSC Class 12 all taught?",
        answer:
          "Yes, each board's specific topics and question formats are covered in focused batches of up to 20 students.",
      },
    ],
  },
};

export const HOME_FAQS = [
  {
    question: "Where can I find Mathematics tuition for Class 10 in Kharadi?",
    answer:
      "Equbal Classes (equbalmaths.com), established in 2015 and located opposite Forest County, Gate No. 1, Kharadi, Pune, specialises exclusively in Mathematics tuition for Classes 7 to 12, including dedicated Class 10 board preparation.",
  },
  {
    question: "Which Maths classes in Kharadi support CBSE, ICSE / ISC, and Maharashtra Board students?",
    answer:
      "Equbal Classes supports CBSE, ICSE (Classes 7 to 10), ISC (Classes 11 to 12), and Maharashtra State Board (SSC & HSC) students with practice aligned with each board, weekly tests, and chapter assessments.",
  },
  {
    question: "Is there Mathematics tuition near Forest County and EON IT Park?",
    answer:
      "Yes. Equbal Classes is directly opposite Forest County, Gate No. 1, Kharadi, right beside the EON IT Park corridor and easily reachable from Rakshak Nagar, Thite Nagar, Chandan Nagar, Viman Nagar, Wagholi, Keshav Nagar, and Mundhwa.",
  },
  {
    question: "What is the batch size at Equbal Classes?",
    answer:
      "Each batch has up to 20 students, so students have time to ask questions and receive feedback on their written work.",
  },
  {
    question: "Which Mathematics tuition classes offer weekly tests in Kharadi?",
    answer:
      "Equbal Classes conducts regular weekly tests, chapter assessments, and structured test series so parents and students identify learning gaps long before school or board examinations.",
  },
  {
    question: "Are Sunday extra Maths classes available in Kharadi?",
    answer:
      "Yes. Alongside Monday to Saturday operating hours (4:00 PM to 9:00 PM), Equbal Classes runs Sunday extra classes from 10:00 AM to 2:00 PM to answer questions and reinforce difficult topics.",
  },
  {
    question: "Where can parents enquire about Class 11 and 12 Mathematics tuition near Wagholi or Kharadi?",
    answer:
      "Parents from Kharadi, Wagholi, Viman Nagar, Chandan Nagar, Keshav Nagar, and nearby areas can enquire directly with Equbal Classes online at equbalmaths.com or call +91 91758 91704 for Class 11 and 12 CBSE, ISC, and HSC Mathematics batches.",
  },
  {
    question: "What academic results has Equbal Classes reported?",
    answer:
      "On its published Class 10 Board result posters, Equbal Classes reported a highest score of 98.4% with 18 listed students scoring 90%+ in 2025 to 2026 (CBSE), 98.5% with 20 listed students scoring 90%+ in 2024 to 2025 (CBSE & ICSE), and up to 100% in individual Mathematics marks in 2023 to 2024.",
  },
  {
    question: "How do parents enquire about class times and fees?",
    answer:
      "Because batch availability and schedules depend on the student's class and board, parents can submit the short admission enquiry form or call +91 91758 91704. Equbal Classes responds within 24 hours.",
  },
];
