import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function GsapMagneticCard({ children, className = '', tiltStrength = 12, glare = true }) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -tiltStrength;
      const rotateY = ((x - centerX) / centerX) * tiltStrength;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        ease: 'power2.out',
        duration: 0.4,
      });

      if (glare && glareRef.current) {
        gsap.to(glareRef.current, {
          opacity: 0.25,
          x: x - rect.width / 2,
          y: y - rect.height / 2,
          duration: 0.2,
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        ease: 'elastic.out(1, 0.4)',
        duration: 0.9,
      });

      if (glare && glareRef.current) {
        gsap.to(glareRef.current, {
          opacity: 0,
          duration: 0.5,
        });
      }
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [tiltStrength, glare]);

  return (
    <div
      ref={cardRef}
      className={`relative will-change-transform [transform-style:preserve-3d] ${className}`}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute -inset-full opacity-0 bg-[radial-gradient(circle_at_center,rgba(0,245,212,0.4)_0%,transparent_60%)] blur-xl transition-opacity duration-300"
        />
      )}
    </div>
  );
}
