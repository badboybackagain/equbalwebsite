import { CalendarDays, CircleDot, ClipboardList, GraduationCap, MessageSquare, PhoneCall, Timer } from 'lucide-react';
import { Card } from '@/components/ui/card.jsx';
import { leadStatusLabels } from '@/lib/server/leads/lead-status.js';

const number = new Intl.NumberFormat('en-IN');
const dayLabel = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const formatDay = day => dayLabel.format(new Date(day));

export function Overview({ counts, admissions, analytics, periodCount, filters }) {
  const { byStatus } = admissions;
  const cards = [
    ['Total enquiries', counts.total, ClipboardList], ['New enquiries', byStatus.new, CircleDot],
    ['Contacted', byStatus.contacted, PhoneCall], ['Follow-up pending', byStatus.follow_up, Timer],
    ['Confirmed admissions', byStatus.enrolled, GraduationCap], ['Received today', counts.today, CalendarDays],
    ['Selected period', periodCount, MessageSquare],
  ];
  const range = filters.from && filters.to
    ? filters.from === filters.to ? filters.from : `${filters.from} through ${filters.to}`
    : filters.from ? `From ${filters.from}` : filters.to ? `Through ${filters.to}` : 'All dates';

  return <section id="overview" className="operator-overview" aria-labelledby="overview-heading">
    <div className="operator-section-title">
      <h2 id="overview-heading">Admissions overview</h2>
      <p className="operator-muted">{range} · India Standard Time</p>
    </div>
    <dl className="operator-stats">
      {cards.map(([label, value, Icon]) => <Card key={label} className="operator-stat" size="sm">
        <dt>{label}<Icon size={16} aria-hidden="true" /></dt>
        <dd>{number.format(value)}</dd>
      </Card>)}
    </dl>
    <div className="operator-analytics">
      <Timeline points={analytics.overTime} />
      <Breakdown title="Enquiries by admission status" group={analytics.byStatus} label={key => leadStatusLabels[key]} />
      <Breakdown title="Enquiries by class" group={analytics.byClass} label={key => `Class ${key}`} />
      <Breakdown title="Enquiries by board" group={analytics.byBoard} />
      <Breakdown title="Enquiries by source page" group={analytics.bySource} label={key => key === 'unrecorded' ? 'Unrecorded' : key}
        description="Recorded page of enquiry. Search traffic is unverified." />
    </div>
  </section>;
}

function Timeline({ points }) {
  const max = Math.max(1, ...points.map(point => point.count));
  return <Card className="operator-panel operator-timeline">
    <h3>Enquiries over time</h3>
    {points.length ? <>
      <ol className="operator-chart" aria-label="Enquiries by date in India Standard Time">
        {points.map(point => {
          const range = point.from === point.to ? point.from : `${point.from} to ${point.to}`;
          return <li key={point.from} title={`${range} · ${number.format(point.count)} enquiries`}>
            <span className="operator-chart-value">{points.length <= 10 ? number.format(point.count) : <span className="sr-only">{number.format(point.count)}</span>}</span>
            <span className="sr-only"> enquiries on {range}</span>
            <span className="operator-chart-bar" style={{ '--height': `${100 * point.count / max}%` }} aria-hidden="true" />
          </li>;
        })}
      </ol>
      <div className="operator-chart-axis" aria-hidden="true">
        <span>{formatDay(points[0].from)}</span>
        {points.length > 1 && <span>{formatDay(points.at(-1).to)}</span>}
      </div>
    </> : <p className="operator-muted">No enquiries in this period.</p>}
  </Card>;
}

function Breakdown({ title, group, label = key => key, description }) {
  const items = [...group].sort(([left, a], [right, b]) => b - a || left.localeCompare(right));
  const max = items[0]?.[1] ?? 1;
  return <Card className="operator-panel operator-breakdown">
    <h3>{title}</h3>
    {description && <p className="operator-muted">{description}</p>}
    {items.length ? <ul className="operator-bars">
      {items.map(([key, count]) => <li key={key}>
        <span>{label(key)}</span><strong>{number.format(count)}</strong>
        <span className="operator-bar-track" aria-hidden="true"><i style={{ width: `${100 * count / max}%` }} /></span>
      </li>)}
    </ul> : <p className="operator-muted">No enquiries in this period.</p>}
  </Card>;
}
