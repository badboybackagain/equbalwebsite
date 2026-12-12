'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import ArticleArtwork from '@/components/journal/article-artwork.jsx';

const collections = [
  ['All writing', 'all'],
  ['For families', 'parents'],
  ['Study planning', 'planning'],
  ['Mathematical thinking', 'thinking'],
  ['Beyond the classroom', 'beyond'],
];

export function Blog04({ articles, categories }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const [collection, setCollection] = useState('all');
  const featured = articles.find((article) => article.featured) || articles[0];
  const searching = query.trim().length > 0;
  const choosingTopic = category !== 'All topics' || collection !== 'all';

  const visible = useMemo(() => articles.filter((article) => {
    const matchesQuery = `${article.title} ${article.description} ${article.category} ${article.searchTerms || ''}`
      .toLowerCase().includes(query.trim().toLowerCase());
    const matchesCategory = category === 'All topics' || article.category === category;
    const matchesCollection = collection === 'all' || article.collection === collection;
    const showFeatured = article.slug !== featured?.slug || searching || choosingTopic;
    return matchesQuery && matchesCategory && matchesCollection && showFeatured;
  }), [articles, category, choosingTopic, collection, featured?.slug, query, searching]);

  return (
    <section className="journal-discovery" aria-label="Explore the Journal">
      {featured && (
        <Card className="journal-feature-card">
          <Link className="journal-feature-art-link" href={`/journal/${featured.slug}`} aria-label={`Read ${featured.title}`}>
            <ArticleArtwork visual={featured.visual} title={featured.title} compact />
            <span className="journal-feature-index">01 <span aria-hidden="true">/</span> Featured</span>
          </Link>
          <div className="journal-feature-copy">
            <Badge variant="outline">{featured.category}</Badge>
            <p className="eyebrow">A parent’s perspective</p>
            <h2><Link href={`/journal/${featured.slug}`}>{featured.title}</Link></h2>
            <p>{featured.description}</p>
            <Link className="journal-arrow-link" href={`/journal/${featured.slug}`}>Read the guide <ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
        </Card>
      )}

      <div className="journal-explore-head">
        <div>
          <p className="eyebrow">The reading room</p>
          <h2>Find a useful next question.</h2>
        </div>
        <p>Browse parent guides, study plans and mathematical ideas. Each article has a different job to do.</p>
      </div>

      <div className="journal-collection-tabs" role="group" aria-label="Choose an article collection">
        {collections.map(([label, value]) => (
          <Button key={value} type="button" size="sm" variant={collection === value ? 'default' : 'ghost'} aria-pressed={collection === value} onClick={() => setCollection(value)}>
            {label}
          </Button>
        ))}
      </div>

      <div className="journal-filter-bar">
        <label className="journal-search">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden="true" size={17} />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a topic, grade or question" />
        </label>
        <label className="journal-topic-filter">
          <span className="sr-only">Filter by topic</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All topics</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>

      <div className="journal-feed-heading">
        <p className="eyebrow">Current collection</p>
        <p className="journal-result-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'article' : 'articles'}</p>
      </div>

      {visible.length > 0 ? (
        <div className="journal-feed">
          {visible.map((article, index) => (
            <article className="journal-feed-row" key={article.slug}>
              <span className="journal-feed-number">{String(index + 1).padStart(2, '0')}</span>
              <Link className="journal-feed-art" href={`/journal/${article.slug}`} aria-label={`Read ${article.title}`}>
                <ArticleArtwork visual={article.visual} title={article.title} compact />
              </Link>
              <div className="journal-feed-copy">
                <p className="eyebrow">{article.category} <span aria-hidden="true">·</span> {article.format}</p>
                <h3><Link href={`/journal/${article.slug}`}>{article.title}</Link></h3>
                <p>{article.description}</p>
              </div>
              <Link className="journal-feed-open" href={`/journal/${article.slug}`} aria-label={`Read ${article.title}`}><ArrowUpRight aria-hidden="true" size={19} /></Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="journal-empty-state"><p>No article matches that search yet.</p><Button type="button" variant="outline" onClick={() => { setQuery(''); setCategory('All topics'); setCollection('all'); }}>Clear filters</Button></div>
      )}
    </section>
  );
}

export default Blog04;
