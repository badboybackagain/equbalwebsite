import Link from 'next/link';
import { ArrowUpRight, BookOpen, Calculator, ChartColumn, ChevronRight, Info, MapPin } from 'lucide-react';
import business from '@/docs/business-information.json';
import { AdmissionsDialog } from './admissions-dialog.jsx';
import { MobileNavigation } from './mobile-navigation.jsx';
import { cbsePath, classSevenPath, icsePath, programmePath, programmesPath } from '@/lib/seo/routes.js';

export function ClassRangeText({ children }) {
  return children.split(/(\d+–\d+)/).map((part, index) =>
    index % 2 ? <span key={index} style={{ whiteSpace: 'nowrap' }}>{part}</span> : part
  );
}

const sections = [
  ['Maths classes', programmesPath, Calculator],
  ['Results', '/results', ChartColumn],
  ['Journal', '/journal', BookOpen],
  ['About Us', '/about', Info],
  ['Contact Us', '/contact', MapPin],
];
const mathsRoutes = new Set([cbsePath, icsePath, ...business.classes.map(programmePath)]);
const mapQuery = encodeURIComponent(`${business.businessName}, ${business.address.streetAddress}, ${business.address.addressLocality}, ${business.address.addressRegion} ${business.address.postalCode}`);

function PrimaryLinks({ activePath }) {
  let sectionPath = activePath;
  if (mathsRoutes.has(activePath)) sectionPath = programmesPath;
  else if (activePath?.startsWith('/journal/')) sectionPath = '/journal';

  return sections.map(([label, path, Icon]) => <Link key={path} href={path} aria-current={activePath === path ? 'page' : sectionPath === path ? 'location' : undefined}>
    <Icon className="primary-link-icon" size={17} strokeWidth={1.65} aria-hidden="true" />
    <span>{label}</span>
    <ChevronRight className="primary-link-arrow" size={16} aria-hidden="true" />
  </Link>);
}

export function Header({ activePath }) {
  const classSeven = activePath === classSevenPath;
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-head">
      <div className="site-head-inner">
        <Link className="brand" href="/" aria-current={activePath === '/' ? 'page' : undefined}>
          <span className="brand-mark">
            {/* eslint-disable-next-line @next/next/no-img-element -- Authentic client crest; local responsive derivatives. */}
            <img src="/images/brand/equbal-classes-crest-76.webp" srcSet="/images/brand/equbal-classes-crest-76.webp 76w, /images/brand/equbal-classes-crest-152.webp 152w" sizes="(max-width: 440px) 30px, 40px" width="40" height="40" alt="" />
          </span>
          <span>{business.businessName}<small>Est. {business.established} · {business.physicalArea}</small></span>
        </Link>
        <nav className="desktop-primary-nav" aria-label="Primary"><PrimaryLinks activePath={activePath} /></nav>
        <Link className="header-action" href={classSeven ? '/admissions?grade=7&from=class-7' : '/admissions'} data-open-admissions data-ask-grade={classSeven ? '7' : undefined}>
          Enquire Now <span className="header-action-arrow" aria-hidden="true"><ArrowUpRight size={17} strokeWidth={1.8} /></span>
        </Link>
        <MobileNavigation><PrimaryLinks activePath={activePath} /></MobileNavigation>
      </div>
    </header>
    <AdmissionsDialog />
  </>;
}

export function Footer() {
  return <footer className="review-footer contact-footer">
    <div className="footer-brand">
      {/* eslint-disable-next-line @next/next/no-img-element -- Authentic client crest; local responsive derivatives. */}
      <img src="/images/brand/equbal-classes-crest-76.webp" srcSet="/images/brand/equbal-classes-crest-76.webp 76w, /images/brand/equbal-classes-crest-152.webp 152w" sizes="60px" width="52" height="52" loading="lazy" decoding="async" alt="" />
      <div>
        <strong>{business.businessName}</strong>
        <span className="footer-tagline">Mathematics · Classes 7–12 · Kharadi, Pune</span>
        <a className="footer-phone" href={business.phone.href}>{business.phone.display}</a>
      </div>
    </div>
    <div className="footer-address-map">
      <address>{business.address.streetAddress}, {business.address.addressLocality}, {business.address.addressRegion} {business.address.postalCode}</address>
      <div className="footer-map">
        <iframe title="Map to Equbal Classes in Kharadi, Pune" src={'https://www.google.com/maps?q=' + mapQuery + '&output=embed'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <a className="footer-directions" href={business.googleBusinessProfile.ownerSuppliedUrl} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
    </div>
    <div className="footer-bottom">
      <nav aria-label="Footer" className="footer-links"><Link href={programmesPath}>Maths classes</Link><Link href={classSevenPath}>Class 7</Link><Link href="/about">About</Link><Link href="/results">Results</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link></nav>
      <p className="footer-credit">Developed by <a href="https://nirosha.org">Team Nirosha</a></p>
    </div>
  </footer>;
}
