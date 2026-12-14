import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ClassRangeText, Header, Footer } from '@/components/layout/site.jsx';
import { AdmissionsPage } from '@/components/admissions/admissions-page.jsx';
import { AboutPage } from '@/components/about/about-page.jsx';
import { ContactPage } from '@/components/contact/contact-page.jsx';
import { ResultsPage } from '@/components/results/results-page.jsx';
import { studentMediaEnabled } from '@/components/homepage/media-server.js';
import { ClassSeven, ClassSevenHero } from '@/components/programmes/class-seven.jsx';
import { GradeEnquiry, GradeProgramme } from '@/components/programmes/grade-programme.jsx';
import { classSevenPath, programmePath, programmesPath, excludedMarketingPaths } from '@/lib/seo/routes.js';
import { pages } from '@/lib/content/pages.js';
import { business, canonical, indexable, pageMetadata } from '@/lib/seo/site.js';
import { gradeProgrammes } from '@/lib/content/grade-programmes.js';
import './public-pages.css';

export function generateStaticParams() {
  return Object.keys(pages).map(path => ({ path: path.slice(1).split('/') }));
}

export async function generateMetadata({ params }) {
  const route = `/${(await params).path.join('/')}`;
  const content = pages[route];
  if (!content) return {};
  const metadata = pageMetadata(route, content.seoTitle ?? content.title, content.description);
  return indexable && excludedMarketingPaths.has(route)
    ? { ...metadata, robots: { index: false, follow: true } } : metadata;
}

export default async function PublicPage({ params, searchParams }) {
  const route = `/${(await params).path.join('/')}`;
  const page = pages[route];
  if (!page) notFound();
  const isAbout = route === '/about';
  const isAdmissions = route === '/admissions';
  const isResults = route === '/results';
  const isClassSeven = route === classSevenPath;
  const isContact = route === '/contact';
  const parent = isClassSeven || page.grade ? [programmesPath, 'Maths classes'] : route.startsWith('/resources/') ? ['/resources', 'Resources'] : null;
  const crumbs = [['/', 'Home'], ...(parent ? [parent] : []), [route, isClassSeven ? 'Class 7 Maths Tuition' : page.title]];
  const breadcrumb = <nav aria-label="Breadcrumb">
    <ol>{crumbs.map(([url, name], index) => <li key={url}>{index === crumbs.length - 1 ? <span aria-current="page">{name}</span> : <Link href={url}>{name}</Link>}</li>)}</ol>
  </nav>;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([url, name], index) => ({ '@type': 'ListItem', position: index + 1, name, item: canonical(url) })),
  };
  const grade = isAdmissions ? (await searchParams).grade : undefined;
  return <>
    <Header activePath={route} />
    <main id="main" className="public-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
      {isAbout ? <AboutPage content={page} breadcrumb={breadcrumb} showStudentMedia={studentMediaEnabled()} /> : isAdmissions ? <AdmissionsPage content={page} breadcrumb={breadcrumb} grade={grade} /> : isResults ? <ResultsPage content={page} breadcrumb={breadcrumb} showStudentMedia={studentMediaEnabled()} /> : isContact ? <ContactPage content={page} breadcrumb={breadcrumb} /> : isClassSeven ? <ClassSevenHero title={page.title} breadcrumb={breadcrumb} /> : page.programme ? <ClassSevenHero title={page.title} grade={page.grade} description={page.description} breadcrumb={breadcrumb} /> : <header className="public-masthead page-pad" data-programmes={route === programmesPath || undefined}>
        {breadcrumb}
        <p className="eyebrow">{page.label}</p>
        <h1><ClassRangeText>{page.title}</ClassRangeText></h1>
        <p><ClassRangeText>{page.description}</ClassRangeText></p>
        {page.grade && <div className="review-actions"><GradeEnquiry grade={page.grade} /></div>}
      </header>}
      {isClassSeven ? <ClassSeven /> : page.programme ? <GradeProgramme grade={page.grade} programme={page.programme} links={page.links} /> : !isContact && !isAbout && !isAdmissions && !isResults && <div className="public-body page-pad">
        {page.sections?.map(([heading, text, id]) => <section key={heading} id={id}><h2>{heading}</h2><p>{text}</p></section>)}
        {route === programmesPath && <section aria-labelledby="choose-grade">
          <h2 id="choose-grade">Choose a class</h2>
          <ol className="programme-directory">
            {business.classes.map(item => <li key={item}><Link href={programmePath(item)}>
              <strong>Class {item}</strong><span>{gradeProgrammes[item]?.focus ?? 'Build foundations for algebra and geometry.'}</span>
            </Link></li>)}
          </ol>
        </section>}
        {page.source && <p><a href={page.source[1]}>{page.source[0]}</a></p>}
        {page.source && <Link className="button vector-button" href="/admissions" data-open-admissions>Enquire Now <span aria-hidden="true">↗</span></Link>}
        <nav className="public-related" aria-label="Related pages">{page.links.map(([name, href]) => <Link key={href} href={href}>{name} <span aria-hidden="true">↗</span></Link>)}</nav>
      </div>}
    </main>
    <Footer />
  </>;
}
