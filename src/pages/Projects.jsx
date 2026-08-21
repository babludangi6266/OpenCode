import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import {
  Code2, ChevronRight, Rocket, ServerCog, ArrowLeft, ArrowUpRight,
  BrainCircuit, Database, Cpu, Globe2, Sparkles, Filter, Search,
  Zap, Layers, Award, Terminal, CheckCircle2, ChevronLeft, ArrowRight
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import CyberThreeCanvas from '../components/ui/CyberThreeCanvas';
import GsapMagneticCard from '../components/ui/GsapMagneticCard';

/* ═══ Inline brand icons ═══ */
function LinkedinIcon({ size = 16, className = '' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
    </svg>
  );
}
function GithubIcon({ size = 16, className = '' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const horizontalTrackRef = useRef(null);
  const navigate = useNavigate();

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const categories = [
    'All',
    'AI & Enterprise',
    'AI & Computer Vision',
    'Full-Stack Web',
    'Enterprise',
    'Client Delivery',
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.stack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const flagshipProjects = PROJECTS.slice(0, 4);

  const scrollHorizontal = (direction) => {
    if (horizontalTrackRef.current) {
      const scrollAmount = direction === 'left' ? -480 : 480;
      horizontalTrackRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#040817] text-white selection:bg-[#00f5d4]/30 selection:text-[#00f5d4] relative overflow-x-hidden">
      {/* 3D Three.js Interactive Particle Canvas */}
      <CyberThreeCanvas density={140} className="z-0 opacity-70" />

      {/* Background Animated Atmosphere */}
      <div className="mesh-bg" aria-hidden="true" />
      <div className="cyber-grid-3d" aria-hidden="true" />
      <div className="laser-beam-horizontal" aria-hidden="true" />

      {/* Ambient Gradient Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-[#00f5d4]/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/3 right-1/10 w-[30rem] h-[30rem] rounded-full bg-[#8b5cf6]/10 blur-[150px] animate-pulse" />
      </div>

      <div className="relative z-10 w-full">
        {/* ═══ FULL WIDTH TOP NAVIGATION ═══ */}
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#040817]/80 backdrop-blur-xl transition-all">
          <div className="mx-auto flex w-full max-w-[1700px] items-center justify-between px-4 py-4 sm:px-8 lg:px-12">
            <Link
              to="/"
              className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-bold text-slate-200 backdrop-blur transition-all duration-300 hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/10 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 text-[#00f5d4] transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/10 px-3.5 py-1 text-xs font-mono font-bold text-[#00f5d4]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f5d4] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f5d4]"></span>
                </span>
                {PROJECTS.length} Systems Deployed
              </span>
              <a
                href="https://github.com/babludangi6266"
                target="_blank"
                rel="noreferrer"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/15 hover:text-white"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/15 hover:text-white"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </div>
        </header>

        {/* ═══ FULL WIDTH HERO BANNER ═══ */}
        <section className="relative w-full border-b border-white/10 bg-gradient-to-b from-[#0a1128]/50 via-transparent to-transparent px-4 pt-16 pb-12 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[1700px]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/10 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#00f5d4] mb-4"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Interactive 3D System Portfolio</span>
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
                >
                  Architecture, Systems &{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f5d4] via-[#8b5cf6] to-[#ec4899]">
                    Case Studies
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg lg:text-xl"
                >
                  Deep-dive technical documentation, mathematical algorithms, vector search pipelines, and full-stack production deployments built for real-world reliability.
                </motion.p>
              </div>

              {/* Quick Stat Badges */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
                {[
                  { label: 'Total Builds', val: `${PROJECTS.length}+` },
                  { label: 'System Uptime', val: '99.8%' },
                  { label: 'REST APIs', val: '500+' },
                  { label: 'Infra Tier', val: '$0 / Cloud' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center backdrop-blur-md transition-all hover:border-[#00f5d4]/30 hover:bg-white/[0.05]"
                  >
                    <p className="font-display text-2xl font-black text-white sm:text-3xl">{stat.val}</p>
                    <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SECTION 1: HORIZONTAL SHOWCASE CAROUSEL (FLAGSHIP BUILDS) ═══ */}
        <section className="relative w-full border-b border-white/10 py-16">
          <div className="mx-auto max-w-[1700px] px-4 sm:px-8 lg:px-12 xl:px-16">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#8b5cf6]">
                  Horizontal Pin-Track
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  Flagship Architecture Showcase
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => scrollHorizontal('left')}
                  className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white backdrop-blur transition-all duration-300 hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/20 hover:scale-105 active:scale-95"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => scrollHorizontal('right')}
                  className="grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white backdrop-blur transition-all duration-300 hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/20 hover:scale-105 active:scale-95"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Horizontal Scroll Track */}
            <div
              ref={horizontalTrackRef}
              className="flex gap-6 overflow-x-auto pb-6 pt-2 scrollbar-none snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {flagshipProjects.map((project, idx) => (
                <div key={project.id} className="w-[88vw] sm:w-[460px] lg:w-[500px] xl:w-[540px] shrink-0 snap-start">
                  <GsapMagneticCard tiltStrength={10}>
                    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0a1128]/80 to-[#040817]/90 p-1 backdrop-blur-xl transition-all duration-500 hover:border-[#00f5d4]/50 hover:shadow-[0_0_35px_rgba(0,245,212,0.2)]">
                      <div className="relative h-64 overflow-hidden rounded-[1.4rem]">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#040817] via-[#040817]/40 to-transparent" />
                        <div className="absolute top-4 left-4 flex gap-2">
                          <span className="rounded-full bg-black/70 px-3 py-1 font-mono text-xs font-bold text-[#00f5d4] backdrop-blur-md border border-[#00f5d4]/30">
                            {project.badge}
                          </span>
                          <span className="rounded-full bg-black/70 px-3 py-1 font-mono text-xs font-semibold text-slate-300 backdrop-blur-md border border-white/10">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs font-bold text-[#8b5cf6]">
                            FLAGSHIP {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-mono text-xs text-slate-400">
                            {Object.values(project.metrics)[0] || 'High Perf'}
                          </span>
                        </div>

                        <Link to={`/projects/${project.id}`} className="group/title block">
                          <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover/title:text-[#00f5d4]">
                            {project.name}
                          </h3>
                        </Link>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300 line-clamp-2">
                          {project.headline}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[#8b5cf6]/20 bg-[#8b5cf6]/10 px-2.5 py-1 text-xs font-semibold text-[#8b5cf6]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.stack.length > 4 && (
                            <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-slate-400">
                              +{project.stack.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                          <Link
                            to={`/projects/${project.id}`}
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#00f5d4] transition-all hover:translate-x-1"
                          >
                            <span>Deep-Dive Case Study</span>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            className="grid size-8 place-items-center rounded-full bg-white/5 text-slate-300 transition-all hover:bg-white hover:text-black"
                            title="Visit Live"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </GsapMagneticCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SECTION 2: VERTICAL EXPLORER & FULL DIRECTORY ═══ */}
        <section className="relative w-full py-16 px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[1700px]">
            {/* Search & Filter Controls Bar */}
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#00f5d4]">
                  Full Directory
                </span>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  Explore All Projects ({filteredProjects.length})
                </h2>
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by tech, name, keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-white/15 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 backdrop-blur-md outline-none transition-all focus:border-[#00f5d4] focus:bg-white/[0.08] focus:shadow-[0_0_20px_rgba(0,245,212,0.2)]"
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mb-12 flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? 'border border-[#00f5d4] bg-[#00f5d4] text-[#040817] shadow-[0_0_25px_rgba(0,245,212,0.4)] scale-105'
                      : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Project Grid */}
            {filteredProjects.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-16 text-center backdrop-blur">
                <Search className="mx-auto h-12 w-12 text-slate-500 mb-4" />
                <h3 className="font-display text-xl font-bold text-white">No projects found</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Try adjusting your search query or switching the category filter.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-6 rounded-full border border-[#00f5d4]/40 bg-[#00f5d4]/10 px-6 py-2 text-sm font-bold text-[#00f5d4] transition-all hover:bg-[#00f5d4] hover:text-[#040817]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                    >
                      <GsapMagneticCard tiltStrength={8}>
                        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0a1128]/70 via-[#040817]/80 to-[#040817] p-1 backdrop-blur-xl transition-all duration-300 hover:border-[#00f5d4]/40 hover:shadow-[0_0_30px_rgba(0,245,212,0.15)] min-h-[420px]">
                          <div>
                            {/* Image Banner */}
                            <div className="relative h-48 w-full overflow-hidden rounded-[1.4rem]">
                              <img
                                src={project.image}
                                alt={project.imageAlt}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#040817] via-transparent to-transparent" />
                              <div className="absolute top-3 left-3 flex gap-2">
                                <span className="rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#00f5d4] backdrop-blur-md border border-[#00f5d4]/30">
                                  {project.badge}
                                </span>
                              </div>
                            </div>

                            {/* Card Info */}
                            <div className="p-5">
                              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                                {project.label}
                              </p>
                              <Link to={`/projects/${project.id}`} className="group/link block">
                                <h3 className="font-display text-xl font-bold text-white transition-colors group-hover/link:text-[#00f5d4]">
                                  {project.name}
                                </h3>
                              </Link>
                              <p className="mt-2 text-sm leading-relaxed text-slate-300 line-clamp-2">
                                {project.headline}
                              </p>

                              {/* Tech Pills */}
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {project.stack.slice(0, 3).map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                                {project.stack.length > 3 && (
                                  <span className="rounded-md border border-white/5 bg-white/[0.02] px-2 py-0.5 text-[11px] font-medium text-slate-400">
                                    +{project.stack.length - 3}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Card Footer Actions */}
                          <div className="p-5 pt-0">
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                              <Link
                                to={`/projects/${project.id}`}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00f5d4] transition-all hover:underline"
                              >
                                <span>Read Case Study</span>
                                <ChevronRight className="h-3.5 w-3.5" />
                              </Link>
                              <a
                                href={project.href}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 transition-all hover:bg-white hover:text-black"
                              >
                                <span>Live</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </GsapMagneticCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </section>

        {/* ═══ ULTRA-PREMIUM FULL WIDTH FOOTER ═══ */}
        <footer className="w-full border-t border-white/10 bg-[#02050f]/90 py-16 px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[1700px] flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-xl font-extrabold text-white">
                Bablu Dangi <span className="text-[#00f5d4]">&bull;</span> Software Engineer
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Specialized in Full-Stack Architecture, Enterprise Spring Boot, and Agentic AI Systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/"
                className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#00f5d4]/40 hover:bg-[#00f5d4]/10 hover:text-[#00f5d4]"
              >
                Return to Homepage
              </Link>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-300 transition-all hover:bg-white hover:text-black"
              >
                Back to Top &uarr;
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
