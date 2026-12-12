'use client';

import { useEffect, useState } from 'react';

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const article = document.querySelector('[data-journal-article]');
      if (!article) return;
      const top = article.getBoundingClientRect().top + window.scrollY;
      const range = Math.max(1, article.scrollHeight - window.innerHeight);
      const next = Math.max(0, Math.min(100, Math.round(((window.scrollY - top) / range) * 100)));
      setProgress((current) => current === next ? current : next);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <div className="journal-reading-progress" role="progressbar" aria-label="Article reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} style={{ '--reading-progress': `${progress}%` }} />;
}
