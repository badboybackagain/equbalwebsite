import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { ResultsShowcase } from "@/components/ResultsShowcase";
import { absoluteUrl } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Board Exam Results (2022 to 2026) | Equbal Classes Kharadi, Pune",
  description:
    "Explore four years of Class 10 CBSE & ICSE board exam results at Equbal Classes, Kharadi: 98.5% (2024 to 2025), 98.4% (2025 to 2026), and 100% Maths marks in 2023 to 2024.",
  alternates: {
    canonical: absoluteUrl("/results/"),
  },
  openGraph: {
    title: "Class 10 Board Exam Results (2022 to 2026) | Equbal Classes",
    description:
      "Verified Class 10 board achievers from Equbal Classes, Kharadi across 2022 to 2023, 2023 to 2024, 2024 to 2025, and 2025 to 2026.",
    url: absoluteUrl("/results/"),
  },
};

export default function ResultsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Results", path: "/results/" },
        ])}
      />

      <section className="border-b border-hairline bg-canvas bg-math-grid py-7 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-muted"
          >
            <Link href="/" className="hover:text-ink hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-ink">Results</span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Class 10 Board Results · 2022 to 2026
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              64 Students Scored 90% or Higher Across Four Years
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal sm:text-lg">
              See the published Class 10 CBSE and ICSE results for four academic
              years. The highest overall score was 98.5%, and one student scored
              100% in mathematics. Batches have up to 20 students, and students
              take a test every week.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-stone pt-5 pb-14 sm:pt-8 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ResultsShowcase mode="full" />
        </div>
      </section>

      <CtaBand
        heading="Behind every result is steady weekly practice."
        subtext="Enquire to learn about upcoming CBSE, ICSE/ISC, and Maharashtra Board batches in Kharadi."
      />

      <section id="enquire" className="bg-canvas py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Admission Enquiry
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              Enquire for Admission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Share your child&apos;s current class and board. We will get back
              to you within 24 hours.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadForm sourcePage="/results/" />
          </div>
        </div>
      </section>
    </>
  );
}
