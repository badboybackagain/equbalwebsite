'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Copy, Download, RefreshCw, X } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { leadStatusLabels } from '@/lib/server/leads/lead-status.js';

const signIn = '/submissions/login?notice=expired';

export function DashboardRefresh() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  useEffect(() => {
    function refreshVisible() { if (document.visibilityState === 'visible') router.refresh(); }
    const interval = window.setInterval(refreshVisible, 30_000);
    document.addEventListener('visibilitychange', refreshVisible);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshVisible);
    };
  }, [router]);
  return <Button className="operator-button operator-outline" variant="outline" type="button" disabled={pending}
    onClick={() => startTransition(() => router.refresh())}><RefreshCw className={pending ? 'operator-spin' : ''} aria-hidden="true" />
    {pending ? 'Refreshing…' : 'Refresh'}</Button>;
}

export function LeadDetails({ name, id, children }) {
  const dialog = useRef(null);
  return <>
    <Button className="operator-icon-button" type="button" variant="ghost" size="icon" aria-label={`Open enquiry for ${name}`}
      onClick={() => dialog.current.showModal()}><ArrowUpRight aria-hidden="true" /></Button>
    <dialog className="operator-sheet" ref={dialog} aria-labelledby={`lead-${id}`}>
      <header className="operator-sheet-head">
        <div><p className="operator-muted">Enquiry details</p><h2 id={`lead-${id}`}>{name}</h2></div>
        <form method="dialog">
          <Button className="operator-icon-button" variant="ghost" type="submit" size="icon" aria-label="Close enquiry"><X aria-hidden="true" /></Button>
        </form>
      </header>
      {children}
    </dialog>
  </>;
}

export function CopyPhone({ phone }) {
  const [feedback, setFeedback] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(phone);
      setFeedback('Phone number copied.');
    } catch {
      setFeedback('Copy unavailable. Select the phone number to copy it.');
    }
  }
  return <>
    <Button className="operator-button operator-outline" variant="outline" type="button" onClick={copy}><Copy aria-hidden="true" />Copy number</Button>
    {feedback && <span className="operator-muted" role="status">{feedback}</span>}
  </>;
}

export function LeadStatus({ id, status, changedAt, name }) {
  const router = useRouter();
  const [pending, setPending] = useState('');
  const [saved, setSaved] = useState(null);
  const [error, setError] = useState('');

  async function update(event) {
    const next = event.target.value;
    setPending(next);
    setError('');
    try {
      const response = await fetch('/api/enquiry/update', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: next }),
      });
      if (response.status === 401) { router.replace(signIn); return; }
      if (!response.ok) throw new Error('Status update failed');
      setSaved({ before: status, changedAt, after: next });
      router.refresh();
    } catch {
      setError('The status could not be saved. Try again.');
    } finally { setPending(''); }
  }

  return <div className="operator-status-control">
    <label>
      Admission status
      <select aria-label={'Admission status for ' + name}
        value={pending || (saved?.before === status && saved.changedAt === changedAt ? saved.after : status)}
        onChange={update} disabled={Boolean(pending)}>
        {Object.entries(leadStatusLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    {error ? <p className="operator-alert" role="alert">{error}</p>
      : <p className="operator-muted" role="status">{pending ? 'Saving status…' : saved ? 'Status saved.' : ''}</p>}
  </div>;
}

export function ExportMenu({ filteredUrl }) {
  const menu = useRef(null);
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState('');
  const links = [
    ['/api/enquiry/export?scope=all', 'All enquiries (CSV)'],
    [filteredUrl, 'Filtered enquiries (CSV)'],
    ['/submissions/leads.json', 'Private archive (JSON)'],
  ];
  async function download(event) {
    event.preventDefault();
    if (pending) return;
    const { href } = event.currentTarget;
    menu.current.open = false;
    menu.current.querySelector('summary')?.focus();
    setPending(true);
    setFailure('');
    try {
      const response = await fetch(href, { cache: 'no-store' });
      if (response.status === 401) { router.replace(signIn); return; }
      const file = /filename="([\w.-]+)"/.exec(response.headers.get('content-disposition') || '')?.[1];
      if (!response.ok || !file) throw new Error('Export failed');
      const url = URL.createObjectURL(await response.blob());
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = file;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setFailure('The export could not be downloaded. Try again.');
    } finally { setPending(false); }
  }
  return <div className="operator-export">
    <details ref={menu}>
      <summary className="operator-button operator-outline"><Download size={16} aria-hidden="true" />
        {pending ? 'Preparing…' : 'Export'}<ChevronDown size={14} aria-hidden="true" /></summary>
      <ul aria-label="Export options">
        {links.map(([href, label]) => <li key={label}><a href={href} download onClick={download}>{label}</a></li>)}
      </ul>
    </details>
    {failure && <p className="operator-alert" role="alert">{failure}</p>}
  </div>;
}
