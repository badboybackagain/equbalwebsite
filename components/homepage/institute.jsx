import Link from 'next/link';
import Image from 'next/image';
import { programmesPath } from '@/lib/seo/routes.js';
import business from '@/docs/business-information.json';
import reviews from '@/lib/content/reviews.json';
import { ReviewRibbon } from './review-ribbon.jsx';
import ComparisonCard from '@/components/shadcn-space/card/card-21.jsx';

const address = [business.address.streetAddress, business.address.addressLocality, business.address.addressRegion + ' ' + business.address.postalCode].join(', ');
const destination = encodeURIComponent(business.businessName + ', ' + address);
const listing = business.googleBusinessProfile.ownerSuppliedUrl;
const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + destination + '&destination_place_id=' + business.googleBusinessProfile.placeId;

function StarRow({ rating = 5 }) {
  return <span className="review-stars" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, index) => (
      <svg key={index} width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M10 1.8 12.45 6.8l5.55.8-4 3.9.94 5.5L10 14.4 5.06 17l.94-5.5-4-3.9 5.55-.8Z" fill={index < rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ))}
  </span>;
}

export function Institute() {
  return <section className="institute-intro page-pad" id="mathematics-in-focus" aria-labelledby="institute-heading" data-reveal>
    <div className="institute-infographic">
      <div className="institute-axis">
        <p className="eyebrow">Established in Kharadi</p>
        <strong>{business.established}</strong>
        <ul className="institute-facts" aria-label="Institute scope">
          <li>Classes 7–12</li>
          <li>CBSE · ICSE</li>
          <li>Mathematics only</li>
        </ul>
      </div>
      <figure className="concept-diagram">
        <figcaption>Academic progression by class</figcaption>
        <svg viewBox="0 0 420 124" aria-hidden="true">
          <path className="concept-grid" d="M24 110H396" />
          <path className="concept-guides" d="M74 88V110M210 56V110M346 28V110" />
          <path className="concept-arc" pathLength="1" d="M74 88 C 138 88, 150 56, 210 56 C 270 56, 286 30, 346 28" />
          <circle className="concept-node" cx="74" cy="88" r="6" />
          <circle className="concept-node" cx="210" cy="56" r="6" />
          <circle className="concept-node is-peak" cx="346" cy="28" r="7" />
          <circle className="concept-node-halo" cx="346" cy="28" r="12" />
        </svg>
        <ol className="concept-stages" role="list">
          <li><strong><span>Classes</span> 7–8</strong><span className="sr-only"> — </span><span>Build foundations</span></li>
          <li><strong><span>Classes</span> 9–10</strong><span className="sr-only"> — </span><span>Deepen understanding</span></li>
          <li><strong><span>Classes</span> 11–12</strong><span className="sr-only"> — </span><span>Advance expertise</span></li>
        </ol>
      </figure>
    </div>
    <div className="institute-copy">
      <p className="eyebrow">MATHEMATICS IN FOCUS</p>
      <h2 id="institute-heading">Every class builds on the last.</h2>
      <p>From building strong mathematical foundations in Classes 7–8 to developing deeper understanding in Classes 9–10 and advancing towards senior mathematics in Classes 11–12, Equbal Classes supports a continuous academic journey.</p>
      <p>Established in Kharadi in {business.established}, our mathematics-focused institution brings together subject specialisation and {business.teacher.referenceName}&apos;s {business.teacher.teachingExperienceYears} years of teaching experience.</p>
      <Link className="vector-link" href={programmesPath}>Explore mathematics programmes <span aria-hidden="true">↗</span></Link>
    </div>
  </section>;
}

export function Educator() {
  const { referenceName, background, qualification, teachingExperienceYears } = business.teacher;

  return <section className="educator-band page-pad" id="educator" aria-labelledby="educator-heading" data-reveal>
    <figure className="educator-portrait portrait-frame">
      <div className="educator-image-window" data-image-reveal>
        <Image src="/images/brand/equbal-sir.webp" width={376} height={495}
          sizes="(max-width: 360px) 82vw, (max-width: 820px) 336px, 416px" alt={referenceName} />
      </div>
      <figcaption className="educator-experience"><strong>{teachingExperienceYears} years</strong>{' '}<span>of teaching experience</span></figcaption>
    </figure>
    <div className="educator-copy">
      <p className="eyebrow">Meet your educator</p>
      <h2 id="educator-heading">{referenceName}</h2>
      <p className="teacher-qualification">{background} <span aria-hidden="true">·</span> {qualification}</p>
      <p>{referenceName} teaches mathematics for Classes 7–12 at {business.businessName} in {business.physicalArea}. The focus is on understanding why a method works and applying it to a new problem.</p>
      <div className="review-actions">
        <Link className="button vector-button" href="/about">About Equbal Classes <span aria-hidden="true">↗</span></Link>
        <Link className="vector-link" href="/admissions" data-open-admissions>Enquire Now <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </section>;
}

export function GoogleReviews() {
  const showExcerpts = process.env.EQBAL_DATA_ENV === 'local' || process.env.EQBAL_REVIEW_EXCERPTS_APPROVED === 'true';
  return <section className="review-feature page-pad" aria-labelledby="review-heading" data-reveal>
    <div className="review-header">
      <div>
        <p className="eyebrow">Parent &amp; student reviews</p>
        <h2 id="review-heading">Equbal Classes on Google</h2>
      </div>
      <div className="review-summary-card">
        <a className="vector-link" href={listing} target="_blank" rel="noopener noreferrer">Read Google reviews <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    {showExcerpts && reviews.length > 0 && <ReviewRibbon animated={reviews.length >= 4}>
      {reviews.map(review => (
        <figure key={review.name + review.text} className="review-card">
          <div className="review-card-head">
            <strong className="review-author">{review.name}</strong>
          </div>
          <StarRow rating={review.rating} />
          <blockquote>{review.text}</blockquote>
          <figcaption className="sr-only">{review.name} · {review.rating} out of 5 on Google</figcaption>
        </figure>
      ))}
    </ReviewRibbon>}
  </section>;
}

export function ComparisonFeature() {
  return <section className="comparison-feature page-pad" aria-labelledby="comparison-heading" data-reveal>
    <header className="comparison-feature-heading">
      <div><p className="eyebrow">The Equbal Classes advantage</p><h2 id="comparison-heading">One subject. A deeper focus.</h2></div>
      <p>At Equbal Classes, mathematics is our speciality. We focus on understanding why methods work, explaining the reasoning and learning to approach unfamiliar problems independently.</p>
    </header>
    <ComparisonCard />
  </section>;
}

export function Location() {
  return <section className="location-feature page-pad" aria-labelledby="location-heading" data-reveal>
    <div className="location-copy">
      <p className="eyebrow">Classroom location</p>
      <h2 id="location-heading">Find us in Kharadi.</h2>
      <address>{address}</address>
      <p className="location-phone"><a href={business.phone.href}>{business.phone.display}</a></p>
      <div className="review-actions">
        <a className="button" href={directions} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
        <Link className="vector-link" href="/contact">Visitor details <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
    <div className="location-map-frame">
      <iframe title="Google map of Equbal Classes in Kharadi" src={'https://maps.google.com/maps?q=' + destination + '&output=embed'}
        loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
    </div>
  </section>;
}
