import React, { useRef, useState, useEffect } from 'react';
import {
  ArrowRight,
  Play,
  Star,
  Hexagon,
  Triangle,
  Command,
  Ghost,
  Gem,
  Cpu,
  Volume2,
  VolumeX,
  ChevronDown,
} from 'lucide-react';

const CLIENTS = [
  { name: 'React.js', icon: Hexagon },
  { name: 'Node.js', icon: Triangle },
  { name: 'Spring Boot', icon: Command },
  { name: 'MongoDB', icon: Ghost },
  { name: 'MySQL', icon: Gem },
  { name: 'AWS / Firebase', icon: Cpu },
];

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [showAudioHint, setShowAudioHint] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    const onCanPlay = () => setVideoLoaded(true);
    video.addEventListener('canplaythrough', onCanPlay);

    video.play().catch(() => {});

    return () => video.removeEventListener('canplaythrough', onCanPlay);
  }, []);

  const toggleAudio = () => {
    if (!videoRef.current) return;
    if (muted) {
      videoRef.current.muted = false;
      setMuted(false);
      setShowAudioHint(false);
    } else {
      videoRef.current.muted = true;
      setMuted(true);
    }
  };

  return (
    <section className='hero-section relative w-full flex items-end overflow-hidden'>
      <style>{`
        /* ===== HERO SECTION SIZING ===== */
        .hero-section {
          min-height: 100vh;
          min-height: 100dvh;
          padding-top: 72px;
        }

        /* ===== ENTRANCE ANIMATIONS ===== */
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translate3d(0, 32px, 0); }
          to   { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes heroFadeScale {
          from { opacity: 0; transform: translate3d(0, 20px, 0) scale(0.97); }
          to   { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        @keyframes heroMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes hintPulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50%      { opacity: 1; transform: scale(1.06); }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(6px); }
        }
        @keyframes videoReveal {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .hero-fade-1 { animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both; will-change: transform, opacity; }
        .hero-fade-2 { animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s both; will-change: transform, opacity; }
        .hero-fade-3 { animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both; will-change: transform, opacity; }
        .hero-fade-4 { animation: heroFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.55s both; will-change: transform, opacity; }
        .hero-fade-5 { animation: heroFadeScale 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.7s both; will-change: transform, opacity; }
        .hero-marquee { animation: heroMarquee 38s linear infinite; will-change: transform; }
        .hero-hint { animation: hintPulse 2.4s ease-in-out infinite; }
        .hero-scroll-indicator { animation: scrollBounce 2s ease-in-out infinite; }

        .hero-video-reveal {
          animation: videoReveal 1.2s ease-out forwards;
        }

        /* ===== RESPONSIVE HERO HEADING ===== */
        .hero-heading {
          font-weight: 800;
          letter-spacing: -0.03em;
        }
        .hero-heading-line {
          display: block;
          line-height: 1.1;
          margin-bottom: 0.05em;
        }
        .hero-heading-line:last-child {
          margin-bottom: 0;
        }

        /* ===== MOBILE ===== */
        @media (max-width: 639px) {
          .hero-section {
            padding-top: 60px;
            align-items: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-fade-1, .hero-fade-2, .hero-fade-3, .hero-fade-4, .hero-fade-5 {
            animation: none;
            opacity: 1;
          }
          .hero-marquee { animation: none; }
          .hero-scroll-indicator { animation: none; }
        }
      `}</style>

      {/* ===== FULL-BLEED VIDEO BACKGROUND ===== */}
      <div className='absolute inset-0 z-0'>
        <div className='absolute inset-0 bg-[#07111f]' />

        <video
          ref={videoRef}
          autoPlay
          loop
          playsInline
          muted
          preload='auto'
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'hero-video-reveal' : 'opacity-0'
          }`}
        >
          <source src='/hero_video.mp4' type='video/mp4' />
        </video>

        {/* STRONG overlays — left side must be very dark so white text is readable */}
        <div className='absolute inset-0 bg-gradient-to-r from-[#07111f]/90 via-[#07111f]/60 to-transparent' />
        <div className='absolute inset-0 bg-gradient-to-b from-[#07111f]/70 via-[#07111f]/30 to-[#07111f]/90' />
        <div className='absolute inset-0 bg-[#07111f]/25' />

        {/* Bottom edge blend */}
        <div className='absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#07111f] to-transparent' />
      </div>

      {/* ===== AUDIO TOGGLE — bottom right ===== */}
      <div className='absolute bottom-20 right-4 z-50 sm:bottom-8 sm:right-6'>
        {showAudioHint && muted && (
          <div className='hero-hint mb-2 text-center text-[10px] font-bold uppercase tracking-wider text-white/50'>
            Tap for audio
          </div>
        )}
        <button
          type='button'
          onClick={toggleAudio}
          className='group flex items-center gap-2 rounded-full border border-white/15 bg-[#07111f]/70 px-3.5 py-2.5 text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/15 hover:border-white/30 sm:px-4 sm:py-3'
          aria-label={muted ? 'Unmute background video' : 'Mute background video'}
        >
          {muted ? (
            <VolumeX className='w-4 h-4 text-slate-400 group-hover:text-white transition-colors' />
          ) : (
            <Volume2 className='w-4 h-4 text-[#00f5d4]' />
          )}
          <span className='text-[11px] font-semibold tracking-wide sm:text-xs'>
            {muted ? 'Audio Off' : 'Audio On'}
          </span>
        </button>
      </div>

      {/* ===== SCROLL DOWN INDICATOR ===== */}
      <div className='absolute bottom-20 left-1/2 -translate-x-1/2 z-40 hidden sm:flex sm:bottom-8 flex-col items-center gap-1.5'>
        <span className='text-[10px] font-bold uppercase tracking-[0.2em] text-white/40'>Scroll</span>
        <ChevronDown className='hero-scroll-indicator w-4 h-4 text-white/40' />
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className='relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-8 sm:px-6 sm:pb-32 sm:pt-12 md:px-8 md:pb-36 lg:px-8 lg:pb-24 lg:pt-0'>
        <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12'>

          {/* LEFT COLUMN — Text content, left-aligned */}
          <div className='flex flex-col items-start space-y-5 sm:space-y-6 lg:max-w-[58%]'>

            {/* Badge */}
            <div className='hero-fade-1'>
              <div className='inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/10 px-3.5 py-1.5 backdrop-blur-md'>
                <span className='text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#00f5d4] flex items-center gap-2'>
                  Full Stack Engineer
                  <Star className='w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#fbbf24] fill-[#fbbf24]' />
                </span>
              </div>
            </div>

            {/* Heading — each word on its own line with proper spacing */}
            <h1 className='hero-fade-2 hero-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl'>
              <span className='hero-heading-line text-white'>Shipping</span>
              <span className='hero-heading-line bg-gradient-to-r from-[#00f5d4] via-white to-[#fbbf24] bg-clip-text text-transparent'>
                Production Systems
              </span>
              <span className='hero-heading-line text-white'>That Scale</span>
            </h1>

            {/* Description */}
            <p className='hero-fade-3 max-w-md text-sm leading-relaxed text-slate-300/90 sm:text-base sm:max-w-lg md:text-lg md:leading-7'>
              2+ years building full-stack platforms across EdTech, government research,
              fintech, and manufacturing ERP. Architecture, APIs, AI/RAG search, frontend
              delivery, deployment, and DevOps.
            </p>

            {/* CTAs — always side by side, constrained width */}
            <div className='hero-fade-4 flex flex-wrap items-center gap-3 sm:gap-4'>
              <a
                href='#projects'
                className='group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#07111f] transition-all duration-300 hover:scale-[1.03] hover:bg-[#00f5d4] hover:shadow-[0_0_40px_rgba(0,245,212,0.25)] active:scale-[0.98] sm:px-7 sm:py-3.5'
              >
                View Projects
                <ArrowRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-1' />
              </a>

              <a
                href='tel:+916266007182'
                className='group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/25 sm:px-7 sm:py-3.5'
              >
                <Play className='w-3.5 h-3.5 fill-current' />
                Call +91 6266007182
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN — Tech Stack Marquee */}
          <div className='w-full lg:max-w-[38%] lg:flex-shrink-0'>
            <div className='hero-fade-5 relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] py-5 backdrop-blur-xl sm:rounded-3xl sm:py-6'>
              <h3 className='mb-4 px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 sm:mb-5 sm:px-6 sm:text-xs'>
                Core Tech Stack
              </h3>

              <div
                className='relative flex overflow-hidden'
                style={{
                  maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                }}
              >
                <div className='hero-marquee flex gap-6 whitespace-nowrap px-4 sm:gap-8'>
                  {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => (
                    <div
                      key={i}
                      className='flex items-center gap-2 opacity-40 transition-all duration-300 hover:opacity-100 hover:scale-105 cursor-default grayscale hover:grayscale-0'
                    >
                      <client.icon className='h-4 w-4 text-white fill-current sm:h-5 sm:w-5' />
                      <span className='text-xs font-bold text-white tracking-tight sm:text-sm'>
                        {client.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
