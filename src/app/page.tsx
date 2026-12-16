import { AdmissionLink } from "@/components/AdmissionDialog";
import Image from "next/image";
import Link from "next/link";
import { AcademicSystemSection } from "@/components/AcademicSystemSection";
import { ClassroomStorySection } from "@/components/ClassroomStorySection";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { NeighbourhoodMap } from "@/components/NeighbourhoodMap";
import { MathBackdrop, MathDivider } from "@/components/MathBackdrop";
import { ResultsShowcase } from "@/components/ResultsShowcase";
import { Reveal } from "@/components/Reveal";
import { ReviewsMarquee } from "@/components/ReviewsMarquee";
import { EditorialHeading } from "@/components/EditorialHeading";
import { TextDecoder } from "@/components/shadcn-space/animated-text/animated-text-09";
import ComparisonCard from "@/components/shadcn-space/card/card-21";
import { NumberTicker } from "@/components/shadcn-space/number-ticker/number-ticker-01";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";
import { HOME_FAQS } from "@/data/curriculum";
import {
  buildOrganizationSchema,
  buildPersonSchema,
  buildWebsiteSchema,
} from "@/lib/schema";

const PARENT_BENEFITS = [
  {
    feature: "Dedicated Mathematics Specialist",
    benefit:
      "Every teaching hour, worksheet, and evaluation focuses solely on Maths.",
  },
  {
    feature: "Maximum 20 Students Per Batch",
    benefit:
      "Smaller batches give quieter students room to ask questions and let the teacher review each student’s written work.",
  },
  {
    feature: "Chapter Assessments",
    benefit:
      "Confirms that your child understands the current chapter before moving forward to harder topics.",
  },
  {
    feature: "Weekly Written Tests",
    benefit:
      "Identifies learning gaps and careless calculation errors early, long before school terminal examinations arrive.",
  },
  {
    feature: "Sunday Extra Classes (10 AM to 2 PM)",
    benefit:
      "Additional dedicated weekend support to clear pending doubts and strengthen difficult chapters without rushing.",
  },
  {
    feature: "Structured Test Series",
    benefit:
      "Builds familiarity with CBSE, ICSE/ISC, and Maharashtra Board question patterns and time management for three hour exams.",
  },
];

const COMPARISON_ROWS = [
  {
    dimension: "Subject Focus",
    general: "Learning multiple subjects inside one general coaching schedule",
    equbal: "Dedicated mathematics instruction for Classes 7 to 12",
  },
  {
    dimension: "Progress Checks",
    general: "Waiting until school unit or terminal exams to spot weak chapters",
    equbal: "Weekly tests and assessments at the end of each chapter",
  },
  {
    dimension: "Batch Attention",
    general: "Larger lecture groups with limited scope for individual questions",
    equbal: "Focused batches of up to 20 students",
  },
  {
    dimension: "Exam Practice",
    general: "Revision concentrated shortly before examination dates",
    equbal: "Continuous practice solving problems and structured test series",
  },
  {
    dimension: "Doubt Support",
    general: "Academic support limited strictly to weekday timetable slots",
    equbal: "Extra Sunday classes (10 AM to 2 PM) for help with difficult topics",
  },
];

const HERO_PHOTOS = [
  {
    src: "/images/classroom/classroom-focused-study.webp",
    alt: "Students solving Mathematics exercises in Equbal Classes classroom in Kharadi, Pune",
    caption: "Focused Batch Practice",
  },
  {
    src: "/images/classroom/story-concept-teaching.webp",
    alt: "Equbal Sir guiding students on core Mathematics concepts in Kharadi",
    caption: "Concept-First Teaching",
  },
  {
    src: "/images/classroom/story-weekly-testing.webp",
    alt: "Students writing weekly Mathematics assessments at Equbal Classes",
    caption: "Weekly Written Tests",
  },
] as const;

const PROGRAMME_STAGES = [
  {
    stage: "Stage 01 · Classes 7 & 8",
    title: "Building Mathematical Foundations",
    description:
      "Preventing sign slips, fraction confusion, and early algebra hesitation so secondary grades start from a strong foundation.",
    links: [
      { label: "Class 7 Maths Tuition", href: "/class-7-maths-tuition/" },
      { label: "Class 8 Maths Tuition", href: "/class-8-maths-tuition/" },
    ],
  },
  {
    stage: "Stage 02 · Classes 9 & 10",
    title: "Strengthening Problem Solving & Board Preparation",
    description:
      "Mastering deductive Geometry proofs, Trigonometry, Quadratics, and time management for CBSE, ICSE, and SSC board papers.",
    links: [
      { label: "Class 9 Maths Tuition", href: "/class-9-maths-tuition/" },
      { label: "Class 10 Board Maths", href: "/class-10-maths-tuition/" },
    ],
  },
  {
    stage: "Stage 03 · Classes 11 & 12",
    title: "Advanced Mathematical Thinking & Senior Boards",
    description:
      "Supporting the transition from Class 10 to Class 11 and building a strong understanding of functions, calculus, vectors, and 3D geometry for CBSE, ISC, and HSC.",
    links: [
      { label: "Class 11 Maths Tuition", href: "/class-11-maths-tuition/" },
      { label: "Class 12 Board Maths", href: "/class-12-maths-tuition/" },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebsiteSchema()} />
      <JsonLd data={buildPersonSchema()} />

      {/* SECTION 1: HERO + IMMEDIATE CREDIBILITY STRIP (FIRST TWO VIEWPORTS) */}
      <section className="relative overflow-hidden border-b border-hairline bg-math-grid">
        <MathBackdrop />
        <span
          aria-hidden="true"
          className="math-float pointer-events-none absolute top-14 right-10 hidden select-none font-mono text-7xl text-ink/[0.04] lg:block"
        >
          ∑ ∫
        </span>
        <span
          aria-hidden="true"
          className="math-float-delayed pointer-events-none absolute bottom-20 left-8 hidden select-none font-mono text-6xl text-ink/[0.04] lg:block"
        >
          π Δ θ
        </span>

        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-12 pb-8 sm:px-6 md:pt-16 md:pb-10 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-20">
          <div className="hero-enter min-w-0 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-accent/20 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent">
              <span>Kharadi, Pune</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span>Est. 2015 · 15 years of teaching experience</span>
              <span aria-hidden="true" className="text-muted">
                ·
              </span>
              <span>Classes 7 to 12</span>
            </div>

            <EditorialHeading
              as="h1"
              immediate
              underlineLast
              className="mt-5 text-[clamp(2.25rem,4.9vw,3.75rem)] leading-[1.06] font-bold tracking-[-0.04em] text-ink"
              lines={[
                { text: "Maths Tuition in Kharadi." },
                {
                  text: "Built for Understanding, Not Memorising.",
                  accent: true,
                },
              ]}
            />

            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal sm:text-lg">
              Specialised Mathematics tuition for{" "}
              <strong className="font-semibold text-ink">
                Classes 7 to 12
              </strong>{" "}
              across CBSE, ICSE / ISC, and Maharashtra State Board, with focused
              batches of up to 20 students, weekly tests, and Sunday extra classes
              opposite Forest County, Gate No. 1, Kharadi.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <AdmissionLink
                href="#enquire"
                location="home_hero"
                className="rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-canvas shadow-sm transition-colors hover:bg-accent"
              >
                Enquire for Admission
              </AdmissionLink>
              <a
                href="#results"
                className="rounded-xl border border-hairline bg-canvas px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:bg-accent-soft"
              >
                Explore Our Results
              </a>
              <a
                href="#enquire"
                className="rounded-xl border border-hairline bg-canvas px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:bg-accent-soft"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Asymmetrical Layered Authentic Classroom Composition */}
          <div className="hero-enter-delay min-w-0 lg:col-span-6">
            <div className="relative mx-auto max-w-xl sm:pb-10 lg:pb-12">
              <div className="rounded-3xl border border-hairline bg-canvas p-2 shadow-[0_24px_55px_-30px_rgba(18,21,28,0.36)]">
                <div
                  className="hero-reel relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone"
                  aria-label="Equbal Classes Kharadi classroom gallery"
                >
                  <div className="hero-reel-track h-full">
                    {[0, 1].map((dup) => (
                      <div
                        key={dup}
                        aria-hidden={dup === 1 || undefined}
                        className="flex h-full shrink-0 gap-2.5 pr-2.5"
                      >
                        {HERO_PHOTOS.map((photo) => (
                          <figure
                            key={`${dup}-${photo.src}`}
                            className="relative h-full w-[260px] shrink-0 overflow-hidden rounded-xl bg-stone sm:w-[440px]"
                          >
                            <Image
                              src={photo.src}
                              alt={dup === 0 ? photo.alt : ""}
                              fill
                              priority={dup === 0}
                              loading="eager"
                              sizes="(max-width: 640px) 260px, 440px"
                              className="object-cover"
                            />
                            <figcaption className="absolute top-2.5 left-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-canvas backdrop-blur-xs">
                              {photo.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Layered secondary frame */}
              <div className="mt-3 flex items-center gap-4 rounded-2xl border border-hairline bg-canvas p-3 sm:absolute sm:right-5 sm:bottom-0 sm:mt-0 sm:w-72 sm:shadow-lg">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-stone">
                  <Image
                    src="/images/classroom/classroom-exam-supervision.webp"
                    alt="Equbal Classes teacher supervising weekly written Mathematics test"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="text-xs leading-snug">
                  <p className="font-semibold text-ink">
                    Written Tests Every Week
                  </p>
                  <p className="mt-0.5 text-muted">
                    Supervised practice &amp; step by step error review in
                    Kharadi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Immediate Business Strip */}
        <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-5 [&>div]:bg-canvas [&>div:last-child]:col-span-2 lg:[&>div:last-child]:col-span-1">
            <div className="px-4 py-4 sm:px-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Experience
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                <NumberTicker end={15} start={5} duration={1.1} suffix=" Years" /> of Teaching
              </p>
              <p className="text-xs text-muted">
                Established 2015 · Maths Specialist
              </p>
            </div>
            <div className="px-4 py-4 sm:px-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Batch Limit
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Max <NumberTicker end={20} start={8} duration={1.1} /> Students
              </p>
              <p className="text-xs text-muted">
                Classes 7 to 12 · CBSE, ICSE/ISC, State
              </p>
            </div>
            <div className="px-4 py-4 sm:px-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Assessments
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Weekly &amp; Chapter Tests
              </p>
              <p className="text-xs text-muted">
                Plus structured board test series
              </p>
            </div>
            <div className="px-4 py-4 sm:px-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Timings &amp; Support
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                Monday to Saturday 4 to 9 PM
              </p>
              <p className="text-xs text-muted">
                Sunday Extra Classes: 10 AM to 2 PM
              </p>
            </div>
            <div className="px-4 py-4 sm:px-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Reported Results
              </p>
              <p className="mt-1 text-base font-semibold text-ink">
                <NumberTicker end={98.5} start={85} decimals={1} duration={1.3} suffix="%" /> / 98.4% Top
              </p>
              <p className="text-xs text-muted">
                20 (2024 to 2025) &amp; 18 (2025 to 2026) scored 90%+
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MEET EQUBAL SIR (IMMEDIATELY AFTER HERO) */}
      <section className="border-b border-hairline bg-canvas py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-hairline bg-stone p-2.5 shadow-sm">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-canvas">
                <Image
                  src="/images/classroom/equbal-sir-mentor.webp"
                  alt="Equbal Sir, Founder and Mathematics Educator at Equbal Classes, Kharadi, Pune"
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 px-3 py-2.5 text-xs">
                <span className="font-semibold text-ink">Equbal Sir</span>
                <span className="font-mono text-[11px] text-muted">
                  Maths Educator · Since 2015
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delayMs={80}>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              <TextDecoder
                text="Meet Your Mathematics Mentor"
                glyphs="∑∫π√Δθλ∞∂≈"
                inkColor="var(--ink-muted)"
                accentColor="var(--accent-strong)"
                scrambleColor="var(--accent-strong)"
              />
            </p>
            <EditorialHeading
              as="h2"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
              lines={[
                { text: "Personal Guidance From Equbal Sir." },
                {
                  text: "Built Over 15 Years of Focused Teaching.",
                  accent: true,
                },
              ]}
            />
            <p className="mt-4 text-base leading-relaxed text-charcoal">
              Established in 2015 in Kharadi, Equbal Classes was built around one
              belief: when Mathematics is taught clearly in a smaller room,
              students stop fearing chapters and start thinking logically.
              Equbal Sir teaches Classes 7 to 12 across CBSE, ICSE / ISC,
              and Maharashtra State Board, personally checking written steps,
              tracking weekly tests, and guiding Sunday doubt sessions.
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-hairline py-5 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Experience
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  15 Years
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Batch Cap
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  Max 20
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Specialisation
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  Maths 7 to 12
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Sunday Support
                </dt>
                <dd className="mt-1 text-base font-semibold text-ink">
                  10 AM to 2 PM
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <AdmissionLink
                href="#enquire"
                className="bg-ink px-5 py-3 text-xs font-semibold tracking-wide text-canvas transition-colors hover:bg-charcoal"
              >
                Enquire for Admission
              </AdmissionLink>
              <a
                href={getPhoneHref()}
                className="border border-hairline bg-stone px-5 py-3 text-xs font-semibold text-ink transition-colors hover:border-ink"
              >
                Talk to Equbal Sir ({SITE_CONFIG.phoneDisplay})
              </a>
              <Link
                href="/about/"
                className="text-xs font-semibold text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
              >
                About Equbal Classes →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2B: PHOTO STORY — PERSONAL GUIDANCE. PROVEN RESULTS. */}
      <MathDivider symbol="π" />
      <section className="border-b border-hairline bg-stone py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Inside the Classroom · Kharadi, Pune
                </p>
                <EditorialHeading
                  as="h2"
                  underlineLast
                  className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
                  lines={[
                    { text: "Personal Guidance." },
                    { text: "Proven Results.", accent: true },
                  ]}
                />
                <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
                  A closer look at how small batches, calm mentorship, weekly
                  written testing, and Sunday extra classes turn daily effort
                  into lasting academic confidence.
                </p>
              </div>
              <Link
                href="/about/"
                className="shrink-0 text-xs font-semibold uppercase tracking-wider text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
              >
                Learn more about our approach →
              </Link>
            </div>
          </Reveal>

          <ClassroomStorySection />
        </div>
      </section>

      {/* SECTION 2C: SPECIALIST POSITIONING — FEATURE TO PARENT BENEFIT */}
      <section className="border-b border-hairline bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Why Specialist Maths Coaching
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  How We Help Students Make Progress
                </h2>
              </div>
              <p className="max-w-sm text-sm text-muted">
                Our academic routine is designed so
                parents see progress before exam week.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
            {PARENT_BENEFITS.map((item, idx) => (
              <Reveal key={item.feature} delayMs={idx * 40}>
                <div className="story-card flex h-full flex-col justify-between bg-canvas p-6">
                  <div>
                    <span className="font-mono text-xs text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-ink">
                      {item.feature}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal">
                      {item.benefit}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PARENT-FOCUSED PROBLEM & SOLUTION */}
      <section className="border-b border-hairline bg-stone py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Understanding Where Maths Trouble Starts
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              The Problem May Not Be This Chapter. It May Be the Previous One.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal">
              Parents often notice that a child remembers a formula in homework
              yet freezes when an exam question changes the wording. In most
              cases, the issue is an unaddressed earlier gap
              in algebraic basics, fraction manipulation, or geometric logic
              that quietly accumulates across classes.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="border border-hairline bg-canvas p-4">
                <h3 className="text-sm font-semibold text-ink">
                  Why Waiting Until Class 10 Hurts
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Class 9 and Class 10 board chapters rely directly on Class 7 to 8
                  algebra and geometry. Early clarity keeps senior transition
                  calm.
                </p>
              </div>
              <div className="border border-hairline bg-canvas p-4">
                <h3 className="text-sm font-semibold text-ink">
                  Better Understanding Beats Blind Repetition
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  Solving fifty problems using memorised steps fails on unseen
                  board questions. Understanding why a method works helps students apply it to familiar and unfamiliar questions.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <AdmissionLink
                href="#enquire"
                className="bg-ink px-5 py-3 text-xs font-semibold tracking-wide text-canvas hover:bg-charcoal"
              >
                Discuss Your Child&apos;s Learning Needs
              </AdmissionLink>
              <a
                href="#academic-system"
                className="border border-hairline bg-canvas px-5 py-3 text-xs font-semibold text-ink hover:border-ink"
              >
                See Our Weekly System
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delayMs={100}>
            <div className="border border-hairline bg-canvas p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <Image
                  src="/images/classroom/teacher-senior-students.webp"
                  alt="Equbal Classes Mathematics teacher with senior students in Kharadi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <p className="border-t border-hairline px-2 py-2.5 text-xs text-muted">
                15 years of dedicated Mathematics mentorship across CBSE,
                ICSE/ISC, and Maharashtra State Board batches.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: MEANINGFUL COMPARISON SECTION */}
      <section aria-labelledby="classroom-comparison" className="border-b border-hairline bg-stone py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                <TextDecoder
                  text="Classroom Model Comparison"
                  glyphs="∑∫π√Δθλ∞∂≈"
                  inkColor="var(--accent-strong)"
                  accentColor="var(--accent-strong)"
                  scrambleColor="var(--ink-black)"
                />
              </p>
              <EditorialHeading
                as="h2"
                id="classroom-comparison"
                className="mt-3 text-3xl leading-tight font-bold tracking-tight text-ink sm:text-5xl"
                lines={[
                  { text: "What Makes a Classroom" },
                  {
                    text: "Focused on Mathematics Different?",
                    accent: true,
                  },
                ]}
              />
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                An objective look at how a specialist Mathematics classroom
                differs from coaching that covers several subjects.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 sm:mt-10">
            <ComparisonCard
              ariaLabelledBy="classroom-comparison"
              data={COMPARISON_ROWS}
              headings={{
                area: "Area",
                other: "Common General Approach",
                ours: "Equbal Classes (Maths Focus)",
                shortOther: "Common Approach",
                shortOurs: "Equbal Classes",
              }}
            />
          </div>
        </div>
      </section>

      {/* SECTION 5: ACADEMIC RESULTS — HIGH PRIORITY */}
      <MathDivider symbol="∫" />
      <section
        id="results"
        className="border-b border-hairline bg-stone py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  <TextDecoder
                    text="Follow the Evidence · 2022 to 2026"
                    glyphs="∑∫π√Δθλ∞∂≈"
                    inkColor="var(--ink-muted)"
                    accentColor="var(--accent-strong)"
                    scrambleColor="var(--accent-strong)"
                  />
                </p>
                <EditorialHeading
                  as="h2"
                  underlineLast
                  className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
                  lines={[
                    { text: "Results That" },
                    {
                      text: "Speak for Themselves.",
                      accent: true,
                    },
                  ]}
                />
              </div>
              <p className="max-w-md text-sm text-muted">
                Four consecutive years of proven Class 10 CBSE &amp; ICSE board
                scores, built on weekly tests, a limit of 20 students per batch, and Sunday
                doubt support.
              </p>
            </div>
          </Reveal>

          <ResultsShowcase mode="preview" />
        </div>
      </section>

      {/* SECTION 6: DEDICATED ACADEMIC SYSTEM & SCHEDULE */}
      <section
        id="academic-system"
        className="border-b border-hairline bg-canvas py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Weekly Academic System
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Every Chapter Understood. Every Week Accounted For.
              </h2>
            </div>
          </Reveal>

          <AcademicSystemSection />
        </div>
      </section>

      {/* SECTION 7: INNOVATIVE PROGRAMME DISCOVERY (CLASSES 7-12 & BOARDS) */}
      <section
        id="programmes"
        className="border-b border-hairline bg-stone py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  Academic Progression · Classes 7 to 12
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  Structured Progression From Middle School to Senior Boards.
                </h2>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <Link
                  href="/cbse-maths-tuition/"
                  className="rounded-full border border-hairline bg-canvas px-3 py-2 text-ink hover:border-accent/40 hover:text-accent"
                >
                  CBSE
                </Link>
                <Link
                  href="/icse-maths-tuition/"
                  className="rounded-full border border-hairline bg-canvas px-3 py-2 text-ink hover:border-accent/40 hover:text-accent"
                >
                  ICSE / ISC
                </Link>
                <Link
                  href="/maharashtra-board-maths-tuition/"
                  className="rounded-full border border-hairline bg-canvas px-3 py-2 text-ink hover:border-accent/40 hover:text-accent"
                >
                  Maharashtra Board
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PROGRAMME_STAGES.map((item) => (
              <article
                key={item.stage}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-6 shadow-xs"
              >
                <div>
                  <span className="font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                    {item.stage}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-2 border-t border-hairline pt-4">
                  {item.links.map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={lnk.href}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-lg bg-stone px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-accent-soft hover:text-accent"
                    >
                      <span>{lnk.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: VERIFIED GOOGLE REVIEWS MARQUEE */}
      <ReviewsMarquee />

      {/* SECTION 8B: CLASSROOM COMMUNITY */}
      <section className="border-b border-hairline bg-canvas py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="border border-hairline bg-canvas p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <Image
                  src="/images/classroom/equbal-classes-community.webp"
                  alt="Teacher and students at the Equbal Classes classroom in Kharadi"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Verified Local Presence · Since 2015
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              An Established Classroom Parents Can Visit and Verify Directly.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal sm:text-base">
              Read reviews, view classroom photos, and get directions on Google.
              You can also call us at{" "}
              <a
                href={getPhoneHref()}
                className="font-semibold text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink px-5 py-3 text-xs font-semibold tracking-wide text-canvas hover:bg-charcoal"
              >
                View on Google
              </a>
              <Link
                href="/about/"
                className="border border-hairline bg-stone px-5 py-3 text-xs font-semibold text-ink hover:border-ink"
              >
                About Equbal Classes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: KHARADI MAP AND NEIGHBOURHOOD ACCESS */}
      <section
        id="local-presence"
        className="border-b border-hairline bg-stone py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Kharadi &amp; East Pune Accessibility
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Your Neighbourhood Maths Classroom in Kharadi.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Equbal Classes operates from its Kharadi classroom (Opposite
                Forest County, Gate No. 1). Find the classroom on Google Maps
                and select your neighbourhood for local access details.
              </p>
            </div>
          </Reveal>

          <NeighbourhoodMap />
        </div>
      </section>

      <CtaBand />

      {/* SECTION 10: GEO DIRECT-ANSWER FAQS */}
      <section
        id="faq"
        className="border-b border-hairline bg-canvas py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Parent Questions &amp; Key Facts
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* SECTION 11: LEAD GENERATION */}
      <section id="enquire" className="bg-stone py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Admissions &amp; Batch Enquiry
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              Discuss Your Child&apos;s Learning Needs.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal">
              Share your child&apos;s current class and education board.{" "}
              <strong className="font-semibold text-ink">
                {SITE_CONFIG.responseSla}
              </strong>
            </p>

            <dl className="mt-8 space-y-4 border-t border-hairline pt-6 text-sm">
              <div>
                <dt className="font-semibold text-ink">Classroom Address</dt>
                <dd className="mt-0.5 text-muted">{SITE_CONFIG.addressLine}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Phone</dt>
                <dd className="mt-0.5 flex flex-wrap gap-4">
                  <a
                    href={getPhoneHref()}
                    className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Operating Hours</dt>
                <dd className="mt-0.5 text-muted">
                  {SITE_CONFIG.timings.weekdays}
                  <br />
                  {SITE_CONFIG.timings.sunday}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <LeadForm sourcePage="/" />
          </div>
        </div>
      </section>
    </>
  );
}
