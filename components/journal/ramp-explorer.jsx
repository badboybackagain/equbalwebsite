'use client';

import { useState } from 'react';

export default function RampExplorer({ rise = 0.3 }) {
  const [run, setRun] = useState(3);
  const gradient = rise / run;
  const riseLabel = `${rise.toFixed(1)} m`;
  const runEnd = 82 + run * 39;
  const riseTop = 182 - rise * 260;

  return (
    <div className="journal-ramp-explorer">
      <svg viewBox="0 0 460 230" role="img" aria-label={`A ramp diagram with a rise of ${riseLabel} and a horizontal run of ${run} metres`}>
        <path d="M52 182H420M82 205V30" />
        <path d={`M82 182L${runEnd} 182L${runEnd} ${riseTop}Z`} />
        <path d={`M82 ${riseTop}H${runEnd}M82 182V${riseTop}`} strokeDasharray="4 7" />
        <circle cx={runEnd} cy={riseTop} r="6" />
        <text x="86" y="45">rise {riseLabel}</text>
        <text x="185" y="208">horizontal run {run} m</text>
      </svg>
      <label htmlFor="journal-ramp-run">Change the horizontal run
        <input id="journal-ramp-run" type="range" min="2" max="8" step="0.5" value={run} onChange={(event) => setRun(Number(event.target.value))} />
      </label>
      <p className="journal-ramp-result" aria-live="polite">Gradient = rise ÷ run = {rise} ÷ {run} = <strong>{gradient.toFixed(3)}</strong> ({(gradient * 100).toFixed(1)}%).</p>
      <p className="journal-ramp-note">This is a ratio demonstration only. It does not check whether a real path meets design or accessibility requirements.</p>
    </div>
  );
}
