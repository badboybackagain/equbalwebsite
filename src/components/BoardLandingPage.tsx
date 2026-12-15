import { AdmissionLink } from "@/components/AdmissionDialog";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { SITE_CONFIG } from "@/config/site";
import type { BoardInfo } from "@/data/curriculum";
import { buildBreadcrumbSchema, buildCourseSchema } from "@/lib/schema";

export function BoardLandingPage({ board }: { board: BoardInfo }) {
  const defaultBoard = board.slug === "maharashtra-board" ? "Maharashtra State Board" : board.shortName;
  const grades = [7, 8, 9, 10, 11, 12];

  return (
    <>
      <JsonLd
        data={buildCourseSchema({
          name: `${board.name} Tuition in Kharadi, Pune | Equbal Classes`,
          description: board.metaDescription,
          path: board.path,
          educationalLevel: "Classes 7 to 12",
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: board.name, path: board.path },
        ])}
      />

      {/* Hero */}
      <section className="border-b border-hairline bg-canvas bg-math-grid py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-muted"
          >
            <Link href="/" className="hover:text-ink hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink">{board.name}</span>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {board.shortName} · Equbal Classes, Kharadi
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                {board.heroHeadline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
                {board.heroSubheadline}
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <AdmissionLink
                  href="#enquire"
                  defaultBoard={defaultBoard}
                  className="bg-ink px-6 py-3.5 text-sm font-semibold text-canvas hover:bg-charcoal"
                >
                  Enquire for Admission
                </AdmissionLink>
                <Link
                  href="/results/"
                  className="border border-hairline bg-stone px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink"
                >
                  Explore Board Results
                </Link>
              </div>
            </div>

            <div className="border border-hairline bg-stone p-5 text-xs lg:col-span-4">
              <p className="font-mono uppercase tracking-wider text-muted">
                {board.shortName} Batch Standards
              </p>
              <dl className="mt-3 divide-y divide-hairline">
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Classes</dt>
                  <dd className="font-semibold text-ink">7th to 12th</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Batch Limit</dt>
                  <dd className="font-semibold text-ink">
                    Max {SITE_CONFIG.maxBatchSize} Students
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Weekly Check</dt>
                  <dd className="font-semibold text-ink">Weekly &amp; Chapter Tests</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Weekend Support</dt>
                  <dd className="font-semibold text-ink">Sunday 10 AM to 2 PM</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This Course Designed For? */}
      <section className="border-b border-hairline bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Who Should Enrol
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Who Is {board.shortName} Maths Coaching Designed For?
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {board.whoIsThisFor.map((item, idx) => (
              <article
                key={item.profile}
                className="border border-hairline bg-stone/50 p-6"
              >
                <span className="font-mono text-xs text-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">
                  {item.profile}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + Brief Curriculum Snapshot */}
      <section className="border-b border-hairline bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Benefits for Students &amp; Parents
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
              Why {board.shortName} Parents Choose Equbal Classes
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {board.benefits.map((b) => (
                <div
                  key={b.title}
                  className="border border-hairline bg-canvas p-5"
                >
                  <h3 className="text-base font-semibold text-ink">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                    {b.outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Brief Stage Overview
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink">
              {board.shortName} Progression (7th to 12th)
            </h3>
            <div className="mt-4 divide-y divide-hairline border border-hairline bg-canvas">
              {board.curriculumSnapshot.map((item) => (
                <div key={item.area} className="p-4">
                  <p className="text-sm font-semibold text-ink">{item.area}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Choose Your Child&apos;s Class
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {grades.map((grade) => (
                  <Link
                    key={grade}
                    href={`/class-${grade}-maths-tuition/`}
                    className="border border-hairline bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:border-ink"
                  >
                    Class {grade} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Roadmap */}
      <section className="border-b border-hairline bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
            How Students Progress Through the Year
          </h2>
          <div className="mt-8 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
            {board.roadmap.map((step) => (
              <div key={step.phase} className="bg-canvas p-6">
                <h3 className="text-base font-semibold text-ink">
                  {step.phase}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading={`Looking for focused ${board.shortName} Maths classes in Kharadi?`}
        subtext="Up to 20 students per batch, with weekly tests, chapter assessments, and extra Sunday support. We respond within 24 hours."
      />

      <section className="border-b border-hairline bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
            {board.shortName} Tuition Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={board.faqs} />
          </div>
        </div>
      </section>

      <section id="enquire" className="bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Admission Enquiry
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              Find the Right {board.shortName} Maths Batch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Share your child&apos;s current class and topics where they need
              clarity.{" "}
              <strong className="font-semibold text-ink">
                {SITE_CONFIG.responseSla}
              </strong>
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadForm
              defaultBoard={defaultBoard}
              sourcePage={board.path}
            />
          </div>
        </div>
      </section>
    </>
  );
}
