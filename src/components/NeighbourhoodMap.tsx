"use client";

import { AdmissionLink } from "@/components/AdmissionDialog";
import { useId, useState } from "react";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";
import { KHARADI_LOCALITIES } from "@/data/localities";

const neighbourhoods = KHARADI_LOCALITIES.filter((loc) => loc.id !== "kharadi-centre");

export function NeighbourhoodMap() {
  const [selected, setSelected] = useState(neighbourhoods[0]);
  const selectorHeading = useId();

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <figure className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas">
        <iframe
          src={SITE_CONFIG.googleMapsEmbedUrl}
          title="Google Maps location of Equbal Classes in Kharadi"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="min-h-72 w-full flex-1 border-0 bg-stone sm:min-h-96"
        />
        <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-4 py-4 sm:px-5">
          <div>
            <p className="text-sm font-semibold text-ink">Kharadi classroom</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">
              {SITE_CONFIG.addressLine}
            </p>
          </div>
          <a
            href={SITE_CONFIG.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 text-xs font-semibold text-canvas transition-colors hover:bg-charcoal"
          >
            Get Directions <span aria-hidden="true" className="ml-2">↗</span>
          </a>
        </figcaption>
      </figure>

      <div className="flex min-w-0 flex-col rounded-2xl border border-hairline bg-canvas p-4 sm:p-5">
        <h3 id={selectorHeading} className="text-base font-semibold text-ink">
          Nearby neighbourhoods
        </h3>
        <div role="group" aria-labelledby={selectorHeading} className="mt-3 flex flex-wrap gap-1.5">
          {neighbourhoods.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => setSelected(loc)}
              aria-pressed={loc.id === selected.id}
              className={`min-h-9 cursor-pointer rounded-lg border px-2.5 text-xs transition-colors ${
                loc.id === selected.id
                  ? "border-ink bg-ink font-semibold text-canvas"
                  : "border-hairline bg-canvas text-charcoal hover:bg-stone hover:text-ink"
              }`}
            >
              {loc.name}
            </button>
          ))}
        </div>

        <div aria-live="polite" aria-atomic="true" className="mt-5 border-t border-hairline pt-5">
          <p className="font-mono text-[11px] tracking-wider text-accent uppercase">
            {selected.zone}
          </p>
          <h4 className="mt-1 text-xl leading-snug font-semibold text-ink">
            {selected.name}
          </h4>
          <p className="mt-2 text-sm font-medium text-charcoal">
            {selected.relationship}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {selected.accessNote}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <a
            href={getPhoneHref()}
            className="inline-flex min-h-11 items-center rounded-xl border border-hairline px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-stone"
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
          <AdmissionLink
            className="inline-flex min-h-11 items-center rounded-xl border border-hairline px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-stone"
          >
            Enquire for Admission
          </AdmissionLink>
        </div>
      </div>
    </div>
  );
}
