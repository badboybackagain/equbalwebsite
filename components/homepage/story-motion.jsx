'use client';

import { useEffect, useRef } from 'react';

export function StoryMotion({ children }) {
  const root = useRef(null);

  useEffect(() => {
    const story = root.current;
    const steps = [...story.querySelectorAll('.study-step')];
    const frames = [...story.querySelectorAll('.study-frame')];
    const stage = story.querySelector('.study-sticky');
    const caption = stage.querySelector('.study-caption-name');
    const equation = stage.querySelector('.study-caption-equation');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const wide = matchMedia('(min-width: 880px) and (min-height: 640px)');
    const controller = new AbortController();
    const { signal } = controller;
    let frame = 0;
    let active = -1;
    let nearStory = true;

    function update() {
      frame = 0;
      const guide = innerHeight * .54;
      const positions = steps.map(step => step.getBoundingClientRect());
      let chapter = 0;
      for (let i = 1; i < positions.length; i++) if (positions[i].top <= guide) chapter = i;
      const { top, height } = positions[chapter];
      const progress = Math.max(0, Math.min(1, (guide - top) / height));
      const trace = Math.min(1, (chapter + 1 + progress * .86) / steps.length);
      stage.style.setProperty('--trace', trace.toFixed(3));
      stage.style.setProperty('--plate-shift', `${((.5 - progress) * 15).toFixed(1)}px`);

      if (chapter === active) return;
      active = chapter;
      stage.dataset.studyState = String(chapter);
      caption.textContent = steps[chapter].querySelector('.eyebrow').textContent;
      equation.textContent = steps[chapter].querySelector('.step-equation').textContent;
      steps.forEach((step, index) => step.classList.toggle('is-active', index === chapter));
      frames.forEach((item, index) => item.classList.toggle('is-current', index === chapter));
    }

    function requestUpdate() {
      if (nearStory && !frame && motion.matches && wide.matches) frame = requestAnimationFrame(update);
    }

    const inbound = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-active');
        inbound.unobserve(entry.target);
      }
    }, { threshold: .24 });

    function configure() {
      inbound.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      active = -1;
      story.classList.toggle('study-enhanced', motion.matches && wide.matches);
      story.classList.toggle('study-mobile-motion', motion.matches && !wide.matches);
      if (!motion.matches) return;
      if (wide.matches) requestUpdate();
      else steps.forEach((step) => inbound.observe(step));
    }

    const proximity = new IntersectionObserver(([entry]) => {
      nearStory = entry.isIntersecting;
      requestUpdate();
    }, { rootMargin: '100px' });
    const reveals = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        reveals.unobserve(entry.target);
      }
    }, { threshold: .24 });

    proximity.observe(story);
    document.querySelectorAll('.study-photo-reveal, [data-study-title]').forEach((element) => reveals.observe(element));
    window.addEventListener('scroll', requestUpdate, { signal, passive: true });
    window.addEventListener('resize', requestUpdate, { signal, passive: true });
    motion.addEventListener('change', configure, { signal });
    wide.addEventListener('change', configure, { signal });
    configure();
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      proximity.disconnect();
      reveals.disconnect();
      inbound.disconnect();
    };
  }, []);

  return <section ref={root} className="classroom-study page-pad" id="scroll-study" aria-labelledby="study-title">{children}</section>;
}
