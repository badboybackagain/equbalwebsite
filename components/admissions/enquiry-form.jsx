'use client';

import { boardsForGrade } from '../../lib/enquiry-boards.js';
import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { useHydrated } from '../layout/use-hydrated.js';

const grades = [7, 8, 9, 10, 11, 12];
function boardLabel(name) {
  return name.startsWith('Maharashtra ') ? 'Maharashtra Board' : name;
}

const fieldLabels = { parentName: 'Parent or guardian name', phone: 'Mobile number', grade: 'Class', board: 'Board', message: 'Message', consent: 'Enquiry consent' };

function validate(values) {
  const errors = {};
  const mobile = values.phone.replace(/[\s()-]+/g, '');
  if (values.parentName.length < 2 || values.parentName.length > 80 || /[\p{Cc}\p{Cf}]/u.test(values.parentName)) errors.parentName = 'Enter a parent or guardian name of 2–80 characters.';
  if (!/^(?:(?:\+?91)|0)?[6-9]\d{9}$/.test(mobile)) errors.phone = 'Enter a valid Indian mobile number.';
  if (!grades.includes(values.grade)) errors.grade = 'Select a class.';
  if (!boardsForGrade(values.grade).includes(values.board)) errors.board = 'Select a board.';
  if (!values.consent) errors.consent = 'Confirm that we may use your details to respond to this enquiry.';
  return errors;
}

export function EnquiryForm({ initialGrade }) {
  const id = useId();
  const hydrated = useHydrated();
  const [board, setBoard] = useState('');
  const [grade, setGrade] = useState(grades.includes(Number(initialGrade)) ? String(initialGrade) : '');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const summary = useRef(null);
  const previousRequest = useRef(null);
  const pending = useRef(false);

  function changeGrade(value) {
    setGrade(value);
    setBoard(current => boardsForGrade(Number(value)).find(name => boardLabel(name) === boardLabel(current)) ?? '');
  }

  useEffect(() => {
    function updateGrade(event) {
      const asked = event.target.closest?.('[data-ask-grade]');
      if (asked && grades.includes(Number(asked.dataset.askGrade))) changeGrade(asked.dataset.askGrade);
    }
    document.addEventListener('click', updateGrade);
    return () => document.removeEventListener('click', updateGrade);
  }, []);

  function report(fields, status = '') {
    setErrors(fields);
    setMessage(status);
    requestAnimationFrame(() => summary.current?.focus());
  }

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = new FormData(event.currentTarget);
    const values = {
      parentName: form.get('parentName').trim(), phone: form.get('phone').trim(),
      grade: Number(form.get('grade')), board: form.get('board') ?? '', message: form.get('message').trim(),
      consent: form.get('consent') === 'on', website: form.get('website'),
    };
    const fields = validate(values);
    if (Object.keys(fields).length) return report(fields);
    const payload = JSON.stringify(values);
    if (previousRequest.current?.payload !== payload) previousRequest.current = { id: crypto.randomUUID(), payload };
    pending.current = true;
    setSending(true);
    setErrors({});
    setMessage('');
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': previousRequest.current.id }, body: payload,
      });
      const result = await response.json();
      if (response.ok && result.id) {
        setConfirmation(result.id);
        previousRequest.current = null;
        requestAnimationFrame(() => summary.current?.focus());
      } else {
        const detail = Object.fromEntries(Object.entries(result.fields ?? {})
          .filter(([key, value]) => Object.hasOwn(fieldLabels, key) && (typeof value === 'string' || Array.isArray(value)))
          .map(([key, value]) => [key, Array.isArray(value) ? value.join(' ') : value]));
        report(detail, result.error || 'We could not send the enquiry. Please try again or call.');
      }
    } catch {
      report({}, 'We could not confirm receipt. Please try again or call.');
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  const field = (name) => ({ id: `${id}-${name}`, name, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined });
  const errorFor = (name) => errors[name] && <span className="field-error" id={`${id}-${name}-error`}>{errors[name]}</span>;

  if (confirmation) return <div className="enquiry-wrap enquiry-complete">
    <div ref={summary} className="enquiry-feedback" role="status" tabIndex={-1}>
      <span className="enquiry-complete-icon" aria-hidden="true"><Check size={22} /></span>
      <h3>Enquiry received.</h3>
      <p>Thank you for your enquiry. Our team will get back to you within 24 hours to discuss the appropriate mathematics course.</p>
      <p className="enquiry-reference">{confirmation}</p>
    </div>
  </div>;

  return <div className="enquiry-wrap">
    <form className="enquiry-form" onSubmit={submit} noValidate>
      <div className="enquiry-form-body">
        {(message || Object.keys(errors).length > 0) && <div ref={summary} className="enquiry-feedback" role="alert" tabIndex={-1}>
          <p>{message || 'Please check the highlighted fields.'}</p>
          {Object.keys(errors).length > 0 && <ul>{Object.keys(errors).map(key => <li key={key}><a href={`#${id}-${key}`}>{fieldLabels[key]}</a></li>)}</ul>}
        </div>}
        <fieldset disabled={!hydrated || sending} className="enquiry-fields" aria-busy={sending}>
          <legend className="sr-only">Admissions enquiry</legend>
          <div className="enquiry-field enquiry-contact-field"><label htmlFor={`${id}-parentName`}>Parent or guardian name</label><input {...field('parentName')} autoComplete="name" required minLength={2} maxLength={80} />{errorFor('parentName')}</div>
          <div className="enquiry-field enquiry-contact-field"><label htmlFor={`${id}-phone`}>Mobile number</label><input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" required maxLength={28} />{errorFor('phone')}</div>
          <div className="enquiry-field">
            <label htmlFor={`${id}-grade`}>Class</label>
            <div className="enquiry-select"><select {...field('grade')} value={grade} onChange={event => changeGrade(event.target.value)} required><option value="">Select</option>{grades.map(value => <option key={value} value={value}>Class {value}</option>)}</select><ChevronDown size={17} aria-hidden="true" /></div>
            {errorFor('grade')}
          </div>
          <div className="enquiry-field">
            <label htmlFor={`${id}-board`}>Board</label>
            <div className="enquiry-select"><select {...field('board')} value={board} onChange={event => setBoard(event.target.value)} disabled={!grade} required><option value="">{grade ? 'Select' : 'Select class first'}</option>{boardsForGrade(Number(grade)).map(name => <option key={name} value={name}>{boardLabel(name)}</option>)}</select><ChevronDown size={17} aria-hidden="true" /></div>
            {errorFor('board')}
          </div>
          <div className="enquiry-field enquiry-wide"><label htmlFor={`${id}-message`}>Message <span>(optional)</span></label><textarea {...field('message')} maxLength={500} rows={3} />{errorFor('message')}</div>
          <div className="enquiry-field enquiry-wide">
            <label className="enquiry-consent"><input {...field('consent')} type="checkbox" required /> <span>I agree that Equbal Classes may use these details to respond to this enquiry.<small>Please do not include student names, school records or sensitive information.</small></span></label>
            {errorFor('consent')}
          </div>
          <div hidden aria-hidden="true"><label>Leave blank<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        </fieldset>
      </div>
      <div className="enquiry-form-actions">
        <button className="button enquiry-submit" type="submit" disabled={!hydrated || sending}>{sending ? 'Sending…' : 'Send enquiry'} <span aria-hidden="true"><ArrowUpRight size={18} /></span></button>
      </div>
    </form>
    <noscript><p>Call <a href="tel:+919175891704">+91 91758 91704</a> to make an enquiry.</p></noscript>
  </div>;
}
