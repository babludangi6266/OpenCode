// Accent palette used by the interactive effects.
// Change these in one place to re-colour every effect.
export const EFFECT_PALETTE = {
  ink: '#171717',
  purple: '#A668FF',
  yellow: '#FFF21A',
  pink: '#f8c4ff',
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
