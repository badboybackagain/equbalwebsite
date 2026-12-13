import Link from 'next/link';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { ResultsArchive, resultYears } from '@/components/homepage/results.jsx';
import { admissionsFormId } from '@/lib/seo/routes.js';
import './results-page.css';

export function ResultsPage({ content, breadcrumb, showStudentMedia }) {
  return (
    <div className="results-page page-pad">
      <div className="results-page-shell">
        <header className="results-page-intro">
          {breadcrumb}
          <div className="results-page-intro-row">
            <div>
              <h1>{content.title}</h1>
              <p>Browse the recorded overall percentages and Mathematics subject marks by academic year.</p>
            </div>
            <dl className="results-period">
              <div>
                <dt><CalendarDays size={16} aria-hidden="true" /> Academic years</dt>
                <dd>{resultYears.at(-1)} to {resultYears[0]}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div className="results-page-grid">
          <ResultsArchive standalone showStudentMedia={showStudentMedia} />
          <aside className="results-programmes" aria-labelledby="results-programmes-heading">
            <h2 id="results-programmes-heading">Explore Class 10 maths</h2>
            <p>See the topics covered and ask about batches for your child’s board.</p>
            <nav aria-label="Related pages">
              {content.links.map(([label, href]) => (
                <Link key={href} href={href}>{label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
              ))}
            </nav>
            <Link href={`/admissions?grade=10#${admissionsFormId}`} className="button vector-button" data-open-admissions data-ask-grade="10">
              Enquire about Class 10 <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
