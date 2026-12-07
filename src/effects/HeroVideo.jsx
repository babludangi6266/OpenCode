import { useState } from 'react';
import { prefersReducedMotion } from './palette';

/**
 * Optional looping hero video. If the file doesn't exist (or can't play) it
 * renders nothing, so the hero photo underneath simply stays visible.
 */
export default function HeroVideo({ src, className = '' }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !src || prefersReducedMotion()) return null;

  return (
    <video
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
        ready ? 'opacity-100' : 'opacity-0'
      } ${className}`}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      onCanPlay={() => setReady(true)}
      onError={() => setFailed(true)}
    />
  );
}
