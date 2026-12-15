import { AdmissionLink } from "@/components/AdmissionDialog";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { NeighbourhoodMap } from "@/components/NeighbourhoodMap";
import { SITE_CONFIG, absoluteUrl, getPhoneHref } from "@/config/site";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Maths Tuition in Kharadi, Pune | Equbal Classes (Opposite Forest County, Gate No. 1)",
  description:
    "Equbal Classes in Kharadi, Pune (Opposite Forest County, Gate No. 1) has offered specialist mathematics tuition since 2015 for Classes 7 to 12 across CBSE, ICSE, ISC, and Maharashtra State Board.",
  alternates: {
    canonical: absoluteUrl("/maths-tuition-kharadi/"),
  },
  openGraph: {
    title: "Maths Tuition in Kharadi, Pune | Equbal Classes",
    description:
      "Specialist mathematics tuition opposite Forest County, Gate No. 1, Kharadi, Pune. Up to 20 students per batch.",
    url: absoluteUrl("/maths-tuition-kharadi/"),
  },
};

export default function KharadiTuitionPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Maths Tuition in Kharadi", path: "/maths-tuition-kharadi/" },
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
            <span className="font-medium text-ink">
              Maths Tuition in Kharadi, Pune
            </span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Equbal Classes · Opposite Forest County, Gate No. 1, Kharadi
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              Your Neighbourhood Mathematics Classroom in Kharadi, Pune.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal sm:text-lg">
              Established in 2015 with 15 years of teaching experience, Equbal
              Classes teaches exclusively from its Kharadi classroom, serving
              students across CBSE, ICSE / ISC, and Maharashtra State Board in
              focused batches of up to 20 students.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <AdmissionLink
                href="#enquire"
                className="bg-ink px-6 py-3.5 text-sm font-semibold text-canvas hover:bg-charcoal"
              >
                Enquire for Admission
              </AdmissionLink>
              <a
                href={SITE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-hairline bg-stone px-6 py-3.5 text-sm font-semibold text-ink hover:border-ink"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-stone py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-semibold text-ink sm:text-3xl">
            Explore Accessibility From Nearby Pune Localities
          </h2>
          <NeighbourhoodMap />
        </div>
      </section>

      <section className="border-b border-hairline bg-canvas py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
            Programmes Taught at Our Kharadi Classroom
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="border border-hairline bg-stone/50 p-6">
              <h3 className="text-xl font-semibold text-ink">By Board</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/cbse-maths-tuition/"
                    className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                  >
                    CBSE Mathematics Tuition (Classes 7 to 12) →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/icse-maths-tuition/"
                    className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                  >
                    ICSE &amp; ISC Mathematics Tuition (Classes 7 to 12) →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/maharashtra-board-maths-tuition/"
                    className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                  >
                    Maharashtra State Board SSC &amp; HSC (Classes 7 to 12) →
                  </Link>
                </li>
              </ul>
            </div>

            <div className="border border-hairline bg-stone/50 p-6">
              <h3 className="text-xl font-semibold text-ink">By Class</h3>
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
                {[7, 8, 9, 10, 11, 12].map((grade) => (
                  <Link
                    key={grade}
                    href={`/class-${grade}-maths-tuition/`}
                    className="border border-hairline bg-canvas px-3 py-2 font-medium text-ink hover:border-ink"
                  >
                    Class {grade} Maths →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />

      <section id="enquire" className="bg-stone py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Kharadi Admissions
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-ink">
              Enquire for Admission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal">
              Address: {SITE_CONFIG.addressLine}
              <br />
              Phone:{" "}
              <a href={getPhoneHref()} className="font-semibold text-ink underline">
                {SITE_CONFIG.phoneDisplay}
              </a>
              <br />
              {SITE_CONFIG.timings.weekdays} · {SITE_CONFIG.timings.sunday}
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadForm sourcePage="/maths-tuition-kharadi/" />
          </div>
        </div>
      </section>
    </>
  );
}
