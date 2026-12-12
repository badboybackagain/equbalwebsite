'use client';

import { useEffect, useRef } from 'react';

export function ReviewRibbon({ children, animated }) {
  const ribbon = useRef(null);
  const viewport = useRef(null);
  useEffect(() => {
    if (!animated || typeof IntersectionObserver === 'undefined') return;

    const element = ribbon.current;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute('data-in-view', entry.isIntersecting);
    }, { threshold: .15 });

    element.setAttribute('data-ready', '');
    observer.observe(viewport.current);
    return () => {
      observer.disconnect();
      element.removeAttribute('data-ready');
      element.removeAttribute('data-in-view');
    };
  }, [animated]);

  return <div className="review-ribbon" ref={ribbon}>
    <div className="review-window" ref={viewport}>
      <div className="review-track">
        <div className="review-grid">{children}</div>
        {animated && <div className="review-grid review-grid-copy" aria-hidden="true">{children}</div>}
      </div>
    </div>
  </div>;
}
