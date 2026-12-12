import Image from 'next/image';
import Link from 'next/link';
import { ProgrammeInstitute } from './programme-institute.jsx';
import { classSeven, classSevenCurriculum, classSevenFaq } from '@/lib/content/programmes.js';
import business from '@/docs/business-information.json';

function Enquire() {
  return <Link className="button vector-button" href="/admissions?grade=7&from=class-7" data-open-admissions data-ask-grade="7">
    Enquire Now <span aria-hidden="true">↗</span>
  </Link>;
}

function PatternPlot() {
  return <figure className="class-pattern" aria-labelledby="pattern-note">
    <svg viewBox="0 0 525 360" role="img" aria-label="Three points on a rising line connect the position in a pattern to its value">
      <path className="plot-grid" d="M86 46v260M148 46v260M210 46v260M272 46v260M334 46v260M396 46v260M458 46v260M62 60h423M62 113h423M62 166h423M62 219h423M62 272h423" />
      <path className="plot-axis" d="M62 272h425m-25-6 25 6-25 6M86 308V42m-6 25 6-25 6 25" />
      <path className="pattern-guides" d="M210 272v-53H86M334 272V166H86M458 272V113H86"/>
      <path className="plot-trace" d="M86 272l372-159" />
      <circle cx="210" cy="219" r="7"/><circle cx="334" cy="166" r="7"/><circle cx="458" cy="113" r="7"/>
      <text x="65" y="31">Value</text><text x="396" y="310">Position</text>
    </svg>
    <figcaption id="pattern-note">A pattern becomes a relationship you can describe.</figcaption>
  </figure>;
}

export function ClassSevenHero({ title, breadcrumb, grade = 7, description }) {
  return <header className="public-masthead class-seven-hero page-pad">
    {breadcrumb}
    <div className="class-hero-grid">
      <div className="class-hero-copy">
        <p className="eyebrow">Equbal Classes <span aria-hidden="true">/</span> Class {grade} programme</p>
        <h1>
          <span className="hero-line-mask"><span className="hero-line-inner">{title}</span></span>
        </h1>
        <p className="class-hero-deck">{description || 'Build a stronger foundation for algebra, geometry and independent problem solving with Equbal Sir.'}</p>
        {grade === 7 ? <Enquire /> : <Link className="button vector-button" href={`/admissions?grade=${grade}`} data-open-admissions data-ask-grade={grade}>Enquire Now <span aria-hidden="true">↗</span></Link>}
      </div>
      <div className="class-pattern-wrap" data-image-reveal>
        <PatternPlot />
      </div>
    </div>
  </header>;
}

function Curriculum() {
  return <section className="programme-section programme-curriculum page-pad" aria-labelledby="curriculum-heading" data-reveal>
    <div className="programme-section-title">
      <p className="eyebrow">The Class 7 programme</p>
      <h2 id="curriculum-heading">See how the ideas connect.</h2>
      <p>Class 7 connects familiar calculations with more abstract thinking. That bridge supports the equations, diagrams and longer problems students meet in later years.</p>
    </div>
    <ol className="curriculum-map">
      {classSevenCurriculum.map(([label, summary], index) => <li key={label}>
        <svg viewBox="0 0 64 52" aria-hidden="true">
          {index === 0 && <><path d="M5 40h54M16 34v12m16-12v12m16-12v12" /><circle cx="16" cy="20" r="4"/><circle cx="32" cy="20" r="4"/><circle cx="48" cy="20" r="4"/></>}
          {index === 1 && <><path d="M9 43h48M11 45V7m3 30 38-25" /><circle cx="23" cy="31" r="4"/><circle cx="38" cy="21" r="4"/><circle cx="52" cy="12" r="4"/></>}
          {index === 2 && <><path d="M9 44 43 8l13 36H9Zm31 0V12M40 37h7v7" /><circle cx="43" cy="8" r="3"/></>}
        </svg>
        <h3>{label}</h3><p>{summary}</p>
      </li>)}
    </ol>
  </section>;
}

function Challenges() {
  return <section className="programme-section class-seven-challenges page-pad" aria-labelledby="challenge-heading" data-reveal>
    <div className="programme-section-title">
      <p className="eyebrow">Where students get stuck</p>
      <h2 id="challenge-heading">The jump from knowing to applying.</h2>
      <p>Class 7 brings new symbols and more decisions about how to start a problem. These are common places for the jump to feel demanding.</p>
    </div>
    <dl className="challenge-index">{classSeven.map(({ id, label, challenge, detail }) => <div key={id}>
      <dt><a href={'#approach-' + id}><span className="trace-point" aria-hidden="true" /><span>{label}<strong>{challenge}</strong></span><span className="trace-arrow" aria-hidden="true">↘</span></a></dt>
      <dd>{detail}</dd>
    </div>)}</dl>
  </section>;
}

function Approaches() {
  return <section className="programme-section class-seven-approaches page-pad" aria-labelledby="approach-heading" data-reveal>
    <div className="programme-section-title">
      <p className="eyebrow">How Equbal Classes helps</p>
      <h2 id="approach-heading">Support that builds on each step.</h2>
      <p>Class 7 develops understanding, clear working and the judgement to apply mathematics in new situations. Batches have a maximum of 20 students; ask which institute assessments currently apply to this grade.</p>
      <div className="approach-diagram" aria-hidden="true"><span /><span /><span /><span /><span /></div>
    </div>
    <ol className="approach-path">{classSeven.map(({ id, label, approach, value }) => <li key={id} id={'approach-' + id}>
      <p className="eyebrow">{label}</p><h3>{approach}</h3><p>{value}</p>
    </li>)}</ol>
  </section>;
}

export function ClassEducator() {
  return <section className="programme-section class-seven-teacher page-pad" aria-labelledby="class-teacher-heading" data-reveal>
    <figure className="class-educator-photo">
      <div className="portrait-frame" data-image-reveal>
        <Image src="/images/brand/equbal-sir.webp" alt="Equbal Sir" width={376} height={495} sizes="(max-width: 740px) 84vw, 360px" />
        <span className="portrait-tag" aria-hidden="true">Engineer · M.Sc. Mathematics</span>
      </div>
    </figure>
    <div>
      <p className="eyebrow">Your mathematics educator</p><h2 id="class-teacher-heading">Learn with Equbal Sir.</h2>
      <p className="teacher-qualification">Engineer · M.Sc. Mathematics</p>
      <p>Equbal Sir brings 15 years of teaching experience to Equbal Classes. He is an Engineer with an M.Sc. in Mathematics. The institute has focused on mathematics in Kharadi since 2015.</p>
      <div className="review-actions">
        <Link className="vector-link" href="/about">About Equbal Classes <span aria-hidden="true">↗</span></Link>
        <a className="vector-link" href={business.googleBusinessProfile.ownerSuppliedUrl}>Read Google reviews <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}

export function ClassSeven() {
  return <div className="class-seven">
    <Curriculum />
    <Challenges />
    <Approaches />
    <ProgrammeInstitute />
    <section className="programme-section class-seven-faq page-pad" aria-labelledby="class-faq-heading" data-reveal>
      <div className="programme-section-title"><h2 id="class-faq-heading">Questions from parents.</h2></div>
      <div>{classSevenFaq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="programme-section class-seven-enquiry page-pad" aria-labelledby="class-enquiry-heading" data-reveal>
      <div><p className="eyebrow">Class 7 admissions</p><h2 id="class-enquiry-heading">Give the next step in maths a strong start.</h2></div>
      <div><p>Tell us your child’s board and what you’d like to discuss with Equbal Classes.</p><div className="review-actions"><Enquire /><a href={business.phone.href}>{business.phone.display}</a></div></div>
    </section>
  </div>;
}
