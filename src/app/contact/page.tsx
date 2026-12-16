import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { NeighbourhoodMap } from "@/components/NeighbourhoodMap";
import { SITE_CONFIG, absoluteUrl, getPhoneHref } from "@/config/site";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Contact & Directions | Equbal Classes, Opposite Forest County, Gate No. 1, Kharadi",
  description:
    "Contact Equbal Classes in Kharadi, Pune (+91 91758 91704). Address: Opposite Forest County, Gate No. 1, Kharadi. Timings: Monday to Saturday 4 to 9 PM, Free Sunday Extra Classes 10 AM to 2 PM.",
  alternates: {
    canonical: absoluteUrl("/contact/"),
  },
  openGraph: {
    title: "Contact Equbal Classes | Maths Tuition in Kharadi, Pune",
    description:
      "Call +91 91758 91704 or visit Opposite Forest County, Gate No. 1, Kharadi, Pune.",
    url: absoluteUrl("/contact/"),
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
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
            <span className="font-medium text-ink">Contact &amp; Directions</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Equbal Classes · Kharadi, Pune
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                Contact &amp; Classroom Directions
              </h1>
              <p className="mt-4 text-base leading-relaxed text-charcoal">
                Reach out to enquire about available batches for Classes 7 to 12, board
                coverage, and fees. {SITE_CONFIG.responseSla}
              </p>

              <dl className="mt-8 space-y-5 border-t border-hairline pt-6 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Classroom Address
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    {SITE_CONFIG.addressLine}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Phone
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={getPhoneHref()}
                      className="font-semibold text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Operating Hours
                  </dt>
                  <dd className="mt-1 text-charcoal">
                    {SITE_CONFIG.timings.weekdays}
                    <br />
                    {SITE_CONFIG.timings.sunday}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-ink px-5 py-3 text-xs font-semibold text-canvas hover:bg-charcoal"
                >
                  Get Directions on Google Maps
                </a>
                <a
                  href={SITE_CONFIG.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-hairline bg-stone px-5 py-3 text-xs font-semibold text-ink hover:border-ink"
                >
                  View on Google
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadForm sourcePage="/contact/" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-semibold text-ink sm:text-3xl">
            Getting to the Kharadi Classroom From Nearby Neighbourhoods
          </h2>
          <NeighbourhoodMap />
        </div>
      </section>
    </>
  );
}
