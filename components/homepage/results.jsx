import Link from 'next/link';
import { cbsePath, programmePath, programmesPath } from '@/lib/seo/routes.js';
import { privateMedia } from './media.js';
import { TabGroup } from './tab-group.jsx';

const entries = [
  { year: '2025–26', board: 'CBSE', score: '98.4', name: 'Swaraj', portrait: 'swaraj' },
  { year: '2024–25', board: 'CBSE and ICSE poster', score: '98.5', name: 'Sachit Shankaran', portrait: 'sachit-shankaran' },
  { year: '2023–24', board: 'CBSE and ICSE poster', score: '96.2', name: 'Shreya Mohun', portrait: 'shreya-mohun', subject: true },
  { year: '2022–23', board: 'CBSE and ICSE poster', score: '97.6', name: 'Livia Susheel', portrait: 'livia-susheel' },
];

export const resultYears = entries.map(({ year }) => year);

function ResultPortrait({ image, name, sizes = '(max-width: 360px) 52px, (max-width: 480px) 60px, 84px' }) {
  const compact = privateMedia(`${image}-240.webp`);
  const detailed = privateMedia(`${image}-480.webp`);
  return <div className="result-portrait-frame" data-image-reveal>
    {/* eslint-disable-next-line @next/next/no-img-element -- Keep private WebP variants on the release-gated media route. */}
    <img src={compact} srcSet={`${compact} 240w, ${detailed} 480w`} sizes={sizes}
      alt={`${name}, as pictured on the supplied results poster`} width="240" height="300" loading="lazy" decoding="async" />
  </div>;
}

export function ResultsArchive({ showStudentMedia = false, standalone = false, showArchiveLink = false }) {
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
        {entries.map(({ year, board, score, name, portrait, subject }, index) => <article key={year} className="result-panel" id={`result-${index}`}>
          <div className="result-primary">
            <div className="result-profile">
              {showStudentMedia && <ResultPortrait image={portrait} name={name} />}
              <div className="result-context">
                <p className="eyebrow">Class 10 · {board}</p>
                {showStudentMedia && <p className="result-student">{name}</p>}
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
              {showStudentMedia && <ResultPortrait image="aarav-sharma" name="Aarav Sharma" sizes="52px" />}
              <div className="result-context">
                <p className="eyebrow">Mathematics · Class 10</p>
                {showStudentMedia && <p className="result-student">Aarav Sharma</p>}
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
