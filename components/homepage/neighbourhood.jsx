'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useInView } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import areas from '@/lib/content/nearby-areas.json';
import { classroomDirections } from '@/lib/maps.js';

// Diagram positions are illustrative and independent of Maps origins.
const pins = [[350, 64], [100, 89], [90, 198], [161, 296], [344, 251]];
const centre = [222, 170];
const pinPath = 'M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z';

export function NeighbourhoodConnectivity() {
  const [selected, setSelected] = useState(0);
  const diagram = useRef(null);
  const inView = useInView(diagram, { once: true, amount: 0.25 });
  const area = areas[selected];
  const [activeX, activeY] = pins[selected];

  return <section className="neighbourhood page-pad" id="nearby" aria-labelledby="nearby-title">
    <header className="neighbourhood-heading" data-reveal>
      <p className="eyebrow">Mathematics coaching · Kharadi & nearby areas</p>
      <h2 id="nearby-title">One classroom. Connected to East Pune.</h2>
      <p>Visit Equbal Classes for maths tuition in Kharadi, opposite Forest County near EON Free Zone. Explore directions from your neighbourhood.</p>
    </header>
    <div className="neighbourhood-grid">
      <figure ref={diagram} className="neighbourhood-map" data-entered={inView || undefined}>
        <svg viewBox="0 0 444 336" aria-hidden="true">
          {[65, 102, 145].map(radius => <circle key={radius} className="neighbourhood-ring" cx={centre[0]} cy={centre[1]} r={radius} />)}
          {pins.map(([x, y], index) => <path key={areas[index].id} className="neighbourhood-connection" pathLength="1" style={{ '--pin-order': index }} d={`M${x} ${y}L${centre.join(' ')}`} />)}
          <path key={area.id} className="neighbourhood-route" pathLength="1" d={`M${activeX} ${activeY}L${centre.join(' ')}`} />
          <g className="neighbourhood-destination" transform={`translate(${centre.join(' ')})`}>
            <circle r="55" />
            <g transform="translate(-12 -39)"><path d={pinPath} /><circle cx="12" cy="10" r="2.5" /></g>
            <text y="-1" className="neighbourhood-name">Equbal</text><text y="17" className="neighbourhood-name">Classes</text>
            <text y="36" className="neighbourhood-city">Kharadi</text>
          </g>
          {pins.map(([x, y], index) => <g key={areas[index].id} className="neighbourhood-pin" data-active={selected === index} transform={`translate(${x} ${y})`} style={{ '--pin-order': index }}>
            <circle r="12" /><path d={pinPath} transform="translate(-7 -7) scale(.58)" />
            <text y={index === 1 ? -21 : 34}>{areas[index].name}</text>
          </g>)}
        </svg>
        <figcaption>Schematic of nearby areas. Use Google Maps for road directions.</figcaption>
      </figure>
      <div className="neighbourhood-controls">
        <fieldset>
          <legend>Choose your starting area</legend>
          <div className="neighbourhood-options">
            {areas.map(({ id, name, origin }, index) => <a
              key={id} href={classroomDirections(origin)} aria-current={selected === index ? 'true' : undefined}
              onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setSelected(index);
              }}>
              <MapPin size={15} aria-hidden="true" />{name}
            </a>)}
          </div>
        </fieldset>
        <div className="neighbourhood-details" aria-live="polite">
          <h3>{area.name} to Kharadi</h3>
          <p className="neighbourhood-origin"><MapPin size={17} aria-hidden="true" /> From {area.landmark}</p>
          <p>{area.description}</p>
        </div>
        <div className="review-actions">
          <a className="button vector-button" href={classroomDirections(area.origin)}><Navigation size={16} aria-hidden="true" /> Get Directions</a>
          <Link className="button vector-button" href="/admissions" data-open-admissions>Enquire Now <span aria-hidden="true">↗</span></Link>
        </div>
        <Link className="vector-link" href="/contact#nearby">Classroom address and visitor details <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  </section>;
}
