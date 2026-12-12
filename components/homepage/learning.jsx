import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge.jsx';
import { buttonVariants } from '@/components/ui/button.jsx';
import { Card } from '@/components/ui/card.jsx';
import { TabGroup } from './tab-group.jsx';
import { programmePath } from '@/lib/seo/routes.js';
import { progression as classes } from '@/lib/content/programmes.js';

const horizontalStep = 90;
const verticalStep = -26;
const points = classes.map((_, index) => [54 + index * horizontalStep, 184 + index * verticalStep]);
const curve = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join('');
const [startX, startY] = points[0];
const [endX] = points.at(-1);

export function Learning() {
  return <section className="learning page-pad" id="learning" aria-labelledby="learning-title" data-reveal>
    <div className="learning-head">
      <p className="eyebrow">Classes 7–12</p>
      <h2 id="learning-title">Start where you are.</h2>
      <p id="board-scope">Explore the mathematical ideas that develop across Classes 7–12.</p>
    </div>
    <TabGroup>
      <ol className="progression-tabs" data-tab-list aria-label="Choose a class">
        {classes.map(([category], index) => {
          const grade = index + 7;
          return <li key={grade} id={`class-${grade}`}>
            <a href={`#class-detail-${grade}`} id={`class-tab-${grade}`} data-tab-for={`class-detail-${grade}`}>
              <span><span className="sr-only">Class </span>{grade}</span>
              <small>{category}</small>
            </a>
          </li>;
        })}
      </ol>
      <Card className="progression-workspace">
        <figure className="progression-plot">
          <figcaption>Mathematical progression</figcaption>
          <svg viewBox="0 0 556 254" aria-hidden="true" focusable="false"
            style={{ '--plot-x-step': `${horizontalStep}px`, '--plot-y-step': `${verticalStep}px` }}>
            <defs>
              <linearGradient id="progression-area" x2="0%" y2="100%">
                <stop stopColor="var(--progression-accent)" stopOpacity=".25" />
                <stop offset="1" stopColor="var(--progression-accent)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="progression-grid" d="M30 40h496M30 84h496M30 128h496M30 172h496M30 216h496" />
            {points.map(([x]) => <path key={x} className="progression-grid" d={`M${x} 25v191`} />)}
            <path fill="url(#progression-area)" d={`${curve}V216H${startX}Z`} />
            <path className="progression-guide" d={`M${startX} 25v191`} />
            <path className="progression-line" d={curve} />
            <path className="progression-trace" d={curve} pathLength="1" />
            {points.map(([x, y], index) => <g key={x} data-tab-marker="">
              <circle cx={x} cy={y} r="5" />
              <text x={x} y="242" textAnchor="middle">{index + 7}</text>
            </g>)}
            <g className="progression-active-marker">
              <circle cx={startX} cy={startY} r="15" />
              <circle cx={startX} cy={startY} r="7" />
            </g>
            <path className="progression-axis" d={`M30 25v191H${endX + 22}`} />
          </svg>
        </figure>
        <div className="progression-details">
          {classes.map(([, title, description], index) => {
            const grade = index + 7;
            return <article key={grade} id={`class-detail-${grade}`}>
              <Badge variant="outline" className="progression-grade">Class {grade}</Badge>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="progression-actions">
                <Link className={buttonVariants({ variant: 'outline', size: 'lg', className: 'progression-explore' })}
                  href={programmePath(grade)} prefetch={false}>
                  Explore Class {grade}<ArrowRight aria-hidden="true" />
                </Link>
                <Link className={buttonVariants({ size: 'lg', className: 'progression-enquire' })}
                  href={`/admissions?grade=${grade}${grade === 7 ? '&from=class-7' : ''}`} prefetch={false}
                  data-open-admissions data-ask-grade={grade}>
                  Enquire about Class {grade}<ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>;
          })}
        </div>
      </Card>
    </TabGroup>
  </section>;
}
