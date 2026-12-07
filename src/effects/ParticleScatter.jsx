import { useEffect, useRef } from 'react';
import { EFFECT_PALETTE, prefersReducedMotion } from './palette';

/**
 * Particle Scatter
 * A lattice of dots that scatters away from the cursor (or finger) and
 * springs back home. Click / tap sends out a shockwave.
 *
 * Mount inside a `position: relative` container; it fills it and ignores
 * pointer events, listening on the window instead so it never blocks the UI.
 */
export default function ParticleScatter({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let running = false;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    let shock = null; // { x, y, t }

    const colors = [
      EFFECT_PALETTE.purple,
      EFFECT_PALETTE.purple,
      EFFECT_PALETTE.ink,
      EFFECT_PALETTE.ink,
      EFFECT_PALETTE.yellow,
    ];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 46 : 36;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      particles = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const jitter = spacing * 0.28;
          const hx = c * spacing + (Math.random() - 0.5) * jitter + (r % 2 ? spacing / 2 : 0);
          const hy = r * spacing + (Math.random() - 0.5) * jitter;
          particles.push({
            hx,
            hy,
            x: hx,
            y: hy,
            vx: 0,
            vy: 0,
            size: 1.4 + Math.random() * 2.2,
            color: colors[Math.floor(Math.random() * colors.length)],
            phase: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const radius = width < 640 ? 100 : 150;
      const radius2 = radius * radius;

      if (shock) {
        shock.t += 1;
        if (shock.t > 60) shock = null;
      }

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        // gentle idle drift so the field feels alive
        const driftX = Math.sin(time * 0.0007 + p.phase) * 1.2;
        const driftY = Math.cos(time * 0.0008 + p.phase) * 1.2;
        const tx = p.hx + driftX;
        const ty = p.hy + driftY;

        // spring back toward home
        p.vx += (tx - p.x) * 0.055;
        p.vy += (ty - p.y) * 0.055;

        // scatter away from the cursor
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < radius2 && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const force = (1 - d / radius) * 7;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }

        // click shockwave
        if (shock) {
          const dx = p.x - shock.x;
          const dy = p.y - shock.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          const ring = shock.t * 14;
          const delta = Math.abs(d - ring);
          if (delta < 46) {
            const f = (1 - delta / 46) * 5.5 * (1 - shock.t / 60);
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }

        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        // grow slightly while displaced for a livelier scatter
        const disp = Math.min(Math.hypot(p.x - p.hx, p.y - p.hy) / 60, 1);
        ctx.globalAlpha = 0.55 + disp * 0.4;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 + disp * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const toLocal = (e) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top, rect };
    };
    const onMove = (e) => {
      const { x, y, rect } = toLocal(e);
      pointer.active = y > -60 && y < rect.height + 60 && x > -60 && x < rect.width + 60;
      pointer.x = x;
      pointer.y = y;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onDown = (e) => {
      const { x, y, rect } = toLocal(e);
      if (y >= 0 && y <= rect.height && x >= 0 && x <= rect.width) shock = { x, y, t: 0 };
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    build();
    if (reduced) {
      draw(0); // static lattice for reduced-motion users
    } else {
      start();
    }

    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
