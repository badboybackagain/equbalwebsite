"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { createContext, useContext, useId, useRef, useState, type ReactNode } from "react";
import { LeadForm } from "@/components/LeadForm";
import { SITE_CONFIG } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

type AdmissionOptions = {
  defaultClass?: string;
  defaultBoard?: string;
};

const AdmissionContext = createContext<((options: AdmissionOptions, trigger: HTMLAnchorElement) => boolean) | null>(null);

export function AdmissionDialogProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [enquiry, setEnquiry] = useState<(AdmissionOptions & { sourcePage: string }) | null>(null);

  function openEnquiry(options: AdmissionOptions, trigger: HTMLAnchorElement) {
    const panel = dialog.current;
    if (!panel || typeof panel.showModal !== "function") return false;
    if (panel.open) return true;

    opener.current = trigger;
    setEnquiry({ ...options, sourcePage: window.location.pathname });
    panel.showModal();
    closeButton.current?.focus();
    return true;
  }

  return (
    <AdmissionContext.Provider value={openEnquiry}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={() => opener.current?.focus({ preventScroll: true })}
        className="admission-dialog fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-hairline bg-canvas text-ink shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)]"
      >
        <div className="relative grid md:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="relative hidden min-h-full overflow-hidden bg-ink md:flex md:flex-col md:justify-end">
            {enquiry && (
              <Image
                src="/images/classroom/classroom-focused-study.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 272px, 240px"
                className="object-cover object-center"
              />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-transparent" />
            <div className="relative p-6 text-canvas">
              <p className="text-2xl leading-tight font-semibold">Equbal Classes</p>
              <p className="mt-2 text-sm text-canvas/85">Mathematics tuition in Kharadi for Classes 7 to 12</p>
            </div>
          </aside>

          <div className="min-w-0 px-4 py-5 sm:px-7 sm:py-6">
            <button
              ref={closeButton}
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close enquiry form"
              className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-hairline bg-canvas text-ink hover:bg-stone sm:top-4 sm:right-4"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <div className="mb-5 border-b border-hairline pr-10 pb-4">
              <h2 id={titleId} className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
                Enquire for Admission
              </h2>
              <p id={descriptionId} className="mt-2 text-sm leading-relaxed text-muted">
                {SITE_CONFIG.responseSla}
              </p>
            </div>
            {enquiry && (
              <LeadForm
                key={JSON.stringify(enquiry)}
                {...enquiry}
                compact
                variant="dialog"
              />
            )}
          </div>
        </div>
      </dialog>
    </AdmissionContext.Provider>
  );
}

export function AdmissionLink({
  children,
  className,
  href = "/#enquire",
  location,
  defaultClass,
  defaultBoard,
}: AdmissionOptions & {
  children: ReactNode;
  className: string;
  href?: string;
  location?: string;
}) {
  const openEnquiry = useContext(AdmissionContext);

  return (
    <a
      href={href}
      aria-haspopup="dialog"
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (openEnquiry?.({ defaultClass, defaultBoard }, event.currentTarget)) {
          event.preventDefault();
          if (location) trackEvent("demo_class_request", { location });
        }
      }}
    >
      {children}
    </a>
  );
}
