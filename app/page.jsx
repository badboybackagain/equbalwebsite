import Link from 'next/link';
import { Header, Footer } from '@/components/layout/site.jsx';
import { Hero } from '@/components/homepage/hero.jsx';
import { Classroom } from '@/components/homepage/classroom.jsx';
import { ResultsArchive } from '@/components/homepage/results.jsx';
import { Institute, Educator, GoogleReviews, ComparisonFeature } from '@/components/homepage/institute.jsx';
import { Learning } from '@/components/homepage/learning.jsx';
import { NeighbourhoodConnectivity } from '@/components/homepage/neighbourhood.jsx';
import { studentMediaEnabled } from '@/components/homepage/media-server.js';
import { pageMetadata, organizationGraph } from '@/lib/seo/site.js';
import business from '@/docs/business-information.json';
import './homepage-motion.css';

export const metadata = {
  ...pageMetadata('/', 'Maths Tuition in Kharadi, Pune', 'Explore mathematics coaching for Classes 7–12 in Kharadi, view Class 10 results and enquire about Equbal Classes admissions.'),
  title: { absolute: 'Maths Tuition in Kharadi, Pune | Equbal Classes' },
};

function ParentInformation() {
  return <section className="aplus-parents page-pad" id="parents" aria-labelledby="parents-title" data-reveal>
    <div><p className="eyebrow">Parent information</p><h2 id="parents-title">Before you visit.</h2></div>
    <div className="faq-list">
      <details open><summary>Which classes does Equbal Classes teach?</summary><p>Equbal Classes offers mathematics coaching for Classes 7–12. Choose your child’s grade in the programme section.</p></details>
      <details><summary>How do I check fees or availability?</summary><p>Call <a href={business.phone.href}>{business.phone.display}</a> to ask about fees, available classes and when to visit.</p></details>
      <details><summary>Where is Equbal Classes?</summary><p>The classroom is in Kharadi, Pune. Families travelling from Wagholi can use the map and directions. <Link href="/contact#nearby">See visitor information.</Link></p></details>
    </div>
  </section>;
}

function Admissions() {
  return <section className="visit page-pad enquiry-visit" id="visit" aria-labelledby="visit-title" data-reveal>
    <svg className="visit-graphic" viewBox="0 0 960 440" fill="none" aria-hidden="true">
      <path className="visit-graphic-grid" d="M64 72H896M64 146H896M64 220H896M64 294H896M64 368H896M120 36V404M264 36V404M408 36V404M552 36V404M696 36V404M840 36V404" />
      <path className="visit-graphic-line" pathLength="1" d="M64 350C243 350 264 286 408 220S681 91 896 91" />
      <path className="visit-graphic-line visit-graphic-line-alt" pathLength="1" d="M64 382C264 382 273 306 408 294S691 318 896 136" />
      <g className="visit-graphic-nodes"><circle cx="408" cy="220" r="4" /><circle cx="408" cy="294" r="4" /><circle cx="896" cy="91" r="4" /></g>
    </svg>
    <div className="visit-copy"><p className="eyebrow">Admissions</p><h2 id="visit-title">Start the admissions conversation.</h2><p>Ask about your child’s class and board.</p></div>
    <div className="visit-address"><p>{business.businessName}<br />Kharadi, Pune</p><p><Link href="/contact">Classroom directions</Link></p><Link className="button vector-button" href="/admissions" data-open-admissions>Enquire Now <span aria-hidden="true">↗</span></Link><a className="visit-phone" href={business.phone.href}>Call {business.phone.display}</a></div>
  </section>;
}

export default function Home() {
  const showStudentMedia = studentMediaEnabled();
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraph()).replaceAll('<', '\\u003c') }} />
    <Header activePath="/" />
    <main id="main">
      <Hero showStudentMedia={showStudentMedia} />
      <Institute />
      <Learning />
      <Educator />
      <ResultsArchive showStudentMedia={showStudentMedia} showArchiveLink />
      <GoogleReviews />
      <Classroom showStudentMedia={showStudentMedia} />
      <ComparisonFeature />
      <NeighbourhoodConnectivity />
      <ParentInformation />
      <Admissions />
    </main>
    <Footer />
  </>;
}
