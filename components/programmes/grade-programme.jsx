import Link from 'next/link';
import { ProgrammeInstitute } from './programme-institute.jsx';

export function GradeEnquiry({ grade }) {
  return <Link className="button vector-button" href={`/admissions?grade=${grade}`} data-open-admissions data-ask-grade={grade}>
    Enquire Now <span aria-hidden="true">↗</span>
  </Link>;
}

export function GradeProgramme({ grade, programme, links }) {
  return <div className="class-seven">
    <section className="programme-section programme-curriculum page-pad" data-reveal>
      <div className="programme-section-title">
        <h2>{programme.focus}</h2>
        <p>{programme.importance}</p>
      </div>
      <ol className="curriculum-map grade-curriculum">
        {programme.topics.map(([topic, detail]) => <li key={topic}><h3>{topic}</h3><p>{detail}</p></li>)}
      </ol>
    </section>
    <section className="programme-section class-seven-challenges page-pad" data-reveal>
      <div className="programme-section-title"><h2>Where Class {grade} gets demanding.</h2></div>
      <dl className="challenge-index">
        {programme.challenges.map(([title, detail], index) => <div key={title}>
          <dt><a href={'#approach-' + index}><span className="trace-point" aria-hidden="true" /><strong>{title}</strong><span className="trace-arrow" aria-hidden="true">↘</span></a></dt>
          <dd>{detail}</dd>
        </div>)}
      </dl>
    </section>
    <section className="programme-section class-seven-approaches page-pad" data-reveal>
      <div className="programme-section-title"><p className="eyebrow">How Equbal Classes supports this stage</p><h2>{programme.supportHeading}</h2><p>{programme.support}</p></div>
      <ol className="approach-path">
        {programme.challenges.map(([challenge, , approach, detail], index) => <li key={challenge} id={'approach-' + index}>
          <h3>{approach}</h3><p>{detail}</p>
        </li>)}
      </ol>
    </section>
    <ProgrammeInstitute />
    <section className="programme-section class-seven-faq page-pad" data-reveal>
      <div className="programme-section-title"><h2>Questions from parents.</h2>
        {programme.resource && <Link className="vector-link" href={programme.resource[1]}>{programme.resource[0]} <span aria-hidden="true">↗</span></Link>}
      </div>
      <div>
        <details><summary>{programme.faq[0]}</summary><p>{programme.faq[1]}</p></details>
        <details><summary>Which topics apply to my child’s syllabus?</summary><p>Topics and sequence depend on the school, board and course. Bring your current syllabus when enquiring.</p><p><a href={programme.reference[1]}>{programme.reference[0]}</a></p></details>
        <details><summary>How large are the batches?</summary><p>Each batch has a maximum of 20 students. Ask about the current schedule and which assessments apply to this grade.</p></details>
      </div>
    </section>
    <section className="programme-section class-seven-enquiry page-pad" data-reveal>
      <div><p className="eyebrow">Class {grade} admissions</p><h2>Discuss your child’s programme.</h2></div>
      <div><p>Tell us the board, course and topics you’d like help with. We’ll discuss current availability, batch fit and which assessments apply.</p><div className="review-actions"><GradeEnquiry grade={grade} /></div></div>
    </section>
    <nav className="public-related page-pad" aria-label="Related pages">
      {links.map(([label, href]) => <Link key={href} href={href}>{label} <span aria-hidden="true">↗</span></Link>)}
    </nav>
  </div>;
}
