import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer, Header } from '@/components/layout/site.jsx';
import ArticleArtwork from '@/components/journal/article-artwork.jsx';
import { Faq01 } from '@/components/shadcn-space/blocks/faq-01/faq.jsx';
import RampExplorer from '@/components/journal/ramp-explorer.jsx';
import ReadingProgress from '@/components/journal/reading-progress.jsx';
import { articles } from '@/lib/content/journal.js';
import { business, canonical, pageMetadata } from '@/lib/seo/site.js';

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { robots: { index: false, follow: false } };
  const title = article.seoTitle || article.title;
  const metadata = pageMetadata(`/journal/${article.slug}`, title, article.metaDescription || article.description);
  return {
    ...metadata,
    title: { absolute: title },
    openGraph: { ...metadata.openGraph, title, type: 'article' },
  };
}

function readingMinutes(article) {
  const visibleBody = [
    article.title,
    article.heroDescription,
    article.readingNote,
    article.introduction,
    article.sections,
    article.faqs,
    article.keyIdea,
    article.sources?.map(({ title, note }) => [title, note]),
  ];
  const collectText = (value) => {
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value.map(collectText).join(' ');
    if (value && typeof value === 'object') {
      return Object.entries(value)
        .filter(([key]) => !['type', 'url'].includes(key))
        .map(([, child]) => collectText(child))
        .join(' ');
    }
    return '';
  };
  const words = collectText(visibleBody).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 210));
}

function inlineCopy(text) {
  return String(text || '').split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\((\/(?!\/)[a-z0-9/-]+|tel:\+\d+)\)$/);
    return link ? <Link key={index} href={link[2]} className="underline underline-offset-4">{link[1]}</Link> : part;
  });
}

function ArticleBlock({ block }) {
  if (block.type === 'checklist') return (
    <section className="journal-block journal-checklist">
      <h2>{block.title}</h2>
      <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>
  );
  if (block.type === 'timeline') return (
    <section className="journal-block journal-timeline">
      <h2>{block.title}</h2>
      <ol>{block.items.map((item, index) => <li key={item.label}><span className="journal-timeline-index">{String(index + 1).padStart(2, '0')}</span><div><h3>{item.label}</h3><p>{item.text}</p></div></li>)}</ol>
    </section>
  );
  if (block.type === 'table') return (
    <div className="journal-block journal-table-scroll" role="region" aria-label={block.caption} tabIndex="0">
      <table className="journal-example">
        <caption>{block.caption}</caption>
        <thead><tr>{block.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{block.rows.map(([label, ...cells]) => <tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((cell, index) => <td key={block.headers[index + 1]}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  );
  if (block.type === 'exercise') return (
    <section className="journal-block journal-exercise">
      <h2>{block.title}</h2>
      <p>{block.prompt}</p>
      <details><summary>Show the reasoning</summary><p>{block.answer}</p></details>
    </section>
  );
  if (block.type === 'worked-example') return (
    <section className="journal-block journal-worked-example">
      <h2>{block.title}</h2>
      <ol>{block.steps.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>
    </section>
  );
  if (block.type === 'ramp-explorer') return (
    <section className="journal-block journal-interactive"><h2>{block.title}</h2><RampExplorer rise={block.rise} /></section>
  );
  if (block.type === 'insight' || block.type === 'notice') return (
    <aside className={`journal-block journal-insight journal-insight-${block.type}`}><p className="eyebrow">{block.type === 'notice' ? 'Keep in view' : 'Key idea'}</p><h2>{block.title}</h2><p>{block.text}</p></aside>
  );
  return null;
}

function SectionId({ heading }) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default async function Article({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = (article.related || [])
    .map((relatedSlug) => articles.find((item) => item.slug === relatedSlug))
    .filter(Boolean);
  const minutes = readingMinutes(article);
  const sources = article.sources || (article.source ? [{ title: article.source[0], url: article.source[1] }] : []);
  const sectionIds = article.sections.map(({ heading }) => SectionId({ heading }));
  const faqId = SectionId({ heading: 'Frequently asked questions' });
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    mainEntityOfPage: canonical(`/journal/${slug}`),
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt || article.publishedAt,
    author: { '@type': 'EducationalOrganization', name: business.businessName, '@id': canonical('/#school') },
    articleSection: article.category,
    inLanguage: 'en-IN',
    publisher: { '@type': 'EducationalOrganization', name: business.businessName, '@id': canonical('/#school') },
    ...(article.image ? { image: canonical(article.image) } : {}),
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonical('/') },
      { '@type': 'ListItem', position: 2, name: 'The Equbal Journal', item: canonical('/journal') },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonical(`/journal/${slug}`) },
    ],
  };

  return <>
    <Header activePath={`/journal/${slug}`} />
    <ReadingProgress />
    <main id="main" className="journal-body page-pad">
      <article className="journal-article" data-journal-article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replaceAll('<', '\\u003c') }} />
        <nav className="journal-article-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/journal">The Equbal Journal</Link><span aria-hidden="true">/</span><span aria-current="page">{article.category}</span>
        </nav>

        <header className="journal-article-hero" data-visual={article.visual}>
          <div className="journal-article-hero-copy">
            <p className="eyebrow">The Equbal Journal <span aria-hidden="true">/</span> {article.category}</p>
            <h1>{article.title}</h1>
            <p className="journal-article-deck">{inlineCopy(article.heroDescription || article.description)}</p>
            <p className="journal-article-meta">
              <span>{article.format}</span><span aria-hidden="true">·</span>
              {article.publishedAt && article.author && <><span>{article.author}{article.reviewer && ` · Reviewed by ${article.reviewer}`}</span><span aria-hidden="true">·</span><time dateTime={article.publishedAt}>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'long' }).format(new Date(article.publishedAt))}</time><span aria-hidden="true">·</span></>}
              <span>{minutes} min read</span>
            </p>
            <p className="journal-article-meta"><strong>{business.businessName}</strong><span>Educational Journal</span></p>
          </div>
          <ArticleArtwork visual={article.visual} title={article.title} compact />
        </header>

        <div className="journal-article-layout">
          <aside className="journal-article-rail">
            <nav className="journal-toc" aria-label="In this article">
              <p className="eyebrow">On this page</p>
              <ol>
                {article.sections.map(({ heading }, index) => <li key={heading}><a href={`#${sectionIds[index]}`}>{heading}</a></li>)}
                {article.faqs?.length > 0 && <li><a href={`#${faqId}`}>Frequently asked questions</a></li>}
              </ol>
              <a className="journal-rail-top" href="#main">Back to top ↑</a>
            </nav>
          </aside>

          <div className="journal-reading-column">
            <div className="journal-opening-note"><span>Reading note</span><p>{inlineCopy(article.readingNote || article.description)}</p></div>
            {article.introduction?.length > 0 && <section className="journal-prose-section" aria-label="Article introduction">
              <p className="journal-section-number" aria-hidden="true"></p>
              <div>{article.introduction.map((paragraph, index) => <p key={index}>{inlineCopy(paragraph)}</p>)}</div>
            </section>}
            {article.sections.map(({ heading, content }, index) => (
              <section className="journal-prose-section" key={heading} id={sectionIds[index]}>
                <p className="journal-section-number">{String(index + 1).padStart(2, '0')}</p>
                <div>
                  <h2>{heading}</h2>
                  {content.map((item, itemIndex) => {
                    if (item.type === 'paragraph') return <p key={itemIndex}>{inlineCopy(item.text)}</p>;
                    if (item.type === 'bullet-list') return <ul key={itemIndex}>{item.items.map((text) => <li key={text}>{inlineCopy(text)}</li>)}</ul>;
                    if (item.type === 'numbered-list') return <ol key={itemIndex}>{item.items.map((text) => <li key={text}>{inlineCopy(text)}</li>)}</ol>;
                    return <ArticleBlock key={`${item.type}-${itemIndex}`} block={item} />;
                  })}
                </div>
              </section>
            ))}
            {article.faqs?.length > 0 && <section className="journal-prose-section" id={faqId}>
              <p className="journal-section-number">FAQ</p>
              <div>
                <h2>Frequently asked questions</h2>
                <Faq01 faqs={article.faqs} />
              </div>
            </section>}
            {article.keyIdea && <ArticleBlock block={article.keyIdea} />}

            {sources.length > 0 && <section className="journal-source" aria-labelledby="journal-source-heading">
              <h2 id="journal-source-heading">Sources and further reading</h2>
              <ul>{sources.map((source) => <li key={source.url || source.title}>{source.url
                ? <a href={source.url} target={source.url.startsWith('/') ? undefined : '_blank'} rel={source.url.startsWith('/') ? undefined : 'noreferrer'}>{inlineCopy(source.title)} <span aria-hidden="true">↗</span></a>
                : inlineCopy(source.title)}{source.note && <p>{inlineCopy(source.note)}</p>}</li>)}</ul>
            </section>}

            <aside className="journal-article-cta">
              <h2>{inlineCopy(article.ctaTitle)}</h2><p>{inlineCopy(article.ctaText)}</p>
              <Link className="button" href={article.programme} data-open-admissions={article.enquiryGrade ? true : undefined} data-ask-grade={article.enquiryGrade}>{article.ctaLabel} <span aria-hidden="true">↗</span></Link>
            </aside>

            {related.length > 0 && <nav className="journal-related" aria-label="Related reading">
              <p className="eyebrow">Related reading</p><div>{related.map((item) => <Link key={item.slug} href={`/journal/${item.slug}`}><span>{item.category}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span></Link>)}</div>
            </nav>}
          </div>
        </div>
      </article>
    </main>
    <Footer />
  </>;
}
