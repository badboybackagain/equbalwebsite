"use client";

import { AdmissionLink } from "@/components/AdmissionDialog";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function FloatingActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-canvas/95 px-3 py-2.5 backdrop-blur-sm lg:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-2">
        <AdmissionLink
          location="mobile_sticky_bar"
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-ink px-3 text-center text-xs font-semibold tracking-wide text-canvas"
        >
          Enquire for Admission
        </AdmissionLink>
        <a
          href={getPhoneHref()}
          onClick={() =>
            trackEvent("phone_click", { location: "mobile_sticky_bar" })
          }
          aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
          className="flex min-h-11 items-center rounded-xl border border-hairline bg-canvas px-3.5 text-center text-xs font-semibold text-ink"
        >
          Call
        </a>
      </div>
    </div>
  );
}
