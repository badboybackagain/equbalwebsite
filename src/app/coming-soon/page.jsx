import { Suspense } from 'react';
import Image from 'next/image';
import { previewDestination } from '@/lib/server/auth/preview.js';
import './preview.css';

export const metadata = {
  title: 'Coming soon',
  description: 'The Equbal Classes website is coming soon.',
  robots: { index: false, follow: false, noarchive: true },
};

const errors = {
  password: 'That password didn’t match. Try again.',
  wait: 'Too many attempts. Please wait a few minutes and try again.',
  unavailable: 'Preview access is temporarily unavailable. Please try again.',
};

export default function ComingSoon({ searchParams }) {
  return <div className="site-preview"><Suspense><PreviewForm searchParams={searchParams} /></Suspense></div>;
}

async function PreviewForm({ searchParams }) {
  const { error, next } = await searchParams;
  const message = typeof error === 'string' && Object.hasOwn(errors, error) ? errors[error] : null;
  return (
    <section className="site-preview-card" aria-labelledby="preview-heading">
      <div className="site-preview-brand">
        <Image src="/images/equbal-logo.webp" alt="" width={48} height={48} unoptimized />
        <span>Equbal Classes<small>Kharadi, Pune</small></span>
      </div>
      <div>
        <h1 id="preview-heading">Coming soon.</h1>
        <p>Our website is opening soon. Enter the password to view the preview.</p>
      </div>
      <form method="post" action="/api/preview/unlock/">
        <input type="hidden" name="next" value={previewDestination(next)} />
        <label htmlFor="preview-password">Preview password</label>
        <input id="preview-password" type="password" name="password" autoComplete="current-password"
            maxLength={128} required aria-invalid={error === 'password' || undefined} aria-describedby={message ? 'preview-error' : undefined} />
          {message && <p id="preview-error" role="alert">{message}</p>}
        <button type="submit">Enter website <span aria-hidden="true">↗</span></button>
      </form>
    </section>
  );
}
