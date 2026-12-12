'use client';

import { useState } from 'react';
import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

export function LoginForm({ invalid }) {
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);

  return <form method="post" action="/api/submissions/login" className="operator-form" onSubmit={() => setPending(true)}>
    <label htmlFor="operator-password">Password</label>
    <div className="operator-password">
      <input type={visible ? 'text' : 'password'} name="password" id="operator-password" autoComplete="current-password"
        aria-invalid={invalid || undefined} aria-describedby={invalid ? 'password-error' : undefined} maxLength={512} required />
      <Button type="button" size="icon" variant="ghost" aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible(!visible)}>
        {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
      </Button>
    </div>
    <Button className="operator-button" type="submit" disabled={pending}>
      {pending && <LoaderCircle className="operator-spin" aria-hidden="true" />}
      {pending ? 'Signing in…' : 'Sign in'}
    </Button>
  </form>;
}
