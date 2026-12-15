import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPersonSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Equbal Classes | 15 Years of Teaching Mathematics in Kharadi, Pune",
  description:
    "Established in 2015, Equbal Classes brings 15 years of dedicated Mathematics teaching in Kharadi, Pune for Classes 7 to 12 across CBSE, ICSE/ISC, and Maharashtra Board.",
  alternates: {
    canonical: absoluteUrl("/about/"),
  },
  openGraph: {
    title: "About Equbal Classes | Mathematics Specialist in Kharadi, Pune",
    description:
      "Equbal Classes opened in 2015. It offers weekly tests and extra Sunday classes, with up to 20 students per batch.",
    url: absoluteUrl("/about/"),
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildPersonSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />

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
            <span className="font-medium text-ink">About Equbal Classes</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Established 2015 · Kharadi, Pune
              </p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
                15 Years of Teaching Mathematics With Patience, Rigour, and
                Accountability.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-charcoal sm:text-lg">
                Equbal Classes was established in 2015 in Kharadi with one clear
                commitment: focus deeply on Mathematics for Classes 7 to 12,
                keep batches limited to 20 students, and track understanding
                every single week rather than waiting for school finals.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-sm border border-hairline bg-stone p-2.5">
                <div className="relative aspect-[3/4] overflow-hidden bg-canvas">
                  <Image
                    src="/images/classroom/equbal-sir-mentor.webp"
                    alt="Equbal Sir, Founder and Mathematics Educator at Equbal Classes, Kharadi, Pune"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 34vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="border-t border-hairline bg-canvas px-3 py-2 text-xs text-muted">
                  Equbal Sir · 15 Years of Teaching Experience · Est. 2015
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="border border-hairline bg-canvas p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              01 · Specialist Identity
            </p>
            <h2 className="mt-2 text-xl font-semibold text-ink">
              Mathematics Only
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              We do not dilute classroom time across unrelated subjects. Every
              class, test paper, and Sunday doubt session centres on
              mathematical clarity.
            </p>
          </div>
          <div className="border border-hairline bg-canvas p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              02 · Batch Discipline
            </p>
            <h2 className="mt-2 text-xl font-semibold text-ink">
              Max 20 Students Per Batch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              Small batches ensure students speak up when confused and receive
              direct attention on how they write proofs, steps, and working.
            </p>
          </div>
          <div className="border border-hairline bg-canvas p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              03 · Continuous Testing
            </p>
            <h2 className="mt-2 text-xl font-semibold text-ink">
              Weekly Tests &amp; Sunday Support
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal">
              Chapter tests, weekly tests, and Sunday extra classes (10:00
              AM to 2:00 PM) give students time to ask questions before exams.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-canvas py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="border border-hairline bg-canvas p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <Image
                  src="/images/classroom/teacher-senior-students.webp"
                  alt="Equbal Classes teacher mentoring senior Mathematics students"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
              Visit Our Classroom
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
              Location: {SITE_CONFIG.addressLine}
              <br />
              Hours: {SITE_CONFIG.timings.weekdays} ·{" "}
              {SITE_CONFIG.timings.sunday}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-ink px-5 py-3 text-xs font-semibold text-canvas hover:bg-charcoal"
              >
                View on Google
              </a>
              <Link
                href="/results/"
                className="border border-hairline bg-stone px-5 py-3 text-xs font-semibold text-ink hover:border-ink"
              >
                Explore 2022 to 2026 Board Results
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />

      <section id="enquire" className="bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Admission Enquiry
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              Enquire for Admission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              {SITE_CONFIG.responseSla}
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadForm sourcePage="/about/" />
          </div>
        </div>
      </section>
    </>
  );
}
