"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 60) {
      // Already in or above viewport: keep visible immediately without hiding
      return;
    }

    el.classList.add("reveal-pending", "reveal-ready");

    const show = () => {
      el.classList.remove("reveal-pending");
      el.classList.add("reveal-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry &&
          (entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight + 80)
        ) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "100px 0px 80px 0px" }
    );

    observer.observe(el);

    const onScroll = () => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 80) {
        show();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
