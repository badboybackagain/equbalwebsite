import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Classroom } from '@/components/homepage/classroom.jsx';
import { admissionsFormPath, programmePath, programmesPath } from '@/lib/seo/routes.js';
import { business } from '@/lib/seo/site.js';
import './about-page.css';

const stages = [
  { grades: [7, 8], title: 'Build foundations', description: 'Connect number sense, fractions and ratios to the first steps in algebra.' },
  { grades: [9, 10], title: 'Deepen understanding', description: 'Work with graphs, geometry and multi-step problems as board preparation approaches.' },
  { grades: [11, 12], title: 'Advance to senior maths', description: 'Connect functions, trigonometry and calculus across longer problems.' },
];

export function AboutPage({ content, breadcrumb, showStudentMedia }) {
  const { classes, teacher, academicSupport, address } = business;
  const facts = [
    [`${classes[0]}–${classes.at(-1)}`, 'Classes taught'],
    [`${teacher.teachingExperienceYears} years`, 'Teaching experience'],
    [`Up to ${academicSupport.maximumBatchSize}`, 'Students per batch'],
    [String(business.established), 'Established in Kharadi'],
  ];

  return (
    <div className="about-page">
      <header className="about-hero page-pad">
        <div className="about-shell">
          {breadcrumb}
          <div className="about-hero-layout">
            <div className="about-intro">
              <p className="eyebrow">{content.label}</p>
              <h1>{content.title}</h1>
              <p>We teach mathematics in Kharadi, Pune, from the first steps in algebra to senior-secondary maths. Equbal Sir leads the institute.</p>
              <div className="about-actions">
                <Link href={programmesPath} className="button vector-button">Explore maths classes <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link href="/results" className="vector-link">View academic results <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
            <figure className="about-portrait">
              <Image src="/images/brand/equbal-sir.webp" alt={teacher.referenceName} width={376} height={495}
                sizes="(max-width: 720px) 90vw, (max-width: 1200px) 39vw, 480px" />
              <figcaption>
                <span>{teacher.referenceName}</span>
                <small>{teacher.background} · {teacher.qualification}</small>
              </figcaption>
            </figure>
          </div>
          <dl className="about-facts">
            {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </header>

      <section className="about-pathway page-pad" aria-labelledby="about-pathway-heading">
        <div className="about-shell">
          <div className="about-pathway-head">
            <h2 id="about-pathway-heading">Find your class.</h2>
            <p>Classes 7–10 cover CBSE, ICSE and Maharashtra State Board. Classes 11–12 cover CBSE, ISC and Maharashtra HSC.</p>
          </div>
          <div className="about-stages">
            {stages.map(({ grades, title, description }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="about-grade-links">
                  {grades.map(grade => <Link key={grade} href={programmePath(grade)}>Class {grade} <ArrowUpRight size={14} aria-hidden="true" /></Link>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {showStudentMedia && <Classroom showStudentMedia />}

      <section className="about-visit page-pad" aria-labelledby="about-visit-heading">
        <div className="about-shell about-visit-layout">
          <div>
            <h2 id="about-visit-heading">Visit Equbal Classes.</h2>
            <address>{address.streetAddress}, {address.addressLocality} {address.postalCode}.</address>
            <a className="vector-link about-visit-reviews" href={business.googleBusinessProfile.ownerSuppliedUrl}>Read Google reviews <span aria-hidden="true">↗</span></a>
          </div>
          <div className="about-actions">
            <Link href={admissionsFormPath} className="button vector-button" data-open-admissions>Enquire about classes <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link href="/contact" className="vector-link">Plan your visit <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
