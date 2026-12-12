import { cookies } from 'next/headers';
import { LockKeyhole } from 'lucide-react';
import { redirect } from 'next/navigation';
import { Card } from '@/components/ui/card.jsx';
import { LoginForm } from '@/components/submissions/login-form.jsx';
import { readSession, SESSION_COOKIE } from '@/lib/server/auth/session.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Submissions sign-in', robots: { index: false, follow: false, noarchive: true } };

export default async function Login({ searchParams }) {
  const { notice } = await searchParams;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  let active = null;
  let unavailable = false;
  try { active = await readSession(token); }
  catch { unavailable = true; }
  if (active) redirect('/submissions');
  return (
    <main className="operator-login" id="main">
      <Card className="operator-signin">
        <span className="operator-mark"><LockKeyhole size={19} aria-hidden="true" /></span>
        <p className="operator-brand">Equbal Classes</p>
        <h1>Submissions sign-in</h1>
        <p className="operator-muted">Enter your password to manage admission enquiries.</p>
        {notice === 'invalid' && <p className="operator-alert" role="alert" id="password-error">Incorrect password. Try again.</p>}
        {notice === 'expired' && <p className="operator-notice" role="status">Your session expired. Sign in again.</p>}
        {unavailable && <p className="operator-alert" role="status">Session verification is temporarily unavailable.</p>}
        <LoginForm invalid={notice === 'invalid'} />
      </Card>
    </main>
  );
}
