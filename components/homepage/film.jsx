'use client';

import { useRef, useState } from 'react';
import { useHydrated } from '../layout/use-hydrated.js';

export function Film({ video, poster, width, height, duration }) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const player = useRef(null);
  const playButton = useRef(null);
  const hydrated = useHydrated();

  function onPlaybackError() {
    setError(true);
    setPlaying(false);
    requestAnimationFrame(() => playButton.current?.focus());
  }

  function setVideo(node) {
    if (!node || node === player.current) return;
    player.current = node;
    node.play().catch(onPlaybackError);
    node.focus({ preventScroll: true });
  }

  return <div className="film-frame portrait" style={{ aspectRatio: `${width} / ${height}` }}>
    {playing ? <video ref={setVideo} src={video} controls playsInline muted onError={onPlaybackError} aria-label="Silent classroom clip" /> : <div className="film-poster">
      {/* eslint-disable-next-line @next/next/no-img-element -- Release-gated local derivative. */}
      <img src={poster} width={width} height={height} loading="lazy" decoding="async" alt="Students working in their notebooks during class at Equbal Classes" />
      {hydrated && <button ref={playButton} className="play-control" type="button" onClick={() => { setError(false); setPlaying(true); }}>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M6 3.5 14 9 6 14.5z" fill="currentColor" /></svg><span>Play classroom clip</span>
      </button>}
      <span className="film-duration">{duration}</span>
    </div>}
    <p className="sr-only">Students work in their notebooks, and their teacher is shown at the board. The clip is silent.</p>
    {error && <p className="film-error" role="status">Video playback is unavailable. The classroom still is shown.</p>}
    <noscript><a className="film-fallback" href={video}>Play classroom clip</a></noscript>
  </div>;
}
