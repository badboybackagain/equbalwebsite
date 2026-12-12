import { Suspense } from 'react';
import { cookies } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, ArrowRight, ClipboardList, Inbox, LayoutGrid, LogOut, Phone, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge.jsx';
import { Overview } from '@/components/submissions/overview.jsx';
import { CopyPhone, DashboardRefresh, ExportMenu, LeadDetails, LeadStatus } from '@/components/submissions/status-controls.jsx';
import { verifiedSourcePage } from '@/lib/server/leads/source-page.js';
import { leadStatusLabels } from '@/lib/server/leads/lead-status.js';
import { readSession, SESSION_COOKIE } from '@/lib/server/auth/session.js';
import { loadOperatorView, readDeliveries } from '@/lib/server/submissions/data.js';
import { admissionStats, FilterError, filtersParams, istTime, leadAnalytics, readFilters, stats } from '@/lib/server/submissions/query.js';

export const dynamic = 'force-dynamic';
const pageSize = 20;
const deliveryLabels = { pending: 'Pending', delivering: 'In progress', failed: 'Failed', delivered: 'Acknowledged' };
const deliveryFailures = {
  configuration: 'Webhook configuration unavailable', network: 'Network request failed', timeout: 'Webhook timed out',
  'rate-limit': 'Webhook rate limited the request', upstream: 'Webhook service unavailable', rejected: 'Webhook rejected the request',
  'restored-unconfirmed': 'Delivery unconfirmed after restore',
};
const presets = [['today', 'Today'], ['yesterday', 'Yesterday'], ['last7', 'Last 7 days'], ['last30', 'Last 30 days'], ['month', 'This month']];
const columns = ['Parent / phone', 'Class / board', 'Submitted (IST)', 'Admission status', 'Source page', 'n8n webhook', 'Enquiry', 'Actions'];

export default async function Submissions({ searchParams }) {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  let session;
  try { session = await readSession(token); }
  catch {
    return <main className="operator-shell" id="main">
      <h1>Submissions</h1>
      <Unavailable message="Session verification is temporarily unavailable." />
      <Link className="operator-button operator-outline" href="/submissions/login" prefetch={false}>Return to sign-in</Link>
    </main>;
  }
  if (!session) redirect(token ? '/submissions/login?notice=expired' : '/submissions/login');

  const input = await searchParams;
  return <>
    <OperatorHeader />
    <main className="operator-shell" id="main">
      <header className="operator-heading">
        <div><h1>Submissions</h1><p className="operator-muted">Manage admission enquiries and follow-ups.</p></div>
        <DashboardRefresh />
      </header>
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardData input={input} />
      </Suspense>
    </main>
  </>;
}

async function DashboardData({ input }) {
  let filters;
  try { filters = readFilters(input); }
  catch (error) {
    if (!(error instanceof FilterError)) throw error;
    return <>
      <p className="operator-alert" role="alert">{error.message}</p>
      <FilterForm filters={readFilters({})} sources={[]} />
    </>;
  }
  let data;
  try { data = await dashboardPage(filters); }
  catch {
    return <Unavailable message="Enquiries or webhook records could not be read. Refresh to retry. If this continues, the operator should check private storage and the recovery runbook." />;
  }
  const { snapshot, matches, pages, page, offset, visible, deliveries } = data;
  const sources = [...new Set(snapshot.leads.map(lead => lead.sourcePage ?? 'unrecorded'))].sort();
  const period = snapshot.leads.filter(lead => {
    const submitted = Date.parse(lead.createdAt);
    return submitted >= filters.start && submitted < filters.end;
  });
  const exportParams = filtersParams(filters);
  exportParams.set('scope', 'filtered');
  return <>
      {input.notice === 'acknowledged' && <p className="operator-notice" role="status">n8n acknowledged the webhook. Check n8n for workflow completion.</p>}
      {input.notice === 'retry' && <p className="operator-notice" role="status">Retry requested. Review the latest webhook status below.</p>}
      <Overview counts={stats(snapshot.leads)} admissions={admissionStats(snapshot.leads)} analytics={leadAnalytics(period, filters)}
        periodCount={period.length} filters={filters} />
      <section className="operator-list" id="enquiries" aria-labelledby="enquiries-heading">
        <header className="operator-list-head">
          <div><h2 id="enquiries-heading">Enquiries</h2>
            <p className="operator-muted">{matches.length ? `${offset + 1}–${offset + visible.length} of ${matches.length}` : '0 results'} · Latest first</p>
          </div>
          <ExportMenu filteredUrl={`/api/enquiry/export?${exportParams}`} />
        </header>
        <FilterForm key={filtersParams(filters).toString()} filters={filters} sources={sources} />
        {visible.length ? <div className="operator-table-wrap" tabIndex={0} role="region" aria-label="Enquiries table">
          <table className="operator-table" role="table">
            <caption className="sr-only">Admission enquiries, newest first</caption>
            <thead role="rowgroup"><tr role="row">{columns.map(label => <th key={label} scope="col" role="columnheader">{label}</th>)}</tr></thead>
            <tbody role="rowgroup">{visible.map(lead => <LeadRow key={lead.id} lead={lead} delivery={deliveries.get(lead.id)} />)}</tbody>
          </table>
        </div> : <div className="operator-empty">
          <span className="operator-mark"><Inbox size={21} aria-hidden="true" /></span>
          <h3>{snapshot.leads.length ? 'No matching enquiries' : 'No enquiries yet'}</h3>
          <p className="operator-muted">{snapshot.leads.length ? 'Clear filters or try a different search.' : 'New enquiries from the website will appear here.'}</p>
          {snapshot.leads.length > 0 && <Link className="operator-button operator-outline" href="/submissions#enquiries" prefetch={false}>Clear filters</Link>}
        </div>}
        {pages > 1 && <nav className="operator-pages" aria-label="Pagination">
          <span aria-current="page">Page {page} of {pages}</span>
          <div>
            {page > 1 && <Link className="operator-button operator-outline" href={pageLink(filters, page - 1)} prefetch={false}>
              <ArrowLeft size={15} aria-hidden="true" />Previous</Link>}
            {page < pages && <Link className="operator-button operator-outline" href={pageLink(filters, page + 1)} prefetch={false}>
              Next<ArrowRight size={15} aria-hidden="true" /></Link>}
          </div>
        </nav>}
      </section>
  </>;
}

async function dashboardPage(filters) {
  const view = await loadOperatorView(filters);
  const { snapshot, matches } = view;
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = Math.min(pages, filters.page);
  const offset = (page - 1) * pageSize;
  const visible = matches.slice(offset, offset + pageSize);
  const deliveries = view.deliveries ?? await readDeliveries(visible);
  return { snapshot, matches, pages, page, offset, visible, deliveries };
}

function OperatorHeader() {
  return <header className="operator-top">
    <div className="operator-top-inner">
      <Link className="operator-brand" href="/submissions" prefetch={false}><Image className="operator-crest" src="/images/brand/equbal-classes-crest-76.webp" alt="" width={35} height={35} unoptimized /><span>Equbal Classes</span></Link>
      <nav aria-label="Administration">
        <a href="#overview"><LayoutGrid size={16} aria-hidden="true" />Overview</a>
        <a href="#enquiries"><ClipboardList size={16} aria-hidden="true" />Enquiries</a>
      </nav>
      <form method="post" action="/api/submissions/logout">
        <button className="operator-button operator-outline" type="submit"><LogOut size={16} aria-hidden="true" />Sign out</button>
      </form>
    </div>
  </header>;
}

function DashboardSkeleton() {
  return <section className="operator-loading" aria-busy="true" aria-label="Loading enquiries">
    <p role="status">Loading enquiries…</p>
    <div aria-hidden="true" className="operator-stats">{Array.from({ length: 7 }, (_, index) => <span key={index} />)}</div>
    <span aria-hidden="true" className="operator-skeleton-panel" />
  </section>;
}

function Unavailable({ message }) {
  return <div className="operator-alert" role="alert"><strong>Dashboard unavailable</strong><p>{message}</p></div>;
}

function pageLink(filters, page) {
  return `/submissions?${filtersParams({ ...filters, page }, true)}#enquiries`;
}

function FilterForm({ filters, sources }) {
  const selectedSources = filters.source && !sources.includes(filters.source) ? [...sources, filters.source] : sources;
  return <section className="operator-filter" aria-label="Filter enquiries">
    <nav className="operator-presets" aria-label="Date presets">
      {presets.map(([key, label]) => {
        const params = filtersParams({ ...filters, from: '', to: '' });
        params.set('preset', key);
        return <Link href={`/submissions?${params}`} prefetch={false} key={key}
          aria-current={filters.preset === key ? 'true' : undefined}>{label}</Link>;
      })}
      <a href="#from-date" aria-current={!filters.preset && (filters.from || filters.to) ? 'true' : undefined}>Custom range</a>
    </nav>
    <form action="/submissions#enquiries" method="get" className="operator-grid-form">
      <label className="operator-search">Search
        <span><Search size={16} aria-hidden="true" /><input name="q" type="search" maxLength={120} defaultValue={filters.q} placeholder="Parent name or phone" /></span>
      </label>
      <label>From date<input id="from-date" name="from" type="date" defaultValue={filters.from} /></label>
      <label>To date<input name="to" type="date" defaultValue={filters.to} /></label>
      <label>Class<select name="grade" defaultValue={filters.grade}>
        <option value="">All classes</option>{[7, 8, 9, 10, 11, 12].map(grade => <option key={grade} value={grade}>Class {grade}</option>)}
      </select></label>
      <label>Board<select name="board" defaultValue={filters.board}>
        <option value="">All boards</option><option>CBSE</option><option>ICSE</option>
      </select></label>
      <label>Admission status<select name="admission" defaultValue={filters.admission}>
        <option value="">All statuses</option>{Object.entries(leadStatusLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select></label>
      <label>n8n webhook<select name="status" defaultValue={filters.status}>
        <option value="">All states</option>{Object.entries(deliveryLabels).map(([key, label]) =>
          <option key={key} value={key}>{key === 'failed' ? 'Failed (includes retries)' : label}</option>)}
        <option value="scheduled">Retry scheduled</option>
      </select></label>
      <label className="operator-source-filter">Source page<select name="source" defaultValue={filters.source}>
        <option value="">All source pages</option>{selectedSources.map(source => <option key={source} value={source}>{source === 'unrecorded' ? 'Unrecorded' : source}</option>)}
      </select></label>
      <div className="operator-form-actions">
        <button className="operator-button" type="submit">Apply filters</button>
        <Link href="/submissions#enquiries" prefetch={false}>Clear all</Link>
      </div>
    </form>
  </section>;
}

function LeadRow({ lead, delivery }) {
  const admission = lead.status ?? 'new';
  const notification = delivery?.status === 'failed' && delivery.nextAttemptAt ? 'Retry scheduled' : deliveryLabels[delivery?.status] || 'Unknown';
  const source = verifiedSourcePage(lead.sourcePage);
  const submitted = <time dateTime={lead.createdAt}>{istTime(lead.createdAt)}</time>;
  return <tr role="row">
    <th scope="row" role="rowheader" className="operator-person">
      <span>{lead.parentName}</span><a href={`tel:${lead.phone}`}>{lead.phone}</a>
      <code className="operator-id" title={lead.id}>{lead.id}</code>
    </th>
    <LeadCell label="Class / board">{`Class ${lead.grade}`}<small>{lead.board}</small></LeadCell>
    <LeadCell label="Submitted (IST)">{submitted}</LeadCell>
    <LeadCell label="Admission status"><Badge className="operator-badge" variant="outline" data-state={admission}>{leadStatusLabels[admission]}</Badge></LeadCell>
    <LeadCell label="Source page" className="operator-source" title={lead.sourcePage}>{lead.sourcePage || 'Unrecorded'}</LeadCell>
    <LeadCell label="n8n webhook"><Badge className="operator-badge" variant="outline" data-state={delivery?.status}>{notification}</Badge></LeadCell>
    <LeadCell label="Enquiry"><p className="operator-message-preview" title={lead.message}>{lead.message || '—'}</p></LeadCell>
    <td role="cell">
      <LeadDetails name={lead.parentName} id={lead.id}>
        <dl className="operator-sheet-fields">
          <div><dt>Enquiry ID</dt><dd><code>{lead.id}</code></dd></div>
          <div><dt>Submitted (IST)</dt><dd>{submitted}</dd></div>
          <div><dt>Parent phone</dt><dd>{lead.phone}</dd></div>
          <div><dt>Class and board</dt><dd>Class {lead.grade} · {lead.board}</dd></div>
          <div className="operator-span"><dt>Source page</dt><dd>{lead.sourcePage || 'Unrecorded'}
            {source && <a href={source} target="_blank" rel="noopener noreferrer">Open source page<span className="sr-only"> in a new tab</span></a>}
          </dd></div>
          <div className="operator-span"><dt>Enquiry message</dt><dd className="operator-message">{lead.message || 'No message submitted.'}</dd></div>
        </dl>
        <div className="operator-sheet-actions">
          <a className="operator-button operator-outline" href={`tel:${lead.phone}`}><Phone size={16} aria-hidden="true" />Call parent</a>
          <CopyPhone phone={lead.phone} />
        </div>
        <LeadStatus id={lead.id} name={lead.parentName} status={admission} changedAt={lead.statusUpdatedAt} />
        <section className="operator-delivery">
          <h3>n8n webhook</h3>
          <Badge className="operator-badge" variant="outline" data-state={delivery?.status}>{notification}</Badge>
          <ul>
            {delivery?.attempts > 0 && <li>Attempts {delivery.attempts}</li>}
            {delivery?.lastAttemptAt && <li>Last attempt <time dateTime={delivery.lastAttemptAt}>{istTime(delivery.lastAttemptAt)} IST</time></li>}
            {delivery?.failure && <li>{deliveryFailures[delivery.failure]}</li>}
            {delivery?.nextAttemptAt && <li>Eligible for retry <time dateTime={delivery.nextAttemptAt}>{istTime(delivery.nextAttemptAt)} IST</time></li>}
            {delivery?.acknowledgedAt && <li>Acknowledged <time dateTime={delivery.acknowledgedAt}>{istTime(delivery.acknowledgedAt)} IST</time></li>}
          </ul>
          {delivery?.status === 'failed' && <form method="post" action="/api/submissions/retry">
            <input name="id" type="hidden" value={lead.id} /><button className="operator-button operator-outline" type="submit">Retry webhook</button>
          </form>}
        </section>
      </LeadDetails>
    </td>
  </tr>;
}

function LeadCell({ label, children, ...props }) {
  return <td role="cell" {...props}><span className="operator-cell-label operator-muted" aria-hidden="true">{label}</span>{children}</td>;
}
