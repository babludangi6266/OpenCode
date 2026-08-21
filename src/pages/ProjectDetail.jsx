import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import {
  X, ExternalLink, Code2, ServerCog, Database, Zap, Cpu, Boxes,
  ChevronRight, ChevronLeft, Activity, Globe2, ScanSearch, CheckCircle2,
  ArrowLeft, Terminal, ArrowUpRight, ShieldCheck, Sparkles, Layers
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

export default function ProjectDetail() {
  const { id } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS[currentIndex];

  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  useEffect(() => {
    window.scrollTo(0, 0);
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
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#040817] flex items-center justify-center text-white">
        <div className="text-center p-8 rounded-3xl border border-white/10 bg-[#0a1128]/80 backdrop-blur-xl">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <p className="text-slate-400 mb-6">The requested case study could not be located in our repository.</p>
          <Link to="/projects" className="inline-flex items-center gap-2 rounded-full border border-[#00f5d4] bg-[#00f5d4]/10 px-6 py-2.5 font-bold text-[#00f5d4] hover:bg-[#00f5d4] hover:text-[#040817] transition-all">
            <ArrowLeft className="w-4 h-4" /> Return to All Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#040817] text-white selection:bg-[#00f5d4]/30 selection:text-[#00f5d4] relative overflow-x-hidden">
      {/* 3D Three.js Interactive Particle Canvas */}
      <CyberThreeCanvas density={120} className="z-0 opacity-60" />

      {/* Background Atmosphere */}
      <div className="mesh-bg" aria-hidden="true" />
      <div className="cyber-grid-3d" aria-hidden="true" />
      <div className="laser-beam-horizontal" aria-hidden="true" />

      <div className="relative z-10 w-full">
        {/* ═══ TOP NAVIGATION BAR ═══ */}
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#040817]/85 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-[1700px] items-center justify-between px-4 py-4 sm:px-8 lg:px-12">
            <div className="flex items-center gap-4">
              <Link
                to="/projects"
                className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-bold text-slate-200 backdrop-blur transition-all duration-300 hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/10 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 text-[#00f5d4] transition-transform group-hover:-translate-x-1" />
                <span>All Projects</span>
              </Link>
              <span className="hidden md:inline-block text-xs font-mono text-slate-500">/</span>
              <span className="hidden md:inline-block text-xs font-mono font-bold text-[#00f5d4]">{project.name}</span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/40 bg-[#00f5d4]/10 px-4 py-1.5 text-xs font-bold text-[#00f5d4] transition-all hover:bg-[#00f5d4] hover:text-[#040817]"
              >
                <Globe2 className="h-3.5 w-3.5" />
                <span>Visit Live</span>
              </a>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-8 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:bg-white hover:text-black"
                  title="Source Code"
                >
                  <GithubIcon size={14} />
                </a>
              )}
            </div>
          </div>
        </header>

        {/* ═══ FULL WIDTH PANORAMIC HERO ═══ */}
        <section className="relative w-full border-b border-white/10 px-4 pt-12 pb-16 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[1700px]">
            {/* Hero Card Banner with GSAP Magnetic Tilt */}
            <GsapMagneticCard tiltStrength={6}>
              <div className="relative h-[340px] sm:h-[420px] lg:h-[500px] w-full overflow-hidden rounded-[2.5rem] border border-white/15 bg-[#0a1128] shadow-[0_0_50px_rgba(0,245,212,0.1)]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040817] via-[#040817]/75 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 sm:p-10 lg:p-14 max-w-5xl">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="rounded-full border border-[#00f5d4]/40 bg-[#00f5d4]/15 px-3.5 py-1 text-xs font-mono font-bold text-[#00f5d4] backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/15 px-3.5 py-1 text-xs font-mono font-bold text-[#8b5cf6] backdrop-blur-md">
                      {project.badge}
                    </span>
                  </div>
                  <h1 className="font-display text-4xl font-black text-white sm:text-6xl lg:text-7xl leading-tight">
                    {project.name}
                  </h1>
                  <p className="mt-4 text-base sm:text-xl text-slate-200 leading-relaxed max-w-3xl font-medium">
                    {project.headline}
                  </p>
                </div>
              </div>
            </GsapMagneticCard>

            {/* Quick Metrics Strip */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {Object.entries(project.metrics).map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center backdrop-blur-md transition-all hover:border-[#00f5d4]/30 hover:bg-white/[0.04]"
                >
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#00f5d4]">{val}</p>
                  <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ MAIN CASE STUDY BODY (FULL WIDTH 2-COLUMN LAYOUT) ═══ */}
        <section className="relative w-full py-16 px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[1700px] grid grid-cols-1 gap-12 lg:grid-cols-[1fr_420px]">
            {/* Primary Details Stream */}
            <div className="space-y-16">
              {/* Problem Statement */}
              <section className="rounded-3xl border border-white/10 bg-[#0a1128]/50 p-8 sm:p-10 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#8b5cf6]/15 text-[#8b5cf6] border border-[#8b5cf6]/30">
                    <ScanSearch className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8b5cf6]">Context & Challenge</p>
                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Problem Statement</h2>
                  </div>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                  {project.problemStatement}
                </p>
              </section>

              {/* Core Impact & Shipped Outcomes */}
              <section className="rounded-3xl border border-white/10 bg-[#0a1128]/50 p-8 sm:p-10 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#00f5d4]/15 text-[#00f5d4] border border-[#00f5d4]/30">
                    <Activity className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00f5d4]">Production Value</p>
                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Engineered Impact</h2>
                  </div>
                </div>
                <p className="text-base sm:text-lg leading-relaxed text-slate-200 mb-8 font-medium">
                  {project.impact}
                </p>

                <div className="grid gap-4">
                  {project.points.map((pt, i) => (
                    <div key={i} className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                      <CheckCircle2 className="h-6 w-6 text-[#00f5d4] shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-base leading-relaxed text-slate-300">{pt}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Architecture Diagram */}
              <section className="rounded-3xl border border-white/10 bg-[#0a1128]/50 p-8 sm:p-10 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#fbbf24]/15 text-[#fbbf24] border border-[#fbbf24]/30">
                    <ServerCog className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#fbbf24]">System Topology</p>
                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Technical Architecture</h2>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/70 p-6 font-mono text-xs sm:text-sm text-[#00f5d4] overflow-x-auto whitespace-pre leading-relaxed shadow-inner">
                  {project.architectureDiagram}
                </div>
              </section>

              {/* Features Grid */}
              <section className="rounded-3xl border border-white/10 bg-[#0a1128]/50 p-8 sm:p-10 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="grid size-12 place-items-center rounded-2xl bg-[#ec4899]/15 text-[#ec4899] border border-[#ec4899]/30">
                    <Boxes className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#ec4899]">Core Capabilities</p>
                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Key Engineering Modules</h2>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.features.map((feat, i) => (
                    <div key={i} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#00f5d4]/40 hover:bg-white/[0.04]">
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="font-mono text-xs font-bold text-[#00f5d4]">0{i + 1}.</span>
                        <h3 className="font-display text-lg font-bold text-white">{feat.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-300">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Implementation Comparison Table */}
              <section className="rounded-3xl border border-white/10 bg-[#0a1128]/50 p-8 sm:p-10 backdrop-blur-xl">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl mb-8">
                  Comparative Benchmark & Efficiency
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse font-sans">
                    <thead>
                      <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-slate-400">
                        <th className="py-4 px-6">Evaluation Metric</th>
                        <th className="py-4 px-6 text-slate-400">Traditional Approach</th>
                        <th className="py-4 px-6 text-[#00f5d4] bg-[#00f5d4]/5 rounded-t-xl">{project.name} Solution</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                      {project.outcomes.map((out, i) => (
                        <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-4 px-6 font-semibold text-white">{out.metric}</td>
                          <td className="py-4 px-6 text-slate-400">{out.traditional}</td>
                          <td className="py-4 px-6 font-bold text-[#00f5d4] bg-[#00f5d4]/5">{out.matchmind}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* Sidebar Sticky Panel */}
            <aside className="space-y-8 lg:sticky lg:top-24 h-fit">
              {/* Tech Stack */}
              <div className="rounded-3xl border border-white/10 bg-[#0a1128]/70 p-7 backdrop-blur-xl">
                <h3 className="font-display text-xl font-bold text-white mb-5 flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-[#8b5cf6]" />
                  <span>Full Tech Stack</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 px-3.5 py-1.5 text-xs font-bold text-[#8b5cf6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Formulas & Mathematical Logic */}
              <div className="rounded-3xl border border-[#00f5d4]/30 bg-[#00f5d4]/[0.03] p-7 backdrop-blur-xl">
                <h3 className="font-display text-xl font-bold text-[#00f5d4] mb-5 flex items-center gap-2">
                  <Terminal className="h-5 w-5" />
                  <span>Formulas & Logic</span>
                </h3>
                <div className="space-y-3 font-mono text-xs">
                  <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-[#fbbf24] overflow-x-auto">
                    <p className="text-[10px] uppercase text-slate-500 mb-1">Primary Weight Formula</p>
                    {project.algorithmDetails.formula}
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-[#8b5cf6] overflow-x-auto">
                    <p className="text-[10px] uppercase text-slate-500 mb-1">Subformula / Index</p>
                    {project.algorithmDetails.subformula}
                  </div>
                  {project.algorithmDetails.semanticScoreFormula && (
                    <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-[#ec4899] overflow-x-auto">
                      <p className="text-[10px] uppercase text-slate-500 mb-1">Threshold / Boundary Rule</p>
                      {project.algorithmDetails.semanticScoreFormula}
                    </div>
                  )}
                  {project.algorithmDetails.filterScoreFormula && (
                    <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-[#00f5d4] overflow-x-auto">
                      <p className="text-[10px] uppercase text-slate-500 mb-1">Filter Constraint Score</p>
                      {project.algorithmDetails.filterScoreFormula}
                    </div>
                  )}
                  {project.algorithmDetails.aiFallback && (
                    <div className="rounded-xl border border-white/10 bg-black/60 p-4 text-slate-300">
                      <p className="text-[10px] uppercase text-slate-500 mb-1">Offline Fallback Pipeline</p>
                      <p className="font-sans text-xs leading-relaxed">{project.algorithmDetails.aiFallback}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Box */}
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-7 text-center backdrop-blur-xl">
                <p className="font-display text-lg font-bold text-white mb-2">Live Production System</p>
                <p className="text-xs text-slate-400 mb-6">Explore the live deployment or inspect source code repositories.</p>
                <div className="flex flex-col gap-3">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00f5d4] px-6 py-3.5 text-sm font-extrabold text-[#040817] shadow-[0_0_25px_rgba(0,245,212,0.3)] transition-all hover:scale-105 hover:bg-white"
                  >
                    <Globe2 className="h-4 w-4" />
                    <span>Launch Live System</span>
                  </a>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-white/10"
                    >
                      <Code2 className="h-4 w-4" />
                      <span>View GitHub Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ═══ PROJECT PAGINATION SWITCHER (NEXT / PREVIOUS) ═══ */}
        <section className="w-full border-t border-white/10 bg-[#02050f] py-16 px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-[1700px]">
            <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-slate-500 mb-8">
              Browse More Systems
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Link
                to={`/projects/${prevProject.id}`}
                className="group flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur transition-all hover:border-[#00f5d4]/40 hover:bg-white/[0.05]"
              >
                <div className="flex items-center gap-4">
                  <div className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 group-hover:border-[#00f5d4] group-hover:text-[#00f5d4] transition-colors">
                    <ChevronLeft className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">Previous Project</span>
                    <h4 className="font-display text-xl font-bold text-white group-hover:text-[#00f5d4] transition-colors">{prevProject.name}</h4>
                  </div>
                </div>
              </Link>

              <Link
                to={`/projects/${nextProject.id}`}
                className="group flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur transition-all hover:border-[#00f5d4]/40 hover:bg-white/[0.05] sm:flex-row-reverse"
              >
                <div className="flex items-center gap-4 sm:flex-row-reverse">
                  <div className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 group-hover:border-[#00f5d4] group-hover:text-[#00f5d4] transition-colors">
                    <ChevronRight className="h-6 w-6" />
                  </div>
                  <div className="sm:text-right">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">Next Project</span>
                    <h4 className="font-display text-xl font-bold text-white group-hover:text-[#00f5d4] transition-colors">{nextProject.name}</h4>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
