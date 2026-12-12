import Link from 'next/link';
import { Footer, Header } from '@/components/layout/site.jsx';
import { categories, journalLanding, visibleArticles } from '@/lib/content/journal.js';
import { indexable, pageMetadata } from '@/lib/seo/site.js';
import JournalBrowser from '@/components/journal/journal-browser.jsx';

const journalMetadata = pageMetadata('/journal', journalLanding.seoTitle, journalLanding.metaDescription);
export const metadata = {
  ...journalMetadata,
  title: { absolute: journalLanding.seoTitle },
  openGraph: { ...journalMetadata.openGraph, title: journalLanding.seoTitle },
  ...(indexable && !visibleArticles.some(article => article.publishedAt) && { robots: { index: false, follow: true } }),
};

export default function Journal() {
  return <><Header activePath="/journal" /><main id="main" className="journal-body page-pad">
    <header className="journal-mast">
      <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Journal</span></nav>
      <div className="journal-mast-copy">
        <p className="eyebrow">{journalLanding.publicationLabel}</p>
        <h1><span>Mathematics,</span><span> in context.</span></h1>
        <p>{journalLanding.description}</p>
      </div>
      <div className="journal-mast-note"><p>{journalLanding.audienceNote}</p></div>
      <span className="journal-edition">Kharadi · Pune · India</span>
    </header>
    <JournalBrowser articles={visibleArticles} categories={categories} />
    <aside className="journal-publisher"><p className="eyebrow">Mathematics coaching in Kharadi</p><h2>{journalLanding.enquiryHeading}</h2><p>{journalLanding.enquiryCopy}</p><Link className="button" href={journalLanding.ctaRoute}>{journalLanding.ctaLabel} <span aria-hidden="true">↗</span></Link></aside>
  </main><Footer /></>;
}
