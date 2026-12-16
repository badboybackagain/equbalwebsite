import { AdmissionLink } from "@/components/AdmissionDialog";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { SITE_CONFIG } from "@/config/site";
import type { ClassInfo } from "@/data/curriculum";
import { buildBreadcrumbSchema, buildCourseSchema } from "@/lib/schema";

export function ClassLandingPage({ info }: { info: ClassInfo }) {
  const allGrades = [7, 8, 9, 10, 11, 12];

  return (
    <>
      <JsonLd
        data={buildCourseSchema({
          name: `Class ${info.grade} Mathematics Tuition in Kharadi, Pune | Equbal Classes`,
          description: info.metaDescription,
          path: info.path,
          educationalLevel: `Class ${info.grade}`,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: `Class ${info.grade} Maths`, path: info.path },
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
            <span className="font-medium text-ink">
              Class {info.grade} Maths Tuition
            </span>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {info.stageLabel} · Equbal Classes, Kharadi
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                {info.heroHeadline}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg">
                {info.heroSubheadline}
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <AdmissionLink
                  href="#enquire"
                  defaultClass={`Class ${info.grade}`}
                  className="bg-ink px-6 py-3.5 text-sm font-semibold text-canvas hover:bg-charcoal"
                >
                  Enquire for Class {info.grade} Admission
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
                Batch Highlights
              </p>
              <dl className="mt-3 divide-y divide-hairline">
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Batch Limit</dt>
                  <dd className="font-semibold text-ink">
                    Max {SITE_CONFIG.maxBatchSize} Students
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Testing</dt>
                  <dd className="font-semibold text-ink">Weekly &amp; Chapter</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Extra Support</dt>
                  <dd className="font-semibold text-ink">Free Sunday 10 AM to 2 PM</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-muted">Experience</dt>
                  <dd className="font-semibold text-ink">15 Years (Est. 2015)</dd>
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
              Student &amp; Parent Fit
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Who Is Class {info.grade} Maths Tuition Designed For?
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {info.whoIsThisFor.map((item, idx) => (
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
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits + Light Curriculum & Boards Snapshot */}
      <section className="border-b border-hairline bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Why Parents Choose Equbal Classes
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
              How Your Child Is Supported
            </h2>
            <div className="mt-6 space-y-4">
              {info.benefits.map((b) => (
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

          <div className="space-y-8 lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Curriculum Snapshot
              </p>
              <h3 className="mt-2 text-xl font-semibold text-ink">
                What Class {info.grade} Covers at a Glance
              </h3>
              <div className="mt-4 divide-y divide-hairline border border-hairline bg-canvas">
                {info.curriculumSnapshot.map((area) => (
                  <div key={area.area} className="p-4">
                    <p className="text-sm font-semibold text-ink">
                      {area.area}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {area.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Boards Supported
              </p>
              <div className="mt-3 space-y-2.5">
                {info.boardNote.map((item) => (
                  <Link
                    key={item.board}
                    href={item.path}
                    className="block border border-hairline bg-canvas p-3.5 transition-colors hover:border-ink"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-ink">
                        {item.board}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        Board approach →
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{item.fitSummary}</p>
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
            How Your Child Progresses Through the Year {info.grade}
          </h2>
          <div className="mt-8 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
            {info.roadmap.map((step) => (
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

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Explore Other Classes
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {allGrades
                .filter((g) => g !== info.grade)
                .map((g) => (
                  <Link
                    key={g}
                    href={`/class-${g}-maths-tuition/`}
                    className="border border-hairline bg-stone/50 px-4 py-2 text-xs font-semibold text-ink hover:border-ink"
                  >
                    Class {g} Maths →
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading={`Enquire for Class ${info.grade} Maths Admission in Kharadi.`}
        subtext="Up to 20 students per batch, with weekly tests and Free Sunday extra classes. We respond within 24 hours."
      />

      {/* FAQs */}
      <section className="border-b border-hairline bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
            Class {info.grade} Parent FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={info.faqs} />
          </div>
        </div>
      </section>

      {/* Admission Form */}
      <section id="enquire" className="bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Class {info.grade} Admission
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              Find the Right Class {info.grade} Maths Batch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Share your child&apos;s board and the topics they need help with.{" "}
              <strong className="font-semibold text-ink">
                {SITE_CONFIG.responseSla}
              </strong>
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadForm
              defaultClass={`Class ${info.grade}`}
              sourcePage={info.path}
            />
          </div>
        </div>
      </section>
    </>
  );
}
