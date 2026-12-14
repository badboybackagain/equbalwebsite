import Link from 'next/link';
import business from '@/docs/business-information.json';

import { boardsForGrade } from '@/lib/enquiry-boards.js';

export function ProgrammeInstitute({ grade }) {
  return <section className="programme-section programme-institute page-pad" aria-labelledby="programme-institute-heading" data-reveal>
    <div className="programme-section-title">
      <h2 id="programme-institute-heading">About {business.businessName}</h2>
      <p>{business.businessName} has focused on mathematics in {business.physicalArea}, {business.address.addressLocality} since {business.established}.</p>
      <p>Class {grade} maths covers {boardsForGrade(grade).join(', ')}.{grade >= 11 && ' Share your subject name to check course availability.'}</p>
      <div className="review-actions">
        <Link className="vector-link" href="/about">More about the institute <span aria-hidden="true">↗</span></Link>
        <a className="vector-link" href={business.googleBusinessProfile.ownerSuppliedUrl}>Read Google reviews <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <dl className="programme-institute-facts">
      <div className="programme-institute-stat">
        <dt>Class levels</dt>
        <dd>{business.classes[0]}–{business.classes.at(-1)}</dd>
      </div>
      <div className="programme-institute-stat programme-institute-batch">
        <dt>Students per batch</dt>
        <dd><span>Up to</span>{' '}{business.academicSupport.maximumBatchSize}</dd>
      </div>
      <div className="programme-institute-assessments">
        <dt>Assessment formats</dt>
        <dd>
          <ul role="list">
            {business.academicSupport.assessments.map(format => <li key={format}>{format}</li>)}
          </ul>
          <p>Sunday extra classes run from 10 AM to 2 PM for all grades.</p>
        </dd>
      </div>
    </dl>
  </section>;
}
