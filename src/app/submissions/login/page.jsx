import { cookies } from 'next/headers';
import { LockKeyhole } from 'lucide-react';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { Card } from '@/components/ui/card';
import { LoginForm } from '@/components/submissions/login-form.jsx';
import { readSession, SESSION_COOKIE } from '@/lib/server/auth/session.js';

export const metadata = { title: 'Equbal Maths | Submissions sign in', robots: { index: false, follow: false, noarchive: true } };

export default function Login({ searchParams }) {
  return <Suspense>
    <LoginPage searchParams={searchParams} />
  </Suspense>;
}

async function LoginPage({ searchParams }) {
  const { notice } = await searchParams;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  let active = null;
  let unavailable = false;
  try { active = await readSession(token); }
  catch { unavailable = true; }
  if (active) redirect('/submissions');
  return (
    <section className="operator-login">
      <Card className="operator-signin">
        <span className="operator-mark"><LockKeyhole size={19} aria-hidden="true" /></span>
        <p className="operator-brand">Equbal Maths</p>
        <h1>Submissions sign in</h1>
        <p className="operator-muted">Enter your password to manage admission enquiries.</p>
        {notice === 'invalid' && <p className="operator-alert" role="alert" id="password-error">Incorrect password. Try again.</p>}
        {notice === 'expired' && <p className="operator-notice" role="status">Your session expired. Sign in again.</p>}
        {unavailable && <p className="operator-alert" role="status">Session verification is temporarily unavailable.</p>}
        <LoginForm invalid={notice === 'invalid'} />
      </Card>
    </section>
  );
}
