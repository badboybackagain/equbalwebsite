"use client";

import { AdmissionLink } from "@/components/AdmissionDialog";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG, getPhoneHref } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Results", href: "/results/" },
  { label: "Programmes", href: "/#programmes" },
  { label: "Academic System", href: "/#academic-system" },
  { label: "About", href: "/about/" },
  { label: "Kharadi Map", href: "/#local-presence" },
  { label: "Contact", href: "/contact/" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-ink"
          aria-label="Equbal Classes Home"
        >
          <Image
            src="/images/equbal-logo.webp"
            alt="Equbal Classes emblem"
            width={40}
            height={40}
            priority
            className="h-10 w-10 shrink-0 rounded-full border border-hairline object-cover"
          />
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-tight text-ink sm:text-lg">
              Equbal Classes
            </span>
            <span className="mt-1 text-[11px] font-medium tracking-[0.08em] text-muted sm:whitespace-nowrap">
              Mathematics · Kharadi · Est. 2015
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-2 py-2 text-sm font-medium whitespace-nowrap text-charcoal transition-colors hover:bg-accent-soft hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={getPhoneHref()}
            onClick={() => trackEvent("phone_click", { location: "header" })}
            className="hidden text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink xl:inline"
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
          <AdmissionLink
            location="header_cta"
            className="rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-accent"
          >
            Enquire for Admission
          </AdmissionLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-hairline bg-stone px-3.5 text-xs font-semibold tracking-wide text-ink lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-hairline bg-canvas px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-accent-soft hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={getPhoneHref()}
                onClick={() =>
                  trackEvent("phone_click", { location: "mobile_menu" })
                }
                className="rounded-xl border border-hairline bg-stone px-4 py-2.5 text-center text-sm font-medium text-ink"
              >
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <AdmissionLink
                location="mobile_menu"
                className="rounded-xl bg-ink px-4 py-3 text-center text-sm font-semibold text-canvas"
              >
                Enquire for Admission
              </AdmissionLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
