import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './palette';

gsap.registerPlugin(ScrollTrigger);

// Elements that get the Gravity drop-in as they scroll into view.
const GRAVITY_SELECTOR = [
  'section:not(#top) h2',
  'section:not(#top) .partiful-card',
  '[data-gravity]',
].join(',');

// Containers that wobble while scrolling (Jelly Scroll).
// Inner containers are used (not the full-bleed section backgrounds) so
// skewing never reveals gaps between sections.
const JELLY_SELECTOR = 'section:not(#top) > div:first-child';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * EffectsRoot — renders nothing. It owns:
 *  1. one shared Lenis smooth-scroll instance (replaces per-page instances)
 *  2. Jelly Scroll   — springy skew/squash driven by scroll velocity
 *  3. Gravity Pages  — page + cards drop in with a bounce
 * Everything is skipped for visitors who prefer reduced motion.
 */
export default function EffectsRoot() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);
  const jellyRef = useRef({ items: [] });

  /* ── 1 + 2. Smooth scroll + Jelly (mounted once) ───────────────── */
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const lenis = new Lenis({
      duration: reduced ? 0.6 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);

      if (reduced) return;
      const v = lenis.velocity || 0;
      const targetSkew = clamp(v * 0.05, -2.2, 2.2);
      const targetScale = 1 - clamp(Math.abs(v) * 0.0009, 0, 0.035);

      jellyRef.current.items.forEach((it) => {
        // per-element spring constants -> sections wobble out of phase
        it.skewVel += (targetSkew - it.skew) * it.k;
        it.skewVel *= it.damp;
        it.skew += it.skewVel;

        it.scaleVel += (targetScale - it.scale) * it.k;
        it.scaleVel *= it.damp;
        it.scale += it.scaleVel;

        const idle =
          Math.abs(it.skew) < 0.002 &&
          Math.abs(it.skewVel) < 0.002 &&
          Math.abs(1 - it.scale) < 0.00005;
        if (idle) {
          if (it.active) {
            it.el.style.transform = '';
            it.el.style.willChange = '';
            it.active = false;
          }
          return;
        }
        it.active = true;
        it.el.style.willChange = 'transform';
        it.el.style.transformOrigin = '50% 50%';
        it.el.style.transform = `skewY(${it.skew.toFixed(4)}deg) scaleY(${it.scale.toFixed(5)})`;
      });
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* ── Per-route setup: collect jelly targets, gravity drops, page drop ── */
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const cleanups = [];

    // Jelly targets for this page
    const jellyEls = Array.from(document.querySelectorAll(JELLY_SELECTOR));
    jellyRef.current.items = jellyEls.map((el, i) => ({
      el,
      skew: 0,
      skewVel: 0,
      scale: 1,
      scaleVel: 0,
      k: 0.075 + (i % 4) * 0.012,
      damp: 0.8 + (i % 3) * 0.03,
      active: false,
    }));
    cleanups.push(() => {
      jellyRef.current.items.forEach((it) => {
        it.el.style.transform = '';
        it.el.style.willChange = '';
      });
      jellyRef.current.items = [];
    });

    // Gravity: whole page settles in on route change
    const pageEl = document.querySelector('#root > div');
    if (pageEl) {
      gsap.fromTo(
        pageEl,
        { y: -44 },
        { y: 0, duration: 0.95, ease: 'bounce.out', clearProps: 'transform' },
      );
      gsap.fromTo(pageEl, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power1.out', clearProps: 'opacity' });
      cleanups.push(() => gsap.killTweensOf(pageEl));
    }

    // Gravity: headings + cards drop in as they enter the viewport
    const targets = Array.from(document.querySelectorAll(GRAVITY_SELECTOR));
    targets.forEach((el) => {
      el.__gravRot = Number(gsap.getProperty(el, 'rotation')) || 0;
      gsap.set(el, {
        opacity: 0,
        y: -130,
        rotation: el.__gravRot + gsap.utils.random(-6, 6),
        transformOrigin: '50% 0%',
      });
    });

    // Reveal check runs on scroll/resize. Unlike a plain enter-trigger it also
    // handles elements the visitor jumped past (nav anchor links), which are
    // restored instantly instead of being left invisible.
    const pending = new Set(targets);
    let flushRaf = 0;
    const flush = () => {
      flushRaf = 0;
      if (!pending.size) return;
      const vh = window.innerHeight;
      const entering = [];
      pending.forEach((el) => {
        const offset = Number(gsap.getProperty(el, 'y')) || 0; // undo the -130 start offset
        const rect = el.getBoundingClientRect();
        const top = rect.top - offset;
        const bottom = rect.bottom - offset;
        if (bottom < 0) {
          // already scrolled past: show immediately, no animation
          gsap.killTweensOf(el);
          gsap.set(el, { clearProps: 'transform,opacity,transformOrigin' });
          pending.delete(el);
        } else if (top < vh * 0.92) {
          entering.push(el);
          pending.delete(el);
        }
      });
      entering.forEach((el, i) => {
        // fall + settle with a bounce
        gsap.to(el, {
          y: 0,
          rotation: el.__gravRot,
          duration: 1.15,
          delay: i * 0.09,
          ease: 'bounce.out',
          clearProps: 'transform,transformOrigin',
        });
        // fade in quickly (kept separate so the bounce ease doesn't flicker opacity)
        gsap.to(el, {
          opacity: 1,
          duration: 0.3,
          delay: i * 0.09,
          ease: 'power1.out',
          clearProps: 'opacity',
        });
      });
    };
    const schedule = () => {
      if (!flushRaf) flushRaf = requestAnimationFrame(flush);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    flush();
    const t = setTimeout(() => {
      ScrollTrigger.refresh();
      schedule();
    }, 350);

    cleanups.push(() => {
      clearTimeout(t);
      cancelAnimationFrame(flushRaf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      targets.forEach((el) => {
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: 'transform,opacity,transformOrigin' });
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
