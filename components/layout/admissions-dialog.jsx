'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { EnquiryForm } from '@/components/admissions/enquiry-form.jsx';

export function AdmissionsDialog() {
  const dialog = useRef(null);
  const [grade, setGrade] = useState('');

  useEffect(() => {
    const element = dialog.current;
    function open(event) {
      const trigger = event.target.closest?.('[data-open-admissions]');
      if (!trigger) return;
      event.preventDefault();
      const requestedGrade = Number(trigger.dataset.askGrade);
      setGrade(requestedGrade >= 7 && requestedGrade <= 12 ? String(requestedGrade) : '');
      if (!element.open) element.showModal();
    }
    document.addEventListener('click', open, true);
    return () => document.removeEventListener('click', open, true);
  }, []);

  function close() {
    dialog.current?.close();
    setGrade('');
  }

  return <dialog ref={dialog} className="admissions-dialog" aria-labelledby="admissions-dialog-title">
    <header className="admissions-dialog-head">
      <div className="admissions-dialog-brand">
        <span className="admissions-dialog-crest">
          {/* eslint-disable-next-line @next/next/no-img-element -- Small authentic crest is served locally. */}
          <img src="/images/brand/equbal-classes-crest-76.webp" srcSet="/images/brand/equbal-classes-crest-76.webp 76w, /images/brand/equbal-classes-crest-152.webp 152w" sizes="(max-width: 520px) 32px, 44px" width="44" height="44" alt="" />
        </span>
        <div>
          <p className="eyebrow">Admissions · Equbal Classes</p>
          <h2 id="admissions-dialog-title">Start a conversation.</h2>
          <p className="admissions-dialog-intro">Ask about courses or fees. We’ll reply within 24 hours.</p>
        </div>
      </div>
      <button className="admissions-dialog-close" type="button" onClick={close} aria-label="Close admissions form"><X size={20} aria-hidden="true" /></button>
    </header>
    <EnquiryForm key={grade || 'all-classes'} initialGrade={grade} />
  </dialog>;
}
