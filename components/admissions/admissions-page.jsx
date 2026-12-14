import Link from 'next/link';
import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import { business } from '@/lib/seo/site.js';
import { admissionsFormId } from '@/lib/seo/routes.js';
import { EnquiryForm } from './enquiry-form.jsx';
import './admissions-page.css';

const hourFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', timeZone: 'UTC' });

function classHours({ opens, closes }) {
  return hourFormat.formatRange(new Date(`2000-01-01T${opens}Z`), new Date(`2000-01-01T${closes}Z`));
}

export function AdmissionsPage({ content, breadcrumb, grade }) {
  const { classes, address, phone, academicSupport } = business;
  const { regularBatchHours, sundayExtraClasses } = academicSupport;
  const initialGrade = typeof grade === 'string' && /^(?:[7-9]|1[0-2])$/.test(grade) ? Number(grade) : undefined;

  return (
    <div className="admissions-page page-pad">
      <div className="admissions-page-shell">
        <header className="admissions-page-intro">
          {breadcrumb}
          <h1>{content.title}</h1>
          <p>Mathematics coaching for Classes {classes[0]}–{classes.at(-1)} in {business.physicalArea}, {address.addressLocality}. Batches have up to {academicSupport.maximumBatchSize} students.</p>
        </header>

        <div className="admissions-page-grid">
          <section id={admissionsFormId} className="admissions-form-card" aria-labelledby="admissions-form-heading" tabIndex={-1}>
            <div className="admissions-form-heading">
              <h2 id="admissions-form-heading">Send an enquiry</h2>
              <p>Fees depend on the class, board and course. Send your details for the applicable fees. We’ll respond within {business.enquiryResponseHours} hours.</p>
            </div>
            <EnquiryForm initialGrade={initialGrade} />
          </section>

          <aside className="admissions-info" aria-label="Class hours and contact details">
            <section className="admissions-hours" aria-labelledby="admissions-hours-heading">
              <h2 id="admissions-hours-heading"><Clock3 size={18} aria-hidden="true" /> Class hours</h2>
              <dl>
                <div><dt>Monday–Saturday<small>Operating hours</small></dt><dd>{classHours(regularBatchHours)}</dd></div>
                <div><dt>Sunday<small>Extra classes · all grades</small></dt><dd>{classHours(sundayExtraClasses)}</dd></div>
              </dl>
              <p>Individual batch timings are available on enquiry.</p>
            </section>

            <section className="admissions-contact" aria-labelledby="admissions-contact-heading">
              <h2 id="admissions-contact-heading"><MapPin size={18} aria-hidden="true" /> Visit the classroom</h2>
              <address>{address.streetAddress}, {address.addressLocality} {address.postalCode}.</address>
              <a href={phone.href} className="admissions-call"><Phone size={16} aria-hidden="true" /> {phone.display}</a>
              <nav aria-label="Related pages">
                {content.links.map(([label, href]) => (
                  <Link key={href} href={href}>{label} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                ))}
              </nav>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
