'use client';

import { useId, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { phasePath, phasePoint, sineCoordinates } from './curves.js';
import { useHydrated } from '../layout/use-hydrated.js';

export function PhaseInstrument() {
  const [phase, setPhase] = useState(90);
  const [parameter, setParameter] = useState(null);
  const pointerFrame = useRef(0);
  const reducedMotion = useReducedMotion();
  const hydrated = useHydrated();
  const id = useId();
  const path = useMemo(() => phasePath(phase), [phase]);
  const [x, y] = phasePoint(parameter ?? 0, phase);

  function moveTracer(event) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    const next = Math.PI * 2 * Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => setParameter(next));
  }

  return <div className="lab-figure" role="group" aria-labelledby={`${id}-label`}>
    <p className="diagram-label" id={`${id}-label`}>A point drawn in motion</p>
    <svg className="math-svg math-a" data-live={hydrated ? '' : undefined} viewBox="0 0 640 428" width="640" height="428" aria-hidden="true" onPointerMove={moveTracer}>
      <defs><pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".22" /></pattern></defs>
      <rect width="100%" height="100%" fill={`url(#${id}-grid)`} />
      <path className="axis" d="M20 208H620M320 17V398" />
      <path className="math-curve" pathLength="1" d={path} />
      <text x="595" y="200">x</text><text x="330" y="33">y</text><circle cx="320" cy="208" r="4" />
      {!reducedMotion && parameter !== null && <circle className="aplus-tracer" cx={x} cy={y} r="5" />}
    </svg>
    <p className="coordinates">x = sin(3t + φ) <span>y = sin(2t)</span></p>
    {hydrated ? <div className="phase-control">
      <label htmlFor="phase"><span>Change phase</span><output htmlFor="phase">{phase}°</output></label>
      <input id="phase" type="range" min="0" max="180" value={phase} step="5" aria-valuetext={`${phase} degrees`} onChange={(event) => setPhase(Number(event.target.value))} />
    </div> : <p className="aplus-static">Phase φ = 90°</p>}
  </div>;
}

const sineWave = Array.from({ length: 73 }, (_, index) => {
  const point = sineCoordinates(index * 5);
  return `${index ? 'L' : 'M'}${point.waveX.toFixed(2)} ${point.y.toFixed(2)}`;
}).join(' ');

export function SineInstrument() {
  const [degrees, setDegrees] = useState(90);
  const hydrated = useHydrated();
  const { x, y, waveX, label } = sineCoordinates(degrees);
  return <figure className="aplus-sine">
    <svg viewBox="0 0 470 176" role="img" aria-labelledby="sine-title sine-desc">
      <title id="sine-title">Circle and sine wave</title>
      <desc id="sine-desc">The rotor and wave marker sit at the same height for each angle.</desc>
      <path className="aplus-axis" d="M13 88H147M79 20V156M188 88H459M199 20V156" />
      <circle className="aplus-axis" cx="79" cy="88" r="52" />
      <path className="aplus-line" d={sineWave} />
      <path className="aplus-radius" d={`M79 88L${x} ${y}`} />
      <path className="aplus-connector" d={`M${x} ${y}H${waveX}`} />
      <circle data-rotor="" cx={x} cy={y} r="4" /><circle data-sine-point="" cx={waveX} cy={y} r="4" />
      <text x="440" y="106">θ</text><text x="208" y="27">y</text>
    </svg>
    <figcaption>{hydrated ? <div className="aplus-angle">
      <label htmlFor="angle">Angle θ</label>
      <input type="range" id="angle" min="0" max="360" step="5" value={degrees} aria-valuetext={`${degrees} degrees, sine ${label}`} onChange={(event) => setDegrees(Number(event.target.value))} />
      <output htmlFor="angle">{degrees}° · y = {label}</output>
    </div> : <p>90° · y = 1.00</p>}</figcaption>
  </figure>;
}
