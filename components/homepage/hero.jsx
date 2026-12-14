import Link from 'next/link';
import { Carousel } from './carousel.jsx';
import { privateMedia } from './media.js';
import { programmePath, programmesPath } from '@/lib/seo/routes.js';

const chapters = [
  { key: 'curiosity', label: 'The classroom', caption: 'Mathematics in the Kharadi classroom', stem: 'classroom-wide', widths: [384, 640, 768, 1280], height: 960, alt: 'Students working in notebooks at Equbal Classes' },
  { key: 'practice', label: 'Working through a problem', caption: 'A moment from the Equbal Classes classroom film', stem: 'classroom-hero-poster', widths: [512, 1024], height: 576, alt: 'Students at their desks in a still from the classroom film' },
  { key: 'community', label: 'The Equbal community', caption: 'The Equbal Classes community', stem: 'equbal-community', widths: [800, 1600], height: 1200, alt: 'The Equbal Classes community gathered for a photograph' },
];

export function Hero({ showStudentMedia }) {
  return <section className="photo-hero brand-hero page-pad" aria-labelledby="hero-title">
    <svg className="hero-construction" viewBox="0 0 1440 680" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <path d="M40 138h286m-226-63v319m-49-91h183m920 37h234m-65-225v340m-140-227h203" />
      <path className="hero-construction-curve" d="M-25 379C125 379 165 214 314 214m837 139c127 0 145-190 310-190" />
      <circle cx="100" cy="303" r="4" /><circle cx="1323" cy="228" r="4" />
      <circle cx="1323" cy="228" r="23" />
    </svg>
    <div className="brand-hero-grid">
      <div className="brand-hero-copy">
        <p className="eyebrow brand-hero-label">Equbal Classes <span>Est. 2015</span> <span>Kharadi, Pune</span></p>
        <h1 id="hero-title" aria-label="Understand the maths. Build the reasoning.">
          <span className="hero-line-mask" aria-hidden="true"><span className="hero-line-inner">Understand the maths.</span></span>
          <span className="hero-line-mask" aria-hidden="true"><span className="hero-line-inner"><em>Build the <span className="hero-emphasis">reasoning.</span></em></span></span>
        </h1>
        <p className="brand-hero-deck">Dedicated maths tuition for Classes 7–12 in Kharadi, Pune, led by Equbal Sir.</p>
        <div className="review-actions">
          <Link className="button vector-button" href="/admissions" data-open-admissions>Enquire Now <span aria-hidden="true">↗</span></Link>
          <Link className="vector-link" href={programmesPath}>Explore classes <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="brand-grade-line">
          <span>Mathematics programmes · Classes 7–12</span>
          <div>{[7, 8, 9, 10, 11, 12].map(grade => (
            <Link key={grade} href={programmePath(grade)} prefetch={false} aria-label={`Explore Class ${grade} maths tuition`}>{grade}</Link>
          ))}</div>
        </div>
      </div>
      <div className="brand-media" data-image-reveal>
        {showStudentMedia ? <Carousel chapters={chapters.map(({ key, label }) => ({ key, label }))}>
          {chapters.map(({ key, caption, stem, widths, height, alt }, index) => {
            const photo = width => privateMedia(stem + '-' + width + '.webp');
            return <article key={key} className="banner-slide" id={'banner-' + key} data-slide={key}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Release-gated responsive classroom photos. */}
              <img className="banner-image" src={photo(widths[0])} srcSet={widths.map(width => photo(width) + ' ' + width + 'w').join(', ')}
                sizes="(max-width: 960px) 92vw, 50vw" width={widths.at(-1)} height={height}
                fetchPriority={index === 0 ? 'high' : 'low'} loading={index === 0 ? undefined : 'lazy'}
                decoding={index === 0 ? undefined : 'async'} alt={alt} />
              <h2 className="banner-credit">{caption}</h2>
            </article>;
          })}
        </Carousel> : <svg className="brand-hero-plot" viewBox="0 0 640 480" aria-hidden="true">
          <path className="plot-grid" d="M80 40v400M160 40v400M240 40v400M320 40v400M400 40v400M480 40v400M560 40v400M40 80h560M40 160h560M40 240h560M40 320h560M40 400h560" />
          <path d="M42 400h554M80 440V42" /><path className="plot-trace" d="M80 400Q255 390 400 240T575 65" />
          <path strokeDasharray="5 6" d="M400 400V240H80" /><circle cx="400" cy="240" r="8" />
        </svg>}
      </div>
    </div>
  </section>;
}
