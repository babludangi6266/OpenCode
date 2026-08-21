import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import {
  Code2, ChevronRight, Rocket, ServerCog, ArrowLeft, ArrowUpRight,
  BrainCircuit, Database, Cpu, Globe2, Search,
  Zap, Layers, Terminal, CheckCircle2, ChevronLeft, ArrowRight, Sparkles
} from 'lucide-react';
import { PROJECTS } from '../data/projects';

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

  useEffect(() => {
    window.scrollTo(0, 0);
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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
    <div className="min-h-screen bg-[#ffffff] text-[#000000]">
      {/* ═══ TOP NAVIGATION ═══ */}
      <header className="sticky top-0 z-50 w-full border-b border-[#000000]/10 bg-[#ffffff]/95 backdrop-blur-md px-4 py-3.5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-[1700px] items-center justify-between">
          <div className="flex items-center gap-3.5">
            <Link to="/" className="group flex items-center gap-3" aria-label="Bablu Dangi">
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#000000] text-[#ffffff] font-display text-sm font-black transition-transform group-hover:scale-105">
                BD
              </div>
              <span className="hidden sm:inline-block font-display text-base font-bold text-[#000000]">
                BABLU DANGI
              </span>
            </Link>
            <span className="hidden md:inline-block text-xs font-mono text-[#999999]">/</span>
            <span className="text-xs font-mono font-bold text-[#000000] uppercase">PROJECTS DIRECTORY</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="btn-partiful-ghost text-xs py-2 px-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>
            <a
              href="https://github.com/babludangi6266"
              target="_blank"
              rel="noreferrer"
              className="grid size-9 place-items-center rounded-lg border border-black/15 text-[#000000] hover:bg-black hover:text-white transition-colors"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="grid size-9 place-items-center rounded-lg border border-black/15 text-[#000000] hover:bg-black hover:text-white transition-colors"
            >
              <LinkedinIcon size={15} />
            </a>
          </div>
        </div>
      </header>

      {/* ═══ HERO BANNER (PERIWINKLE WASH) ═══ */}
      <section className="w-full section-periwinkle-wash border-b border-[#000000]/10 px-4 pt-16 pb-16 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1700px]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <span className="partiful-pill mb-4 text-xs font-bold uppercase">
                <Sparkles size={13} /> Production Portfolio Directory
              </span>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-[#000000] tracking-tight">
                All Engineered Systems ({PROJECTS.length})
              </h1>
              <p className="mt-4 text-base sm:text-xl leading-relaxed text-[#555555] font-medium max-w-3xl">
                Comprehensive technical breakdowns, architectural diagrams, vector search algorithms, and production metrics for high-concurrency applications.
              </p>
            </div>

            {/* Metric counters */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
              {[
                { label: 'Total Builds', val: `${PROJECTS.length}+` },
                { label: 'System Uptime', val: '99.8%' },
                { label: 'REST APIs', val: '500+' },
                { label: 'Infra Tier', val: '$0 / Cloud' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="partiful-card p-5 text-center bg-white"
                >
                  <p className="font-display text-3xl font-black text-[#000000]">{stat.val}</p>
                  <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#666666]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SECTION 1: HORIZONTAL SHOWCASE TRACK ═══ */}
      <section className="w-full bg-[#ffffff] border-b border-[#000000]/10 py-16">
        <div className="mx-auto max-w-[1700px] px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#666666]">
                Featured Track
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#000000] sm:text-4xl">
                Flagship Systems
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollHorizontal('left')}
                className="grid size-11 place-items-center rounded-full border border-black/15 bg-white text-black hover:bg-black hover:text-white transition-colors shadow-sm"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scrollHorizontal('right')}
                className="grid size-11 place-items-center rounded-full border border-black/15 bg-white text-black hover:bg-black hover:text-white transition-colors shadow-sm"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Horizontal Track */}
          <div
            ref={horizontalTrackRef}
            className="flex gap-8 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory"
          >
            {flagshipProjects.map((project, idx) => (
              <div
                key={project.id}
                className="w-[88vw] sm:w-[480px] lg:w-[520px] shrink-0 snap-start flex flex-col justify-between rounded-3xl partiful-card p-6 border border-black/10 shadow-md bg-white"
              >
                <div>
                  <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-black/10">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="rounded-full bg-black text-white px-3 py-1 font-mono text-xs font-bold shadow">
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className="font-mono text-xs text-[#666666] font-bold">
                      FLAGSHIP 0{idx + 1} • {project.category}
                    </span>
                    <Link to={`/projects/${project.id}`} className="block mt-1">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#000000] hover:underline">
                        {project.name}
                      </h3>
                    </Link>
                    <p className="mt-2 text-sm text-[#555555] line-clamp-2 leading-relaxed font-medium">
                      {project.headline}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="partiful-pill text-xs font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-black/10 flex items-center justify-between">
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#000000] hover:underline"
                  >
                    <span>Read Architecture Spec</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="grid size-9 place-items-center rounded-xl bg-black text-white hover:opacity-85 transition-opacity"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SECTION 2: FULL DIRECTORY GRID ═══ */}
      <section className="w-full section-pink-wash py-20 px-4 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px]">
          {/* Controls Bar */}
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#666666]">
                Directory Index
              </span>
              <h2 className="mt-1 font-display text-4xl font-bold text-[#000000]">
                All Systems ({filteredProjects.length})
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
                className="w-full rounded-lg border border-black/15 bg-white py-3 pl-11 pr-4 text-sm text-black placeholder:text-slate-400 outline-none focus:border-black shadow-sm"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-12 flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[#000000] text-[#ffffff] font-bold shadow'
                    : 'border border-black/15 bg-white text-[#333333] hover:bg-black/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          {filteredProjects.length === 0 ? (
            <div className="partiful-card rounded-3xl p-16 text-center bg-white">
              <Search className="mx-auto h-12 w-12 text-slate-400 mb-4" />
              <h3 className="font-display text-2xl font-bold text-[#000000]">No projects found</h3>
              <p className="mt-2 text-sm text-[#666666]">Try adjusting your search query or switching categories.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="partiful-card flex flex-col justify-between rounded-3xl p-6 min-h-[440px] bg-white border border-black/10"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-black/10">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="rounded-full bg-black text-white px-2.5 py-0.5 font-mono text-[11px] font-bold">
                          {project.badge}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="font-mono text-[11px] text-[#666666] mb-1">
                        {project.label}
                      </p>
                      <Link to={`/projects/${project.id}`}>
                        <h3 className="font-display text-2xl font-bold text-[#000000] hover:underline">
                          {project.name}
                        </h3>
                      </Link>
                      <p className="mt-2 text-sm text-[#555555] line-clamp-2 leading-relaxed">
                        {project.headline}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="partiful-pill text-[11px] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between">
                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#000000] hover:underline"
                    >
                      <span>Case Study</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-partiful-ghost text-xs py-1.5 px-3"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="w-full bg-[#ffffff] py-16 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1700px] flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-bold text-[#000000]">
              Bablu Dangi • Full-Stack & AI Systems Engineer
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/"
              className="btn-partiful-ghost"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
