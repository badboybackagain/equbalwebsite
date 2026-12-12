'use client';

import { useEffect, useRef } from 'react';

export function Carousel({ chapters, children }) {
  const carousel = useRef(null);

  useEffect(() => {
    const region = carousel.current;
    const viewport = region.querySelector('.banner-window');
    const slides = [...viewport.children];
    const buttons = [...region.querySelectorAll('[data-banner-go]')];
    const controls = region.querySelector('.banner-controls');
    const toggle = region.querySelector('[data-banner-toggle]');
    const status = region.querySelector('[data-banner-status]');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const last = slides.length - 1;
    const controller = new AbortController();
    const { signal } = controller;
    let active = -1;
    let target;
    let paused = false;
    let touching = false;
    let inView = false;
    let advanceTimer;
    let settleTimer;

    function wrapCopy(slide) {
      const copy = slide.cloneNode(true);
      copy.removeAttribute('id');
      copy.setAttribute('aria-hidden', 'true');
      const image = copy.querySelector('img');
      if (image) {
        image.fetchPriority = 'low';
        image.loading = 'lazy';
      }
      return copy;
    }

    const leading = wrapCopy(slides[last]);
    const trailing = wrapCopy(slides[0]);
    viewport.append(trailing);
    const frames = [leading, ...slides, trailing];
    const leftOf = (slide) => slide.offsetLeft - viewport.firstElementChild.offsetLeft;

    function offsetTo(slide) {
      viewport.classList.add('is-positioning');
      viewport.scrollLeft = leftOf(slide);
      viewport.classList.remove('is-positioning');
    }

    function select(index, announce = false) {
      if (index === active) return;
      const opening = active === -1;
      active = index;
      const slide = slides[active];
      for (const frame of frames) {
        frame.classList.toggle('is-first-view', opening && frame === slide);
        frame.classList.toggle('is-entering', !reduce.matches && frame.dataset.slide === slide.dataset.slide);
        frame.setAttribute('aria-hidden', String(frame !== slide));
      }
      for (const [i, button] of buttons.entries()) {
        if (i === active) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      }
      if (announce) status.textContent = `Slide ${index + 1} of ${slides.length}. ${slide.querySelector('h2').textContent.trim()}`;
    }

    function schedule() {
      clearTimeout(advanceTimer);
      const keyboardFocus = region.contains(document.activeElement) && document.activeElement.matches(':focus-visible');
      if (!paused && !touching && !keyboardFocus && inView && !document.hidden && !reduce.matches && !target) {
        advanceTimer = setTimeout(() => move(active + 1), 7200);
      }
    }

    function syncRotation() {
      toggle.hidden = reduce.matches;
      toggle.dataset.paused = String(paused);
      toggle.setAttribute('aria-label', paused ? 'Play photo rotation' : 'Pause photo rotation');
      schedule();
    }

    function move(index, manual = false) {
      clearTimeout(advanceTimer);
      clearTimeout(settleTimer);
      if (index < 0 && !leading.isConnected) {
        viewport.prepend(leading);
        offsetTo(slides[active]);
      }
      if (target === leading || target === trailing) offsetTo(slides[active]);
      const next = index < 0 ? last : index > last ? 0 : index;
      target = index < 0 ? leading : index > last ? trailing : slides[next];
      select(next, manual);
      if (reduce.matches) {
        offsetTo(slides[next]);
        target = null;
        return;
      }
      viewport.scrollTo({ left: leftOf(target), behavior: 'smooth' });
      settleTimer = setTimeout(settle, 150);
    }

    function settle() {
      const closest = frames.filter(frame => frame.isConnected).reduce((nearest, frame) =>
        Math.abs(leftOf(frame) - viewport.scrollLeft) < Math.abs(leftOf(nearest) - viewport.scrollLeft) ? frame : nearest);
      const index = slides.findIndex(slide => slide.dataset.slide === closest.dataset.slide);
      select(index, !target);
      target = null;
      if (closest !== slides[index]) offsetTo(slides[index]);
      schedule();
    }

    function releasePointer() {
      if (!touching) return;
      touching = false;
      schedule();
    }

    viewport.addEventListener('scroll', () => {
      clearTimeout(advanceTimer);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 150);
    }, { signal, passive: true });
    viewport.addEventListener('pointerdown', () => { touching = true; schedule(); }, { signal });
    window.addEventListener('pointerup', releasePointer, { signal });
    window.addEventListener('pointercancel', releasePointer, { signal });
    viewport.addEventListener('keydown', (event) => {
      const index = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
      if (index === undefined) return;
      event.preventDefault();
      move(index, true);
    }, { signal });
    region.addEventListener('focusin', schedule, { signal });
    region.addEventListener('focusout', () => queueMicrotask(schedule), { signal });
    toggle.addEventListener('click', () => { paused = !paused; syncRotation(); }, { signal });
    region.querySelector('[data-banner-previous]').addEventListener('click', () => move(active - 1, true), { signal });
    region.querySelector('[data-banner-next]').addEventListener('click', () => move(active + 1, true), { signal });
    for (const [index, button] of buttons.entries()) button.addEventListener('click', () => move(index, true), { signal });
    document.addEventListener('visibilitychange', schedule, { signal });
    reduce.addEventListener('change', syncRotation, { signal });

    region.closest('.photo-hero').dataset.ready = '';
    offsetTo(slides[0]);
    select(0);
    controls.hidden = false;
    syncRotation();
    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .35;
      schedule();
    }, { threshold: .35 });
    visibility.observe(viewport);
    return () => {
      controller.abort();
      visibility.disconnect();
      clearTimeout(advanceTimer);
      clearTimeout(settleTimer);
      leading.remove();
      trailing.remove();
    };
  }, []);

  return <div ref={carousel}>
    <div id="banner-window" className="banner-window" tabIndex={0} role="region" aria-label="Classroom stories">{children}</div>
    <div className="banner-footer">
      <div className="banner-controls" hidden>
        <button className="banner-toggle" type="button" data-banner-toggle aria-label="Pause photo rotation" aria-controls="banner-window">
          <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path className="banner-pause-icon" d="M9 5v14m6-14v14"/><path className="banner-play-icon" d="m9 5 10 7-10 7Z"/></svg>
        </button>
        <div className="banner-chapters" role="group" aria-label="Choose a story">
          {chapters.map(({ key, label }, index) => <button key={key} className="banner-dot" type="button" data-banner-go={index} aria-label={label} aria-controls="banner-window" />)}
        </div>
        <div className="banner-arrows" role="group" aria-label="Browse stories">
          <button type="button" data-banner-previous aria-label="Previous photo" aria-controls="banner-window"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg></button>
          <button type="button" data-banner-next aria-label="Next photo" aria-controls="banner-window"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
        </div>
      </div>
      <noscript><nav className="banner-fallback" aria-label="Choose a story">{chapters.map(({ key, label }) => <a key={key} className="banner-dot" href={`#banner-${key}`} aria-label={label} />)}</nav></noscript>
    </div>
    <p className="sr-only" data-banner-status aria-live="polite" aria-atomic="true" />
  </div>;
}
