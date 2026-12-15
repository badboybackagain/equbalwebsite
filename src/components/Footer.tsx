import { AdmissionLink } from "@/components/AdmissionDialog";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-stone pb-20 text-charcoal lg:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/equbal-logo.webp"
                alt="Equbal Classes emblem"
                width={38}
                height={38}
                className="h-9 w-9 rounded-full border border-hairline object-cover"
              />
              <div>
                <p className="text-lg font-semibold leading-none text-ink">
                  Equbal Classes
                </p>
                <p className="mt-1 text-xs text-muted">
                  Mathematics Specialist · Est. 2015
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              15 years of dedicated mathematics teaching for Classes 7 to 12
              across CBSE, ICSE / ISC, and Maharashtra State Board in Kharadi,
              Pune.
            </p>
            <div className="mt-4 space-y-1.5 text-sm">
              <p className="font-medium text-ink">{SITE_CONFIG.addressLine}</p>
              <p>
                <a
                  href={getPhoneHref()}
                  className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-muted">{SITE_CONFIG.timings.weekdays}</p>
              <p className="text-xs text-muted">{SITE_CONFIG.timings.sunday}</p>
              <p className="pt-2">
                <a
                  href={SITE_CONFIG.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
                >
                  View on Google
                </a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Boards &amp; Academy
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link
                  href="/cbse-maths-tuition/"
                  className="hover:text-ink hover:underline"
                >
                  CBSE Maths Tuition
                </Link>
              </li>
              <li>
                <Link
                  href="/icse-maths-tuition/"
                  className="hover:text-ink hover:underline"
                >
                  ICSE &amp; ISC Maths Tuition
                </Link>
              </li>
              <li>
                <Link
                  href="/maharashtra-board-maths-tuition/"
                  className="hover:text-ink hover:underline"
                >
                  Maharashtra State Board Maths
                </Link>
              </li>
              <li>
                <Link
                  href="/maths-tuition-kharadi/"
                  className="hover:text-ink hover:underline"
                >
                  Kharadi Classroom &amp; Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/results/"
                  className="hover:text-ink hover:underline"
                >
                  Board Results Archive
                </Link>
              </li>
              <li>
                <Link
                  href="/about/"
                  className="hover:text-ink hover:underline"
                >
                  About Equbal Classes
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="hover:text-ink hover:underline"
                >
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Classes (7th to 12th)
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
              {[7, 8, 9, 10, 11, 12].map((grade) => (
                <li key={grade}>
                  <Link
                    href={`/class-${grade}-maths-tuition/`}
                    className="hover:text-ink hover:underline"
                  >
                    Class {grade} Maths
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
              Admissions &amp; Enquiries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Maximum 20 students per batch. Fees and available batch options are
              shared upon enquiry. {SITE_CONFIG.responseSla}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <AdmissionLink
                className="inline-block bg-ink px-4 py-2.5 text-center text-sm font-medium text-canvas hover:bg-charcoal"
              >
                Enquire for Admission
              </AdmissionLink>
              <a
                href={SITE_CONFIG.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-hairline bg-canvas px-4 py-2 text-center text-xs font-medium text-ink hover:border-ink"
              >
                Get Directions (Google Maps)
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            Equbal Classes · Opposite Forest County, Gate No. 1, Kharadi, Pune ·{" "}
            {SITE_CONFIG.websiteName}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/results/" className="hover:text-ink">
              Results
            </Link>
            <Link href="/contact/" className="hover:text-ink">
              Contact
            </Link>
            <Link href="/submissions/" className="hover:text-ink">
              Staff Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
