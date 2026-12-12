'use client';

import { useEffect, useRef } from 'react';

export function TabGroup({ children }) {
  const container = useRef(null);

  useEffect(() => {
    const root = container.current;
    const navigation = root.querySelector('[data-tab-list]');
    const tabs = [...navigation.querySelectorAll('[data-tab-for]')];
    const panels = tabs.map(tab => document.getElementById(tab.dataset.tabFor));
    const markers = [...root.querySelectorAll('[data-tab-marker]')];
    const controller = new AbortController();
    const { signal } = controller;

    function activate(active, focus = false) {
      root.style.setProperty('--active-tab', active);
      for (const [index, tab] of tabs.entries()) {
        const selected = index === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[index].hidden = !selected;
        panels[index].classList.toggle('is-changing', selected && focus);
        markers[index]?.classList.toggle('current', selected);
      }
      if (focus) tabs[active].focus({ preventScroll: true });
    }

    function syncHash() {
      const index = tabs.findIndex(tab => tab.hash === location.hash || `#${tab.parentElement.id}` === location.hash);
      if (index >= 0) activate(index);
      return index;
    }

    navigation.setAttribute('role', 'tablist');
    for (const [index, tab] of tabs.entries()) {
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panels[index].id);
      if (tab.parentElement.tagName === 'LI') tab.parentElement.setAttribute('role', 'presentation');
      panels[index].setAttribute('role', 'tabpanel');
      panels[index].setAttribute('aria-labelledby', tab.id);
      panels[index].tabIndex = 0;
      tab.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        activate(index, true);
        history.replaceState(history.state, '', tab.hash);
      }, { signal });
      tab.addEventListener('keydown', (event) => {
        const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1, ' ': index }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        activate(next, true);
        history.replaceState(history.state, '', tabs[next].hash);
      }, { signal });
    }
    if (syncHash() < 0) activate(0);
    window.addEventListener('hashchange', syncHash, { signal });
    return () => controller.abort();
  }, []);

  return <div ref={container}>{children}</div>;
}
