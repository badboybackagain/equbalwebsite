import Link from 'next/link';
import { admissionsFormPath } from '@/lib/seo/routes.js';
import { Film } from './film.jsx';
import { privateMedia } from './media.js';

export function Classroom({ showStudentMedia }) {
  return <section className="classroom page-pad" id="classroom" aria-labelledby="classroom-title" data-reveal>
    <div className="a-story-caption">
      <p className="eyebrow">The classroom</p>
      <h2 id="classroom-title">Where questions<br />take shape.</h2>
      <p>{showStudentMedia ? 'Take a closer look at students working in class at Equbal Classes.' : 'Ask about maths classes in the Kharadi classroom.'}</p>
      <Link className="study-entry vector-link" href={admissionsFormPath}>Enquire about classes <span aria-hidden="true">↗</span></Link>
    </div>
    {showStudentMedia && <div className="classroom-media-pair">
      <div className="classroom-film-wrap" data-image-reveal>
        <Film video={privateMedia('classroom-study-clip.webm')} poster={privateMedia('classroom-study-clip-poster.webp')}
          width={432} height={768} duration="0:08" />
      </div>
      <figure className="study-photo-reveal classroom-wide-frame" data-image-reveal>
        {/* eslint-disable-next-line @next/next/no-img-element -- Responsive derivative URLs are served by a release-gated route. */}
        <img src={privateMedia('classroom-wide-1280.webp')} srcSet={`${privateMedia('classroom-wide-640.webp')} 640w, ${privateMedia('classroom-wide-1280.webp')} 1280w`} sizes="(max-width: 760px) 92vw, 34vw" width="1280" height="960" alt="Students seated by large classroom windows writing in their notebooks" loading="lazy" decoding="async" />
        <figcaption>Classroom photograph from the collection at Equbal Classes</figcaption>
      </figure>
    </div>}
  </section>;
}
