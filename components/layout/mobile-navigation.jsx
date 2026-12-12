'use client';

import { Menu, X } from 'lucide-react';

export function MobileNavigation({ children }) {
  return <details className="mobile-navigation"
    onClick={event => { if (event.target.closest('nav a')) event.currentTarget.open = false; }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}
    onKeyDown={event => {
      if (event.key !== 'Escape' || !event.currentTarget.open) return;
      event.preventDefault();
      event.currentTarget.open = false;
      event.currentTarget.querySelector('summary').focus();
    }}>
    <summary className="mobile-nav-toggle">
      <span className="mobile-nav-label">Menu</span>
      <Menu className="mobile-nav-open-icon" size={20} aria-hidden="true" />
      <X className="mobile-nav-close-icon" size={20} aria-hidden="true" />
    </summary>
    <nav className="mobile-primary-nav" aria-label="Primary">{children}</nav>
  </details>;
}
