import Link from 'next/link';
import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import business from '@/docs/business-information.json';
import nearbyAreas from '@/lib/content/nearby-areas.json';
import { classroomAddress, classroomDirections } from '@/lib/maps.js';

const mapQuery = new URLSearchParams({ q: `${business.businessName}, ${classroomAddress}`, z: '16', output: 'embed' });
const hourFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', timeZone: 'UTC' });

function formatHours({ opens, closes }) {
  return [opens, closes].map(time => hourFormat.format(new Date(`2000-01-01T${time}:00Z`))).join('–');
}

export function ContactPage({ content, breadcrumb }) {
  const { regularBatchHours, sundayExtraClasses } = business.academicSupport;
  return <>
    <header className="contact-hero page-pad">
      {breadcrumb}
      <div className="contact-hero-grid">
        <div className="contact-hero-copy">
          <p className="eyebrow">{business.businessName}</p>
          <h1>{content.title}</h1>
          <p>Visit our maths classroom in Kharadi or speak with us about classes and admissions.</p>
          <address>
            <MapPin size={21} aria-hidden="true" />
            <span>
              {business.address.streetAddress}<br />
              {business.address.addressLocality}, {business.address.addressRegion} {business.address.postalCode}
            </span>
          </address>
          <div className="contact-actions">
            <a className="contact-directions" href={classroomDirections()}>Get directions <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a className="contact-phone" href={business.phone.href}><Phone size={16} aria-hidden="true" /> {business.phone.display}</a>
          </div>
        </div>
        <div className="contact-map">
          <iframe title={`Google map of ${business.businessName} in ${business.physicalArea}`} src={`https://maps.google.com/maps?${mapQuery}`} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </header>

    <section className="contact-visit page-pad" id="nearby" aria-labelledby="contact-visit-heading">
      <div className="contact-visit-intro">
        <h2 id="contact-visit-heading">Plan your visit</h2>
        <p>We teach from one classroom in Kharadi. Call ahead to confirm a suitable time to visit.</p>
      </div>
      <div className="contact-visit-grid">
        <div className="contact-hours">
          <Clock3 size={22} aria-hidden="true" />
          <h3>Class hours</h3>
          <dl>
            <div><dt>{regularBatchHours.days}</dt><dd>{formatHours(regularBatchHours)}</dd></div>
            <div><dt>Sunday extra classes</dt><dd>{formatHours(sundayExtraClasses)}</dd></div>
          </dl>
          <p>Sunday support is open to Classes 7–12. Contact us for your child’s batch timings.</p>
        </div>
        <div className="contact-nearby">
          <h3>Directions from nearby areas</h3>
          <ul className="contact-area-list" role="list">
            {nearbyAreas.map(area => <li key={area.id}>
              <a href={classroomDirections(area.origin)} aria-label={`Directions from ${area.name}, starting at ${area.landmark}`}>
                <span><strong>{area.name}</strong><small>{area.landmark}</small></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </li>)}
          </ul>
          <Link className="vector-link" href="/#nearby">View the neighbourhood guide <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>

    <section className="contact-admissions page-pad" aria-labelledby="contact-admissions-heading">
      <div>
        <h2 id="contact-admissions-heading">Ask about a maths class</h2>
        <p>Tell us your child’s class and board to discuss course fees or batch availability. We’ll reply within 24 hours.</p>
      </div>
      <div className="contact-actions">
        {content.links.map(([label, href], index) => <Link className={index === 0 ? 'button vector-button' : 'vector-link'} key={href} href={href}>{label} <span aria-hidden="true">↗</span></Link>)}
      </div>
    </section>
  </>;
}
