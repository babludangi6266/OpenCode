import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { accentFor } from '../data/flavors';
import { flavorImage } from '../data/media';
import { prefersReducedMotion } from './palette';

const mod = (n, m) => ((n % m) + m) % m;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Image with a fallback chain: generated media -> project photo -> gradient. */
function FlavorImage({ project, accent }) {
  const sources = [flavorImage(project.id), project.image].filter(Boolean);
  const [i, setI] = useState(0);
  if (i >= sources.length) {
    return (
      <div
        className="h-full w-full"
        style={{ background: `linear-gradient(135deg, ${accent}, #ffffff)` }}
        aria-hidden="true"
      />
    );
  }
  return (
    <img
      src={sources[i]}
      alt={project.imageAlt || project.name}
      draggable={false}
      loading="lazy"
      className="h-full w-full object-cover"
      onError={() => setI((v) => v + 1)}
    />
  );
}

/**
 * Flavor Spin
 * Projects sit on a 3D ring. Drag, use the arrows / keyboard, click a side
 * card, or hit "Spin" to let it land on a random flavor. The glow behind the
 * ring takes on the selected project's accent colour.
 */
export default function FlavorSpin() {
  const items = PROJECTS;
  const N = items.length;
  const step = 360 / N;

  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const cardRefs = useRef([]);
  const panelRef = useRef(null);
  const angle = useRef({ v: 0 });
  const tween = useRef(null);
  const activeRef = useRef(0);
  const metrics = useRef({ w: 240, h: 320, R: 320 });
  const drag = useRef({ down: false, moved: false, x: 0, start: 0 });

  const [active, setActive] = useState(0);
  const [layout, setLayout] = useState({ w: 240, h: 320, R: 320 });

  /* ── apply the current angle to the DOM (no React re-render per frame) ── */
  const apply = useCallback(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const a = angle.current.v;
    const { R } = metrics.current;
    ring.style.transform = `translateZ(${-R}px) rotateY(${a}deg)`;

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const d = mod(i * step + a + 180, 360) - 180; // angular distance from front
      const dist = Math.abs(d);
      const focus = clamp(1 - dist / 70, 0, 1);
      el.style.transform = `translateX(-50%) rotateY(${i * step}deg) translateZ(${R}px) scale(${(1 + focus * 0.07).toFixed(3)})`;
      el.style.opacity = String(clamp(1 - dist / 125, 0.18, 1).toFixed(3));
      el.style.zIndex = String(Math.round(100 - dist));
    });

    const idx = mod(Math.round(-a / step), N);
    if (idx !== activeRef.current) {
      activeRef.current = idx;
      setActive(idx);
    }
  }, [N, step]);

  /* ── size the ring to its container ── */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const measure = () => {
      const sw = stage.getBoundingClientRect().width;
      const w = clamp(sw * 0.4, 170, 270);
      const h = Math.round(w * 1.36);
      const R = Math.round(w / 2 / Math.tan(Math.PI / N) + 28);
      metrics.current = { w, h, R };
      setLayout({ w, h, R });
      requestAnimationFrame(apply);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [N, apply]);

  useEffect(() => () => tween.current?.kill(), []);

  /* ── motion ── */
  const spinTo = useCallback(
    (targetAngle, { duration = 1.25, ease = 'elastic.out(1, 0.7)' } = {}) => {
      tween.current?.kill();
      if (prefersReducedMotion()) {
        angle.current.v = targetAngle;
        apply();
        return;
      }
      tween.current = gsap.to(angle.current, { v: targetAngle, duration, ease, onUpdate: apply });
    },
    [apply],
  );

  const current = () => Math.round(-angle.current.v / step);

  const goTo = useCallback(
    (index) => {
      const cur = current();
      const d = mod(index - cur + N / 2, N) - N / 2; // shortest way round
      spinTo(-(cur + d) * step);
    },
    [N, step, spinTo], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const next = () => spinTo(-(current() + 1) * step);
  const prev = () => spinTo(-(current() - 1) * step);

  const randomSpin = () => {
    const cur = current();
    let pick = Math.floor(Math.random() * N);
    if (pick === cur) pick = mod(pick + 1 + Math.floor(Math.random() * (N - 1)), N);
    const turns = 2 + Math.floor(Math.random() * 2);
    const base = -(cur + mod(pick - cur, N)) * step;
    spinTo(base - turns * 360, { duration: 3.4, ease: 'power4.out' });
  };

  /* ── drag to rotate, then snap with a springy settle ── */
  const onPointerDown = (e) => {
    drag.current = { down: true, moved: false, x: e.clientX, start: angle.current.v };
    tween.current?.kill();
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      // capture only once it's a real drag, so plain clicks still reach the cards
      stageRef.current?.setPointerCapture?.(e.pointerId);
    }
    if (!d.moved) return;
    angle.current.v = d.start + dx * 0.32;
    apply();
  };
  const onPointerUp = () => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (d.moved) spinTo(-Math.round(-angle.current.v / step) * step, { duration: 1, ease: 'elastic.out(1, 0.6)' });
  };
  const onCardClick = (i) => {
    if (drag.current.moved) return; // it was a drag, not a click
    goTo(i);
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  /* ── detail panel fades in per flavor ── */
  useEffect(() => {
    if (!panelRef.current || prefersReducedMotion()) return;
    gsap.fromTo(panelRef.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
  }, [active]);

  const project = items[active];
  const accent = accentFor(project.id);
  const { w, h } = layout;

  return (
    <div className="relative">
      {/* accent glow that follows the selected flavor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-60 blur-3xl sm:h-[560px] sm:w-[560px]"
        style={{ backgroundColor: accent, transition: 'background-color 0.7s ease' }}
      />

      <div
        ref={stageRef}
        className="fs-stage relative mx-auto w-full max-w-[1100px] outline-none"
        style={{ height: h + 56 }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Project flavors. Use left and right arrow keys to spin."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <div ref={ringRef} className="fs-ring mx-auto" style={{ width: w, height: h }}>
          {items.map((p, i) => {
            const a = accentFor(p.id);
            return (
              <button
                key={p.id}
                type="button"
                tabIndex={-1}
                aria-label={`Show ${p.name}`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                onClick={() => onCardClick(i)}
                className="fs-card overflow-hidden rounded-[22px] border border-black/10 bg-white text-left shadow-[0_24px_60px_-18px_rgba(0,0,0,0.35)]"
                style={{ width: w, height: h }}
              >
                <div className="relative" style={{ height: '58%' }}>
                  <FlavorImage project={p} accent={a} />
                  <div
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(180deg, transparent 55%, ${a}cc 100%)` }}
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                    № {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex h-[42%] flex-col justify-between p-4" style={{ background: a }}>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/70">{p.category}</p>
                    <h3 className="font-display mt-1 text-xl font-bold leading-tight text-black sm:text-2xl">{p.name}</h3>
                  </div>
                  <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-black/75">{p.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* controls */}
      <div className="relative mt-6 flex items-center justify-center gap-3">
        <button type="button" onClick={prev} aria-label="Previous project" className="btn-partiful-ghost !px-4 !py-3 bg-white/80 backdrop-blur">
          <ArrowLeft size={16} />
        </button>
        <button type="button" onClick={randomSpin} className="btn-partiful-primary !px-7 !py-3 shadow-lg">
          <Sparkles size={15} />
          <span>Spin the flavors</span>
        </button>
        <button type="button" onClick={next} aria-label="Next project" className="btn-partiful-ghost !px-4 !py-3 bg-white/80 backdrop-blur">
          <ArrowRight size={16} />
        </button>
      </div>

      {/* selected flavor details */}
      <div ref={panelRef} className="relative mx-auto mt-10 max-w-3xl text-center" aria-live="polite">
        <span
          className="inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-black"
          style={{ backgroundColor: accent, transition: 'background-color 0.5s ease' }}
        >
          {project.category} · {project.badge}
        </span>
        <h3 className="font-display mt-4 text-3xl font-bold tracking-tight text-black sm:text-4xl">{project.name}</h3>
        <p className="mt-1 text-base font-semibold text-[#333333]">{project.headline}</p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#666666] sm:text-base">{project.impact}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {project.stack.slice(0, 6).map((s) => (
            <span key={s} className="partiful-pill text-[11px]">
              {s}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link to={`/projects/${project.id}`} className="btn-partiful-primary">
            <span>View case study</span>
            <ArrowRight size={15} />
          </Link>
          {project.href && (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-partiful-ghost bg-white/80">
              <span>Live demo</span>
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
