'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Mirrors the approved review prototype: CSS motion is enabled only after hydration.
export function MotionReady() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js-on', 'motion-ready');

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const nodes = [...document.querySelectorAll('[data-reveal], [data-image-reveal]')];
    if (!nodes.length || !motion.matches || typeof IntersectionObserver === 'undefined') {
      nodes.forEach(node => node.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
