import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { EFFECT_PALETTE, prefersReducedMotion } from './palette';

/**
 * Letter Portal
 * A glowing ring opens behind the heading and every letter flies out of it,
 * spinning into place. Hover the heading to send the letters back through
 * the portal and out again.
 *
 * `segments` lets parts of the heading keep their own styling:
 *   [{ text: 'Building Systems That ' },
 *    { text: 'Scale', className: 'underline decoration-wavy' }, ...]
 */
export default function LetterPortal({
  as: Tag = 'h1',
  segments,
  className = '',
  replayOnHover = true,
}) {
  const rootRef = useRef(null);
  const ringRef = useRef(null);
  const tlRef = useRef(null);
  const busyRef = useRef(false);

  const plainText = useMemo(() => segments.map((s) => s.text).join(''), [segments]);

  // segment -> words -> letters (spaces stay as real text so lines can wrap)
  const tree = useMemo(
    () =>
      segments.map((seg) => {
        const parts = seg.text.split(/(\s+)/).filter((p) => p.length);
        return { className: seg.className, parts };
      }),
    [segments],
  );

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    if (!root || !ring || prefersReducedMotion()) return undefined;

    const letters = Array.from(root.querySelectorAll('.lp-letter'));

    const measure = () => {
      const box = root.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      return letters.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: cx - (r.left + r.width / 2), y: cy - (r.top + r.height / 2) };
      });
    };

    const play = ({ out = false } = {}) => {
      if (busyRef.current) return;
      busyRef.current = true;
      tlRef.current?.kill();

      // inline-block is needed for transforms; it is switched back afterwards
      root.classList.remove('lp-flat', 'lp-pending');
      gsap.set(letters, { clearProps: 'all' });
      const offsets = measure();
      const size = Math.min(root.getBoundingClientRect().width * 0.7, 420);

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(letters, { clearProps: 'all' });
          root.classList.add('lp-flat');
          busyRef.current = false;
        },
      });
      tlRef.current = tl;

      gsap.set(ring, { width: size, height: size, xPercent: -50, yPercent: -50, scale: 0.1, rotation: 0, opacity: 0 });

      // 1. portal opens
      tl.to(ring, { scale: 1, opacity: 1, rotation: 140, duration: 0.55, ease: 'power3.out' }, 0);

      // 2. (hover replay only) letters get pulled into the portal first
      let at = 0.25;
      if (out) {
        tl.to(
          letters,
          {
            x: (i) => offsets[i].x,
            y: (i) => offsets[i].y,
            scale: 0,
            rotation: () => gsap.utils.random(-200, 200),
            opacity: 0,
            duration: 0.45,
            ease: 'power2.in',
            stagger: { each: 0.012, from: 'edges' },
          },
          0.15,
        );
        at = 0.85;
      }

      // 3. letters fly out of the portal into place
      tl.fromTo(
        letters,
        {
          x: (i) => offsets[i].x,
          y: (i) => offsets[i].y,
          scale: 0,
          rotation: () => gsap.utils.random(-220, 220),
          opacity: 0,
          filter: 'blur(10px)',
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'back.out(1.6)',
          stagger: { each: 0.028, from: 'center' },
        },
        at,
      );

      // 4. portal closes
      tl.to(ring, { scale: 1.7, opacity: 0, rotation: 320, duration: 0.7, ease: 'power2.in' }, at + 0.55);
    };

    // wait a frame so web fonts / layout are settled before measuring
    const start = requestAnimationFrame(() => play());

    const onEnter = () => play({ out: true });
    if (replayOnHover) root.addEventListener('pointerenter', onEnter);

    return () => {
      cancelAnimationFrame(start);
      root.removeEventListener('pointerenter', onEnter);
      tlRef.current?.kill();
      busyRef.current = false;
      gsap.set(letters, { clearProps: 'all' });
      // only clear what GSAP set; 'all' would also wipe the ring's inline gradient
      gsap.set(ring, { clearProps: 'transform,opacity,width,height' });
      root.classList.remove('lp-pending');
      root.classList.add('lp-flat');
    };
  }, [plainText, replayOnHover]);

  // letters start hidden (lp-pending) so there is no flash before the portal opens
  const startClass = prefersReducedMotion() ? 'lp-flat' : 'lp-pending';

  return (
    <Tag ref={rootRef} aria-label={plainText} className={`${startClass} relative ${className}`}>
      <span
        ref={ringRef}
        aria-hidden="true"
        className="lp-ring pointer-events-none absolute left-1/2 top-1/2 z-0 rounded-full opacity-0"
        style={{
          background: `conic-gradient(from 0deg, ${EFFECT_PALETTE.purple}, ${EFFECT_PALETTE.yellow}, ${EFFECT_PALETTE.pink}, ${EFFECT_PALETTE.purple})`,
        }}
      />
      <span aria-hidden="true" className="relative z-10">
        {tree.map((seg, si) => (
          <span key={si} className={seg.className}>
            {seg.parts.map((part, pi) =>
              /^\s+$/.test(part) ? (
                part
              ) : (
                <span key={pi} className="lp-word">
                  {Array.from(part).map((ch, ci) => (
                    <span key={ci} className="lp-letter">
                      {ch}
                    </span>
                  ))}
                </span>
              ),
            )}
          </span>
        ))}
      </span>
    </Tag>
  );
}
