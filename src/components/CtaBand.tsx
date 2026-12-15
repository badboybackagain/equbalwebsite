import { AdmissionLink } from "@/components/AdmissionDialog";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";

export function CtaBand({
  heading = "Find the Right Maths Batch for Your Child",
  subtext = "Speak directly with Equbal Classes in Kharadi about available batches, weekly testing, and board preparation. We respond within 24 hours.",
}: {
  heading?: string;
  subtext?: string;
}) {
  return (
    <section className="border-y border-hairline bg-stone px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto flex max-w-[68rem] flex-col items-start justify-between gap-6 rounded-3xl bg-ink px-5 py-8 text-canvas sm:p-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-canvas sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 text-sm text-canvas/80 sm:text-base">{subtext}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <AdmissionLink
            className="rounded-xl bg-accent-light px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft focus-visible:outline-canvas"
          >
            Enquire for Admission
          </AdmissionLink>
          <a
            href={getPhoneHref()}
            className="rounded-xl border border-canvas/35 px-5 py-3 text-sm font-medium text-canvas transition-colors hover:border-canvas focus-visible:outline-canvas"
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
