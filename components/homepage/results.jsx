import Link from 'next/link';
import { cbsePath, programmePath, programmesPath } from '@/lib/seo/routes.js';
import { TabGroup } from './tab-group.jsx';

const entries = [
  { year: '2025–26', board: 'CBSE', score: '98.4' },
  { year: '2024–25', board: 'CBSE and ICSE poster', score: '98.5' },
  { year: '2023–24', board: 'CBSE and ICSE poster', score: '96.2', subject: true },
  { year: '2022–23', board: 'CBSE and ICSE poster', score: '97.6' },
];

export const resultYears = entries.map(({ year }) => year);

export function ResultsArchive({ standalone = false, showArchiveLink = false }) {
  return <section className="results page-pad" id="results" aria-labelledby="results-title" data-reveal>
    <div className="result-head" data-study-title>
      {standalone ? <h2 id="results-title">Results by academic year</h2> : <>
        <div><p className="eyebrow">The achievement record</p><h2 id="results-title">Follow the evidence.</h2></div>
        <p>See Class 10 overall scores and Mathematics subject marks by academic year.</p>
      </>}
    </div>
    <TabGroup>
      <div className="year-nav" data-tab-list aria-label="Academic year">
        {entries.map(({ year }, index) => <a key={year} href={`#result-${index}`} id={`archive-year-${index}`} data-tab-for={`result-${index}`}>{year}</a>)}
      </div>
      <div className="result-panels">
        {entries.map(({ year, board, score, subject }, index) => <article key={year} className="result-panel" id={`result-${index}`}>
          <div className="result-primary">
            <div className="result-profile">
              <div className="result-context">
                <p className="eyebrow">Class 10 · {board}</p>
                <p className="result-date"><span className="result-year-label">Academic year </span><span className="result-year">{year}</span></p>
              </div>
            </div>
            <div className="result-number">
              <p className="score">{score}<span>%</span></p>
              <p className="metric">Highest overall score displayed</p>
            </div>
          </div>
          {subject && <div className="subject-mark">
            <div className="result-profile">
              <div className="result-context">
                <p className="eyebrow">Mathematics · Class 10</p>
                <p className="result-date">Mathematics subject mark</p>
              </div>
            </div>
            <p className="score">100<span>%</span></p>
          </div>}
          <div className="result-source">
            <details><summary>About the {year} result</summary><p>The overall percentage is the highest shown on the {year} Class 10 results poster.</p></details>
            {!standalone && <div className="result-links">
              <Link href={programmePath(10)}>Class 10 programme</Link>
              <Link href={index === 0 ? cbsePath : programmesPath}>Board information</Link>
              {showArchiveLink && <Link href="/results">Full results archive</Link>}
            </div>}
          </div>
        </article>)}
      </div>
    </TabGroup>
  </section>;
}
