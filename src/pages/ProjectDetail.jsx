import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Lenis from 'lenis';
import {
  X, ExternalLink, Code2, ServerCog, Database, Zap, Cpu, Boxes,
  ChevronRight, ChevronLeft, Activity, Globe2, ScanSearch, CheckCircle2,
  ArrowLeft, Terminal, ArrowUpRight, Sparkles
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
      <div className="min-h-screen bg-[#ffffff] flex items-center justify-center text-[#000000]">
        <div className="text-center p-8 rounded-2xl border border-black/10 bg-white shadow-lg">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <p className="text-[#666666] mb-6">The requested case study could not be located.</p>
          <Link to="/projects" className="btn-partiful-primary">
            <ArrowLeft className="w-4 h-4" /> Return to All Projects
          </Link>
        </div>
      </div>
    );
  }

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
            <Link
              to="/projects"
              className="text-xs font-mono text-[#666666] hover:text-[#000000]"
            >
              Projects
            </Link>
            <span className="hidden md:inline-block text-xs font-mono text-[#999999]">/</span>
            <span className="hidden md:inline-block text-xs font-mono font-bold text-[#000000] truncate max-w-[240px]">{project.name}</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/projects"
              className="btn-partiful-ghost text-xs py-2 px-4"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </Link>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="btn-partiful-primary text-xs py-2 px-4"
            >
              <Globe2 className="h-3.5 w-3.5" />
              <span>Visit Live</span>
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="grid size-9 place-items-center rounded-lg border border-black/15 text-[#000000] hover:bg-black hover:text-white transition-colors"
                title="Source Code"
              >
                <GithubIcon size={15} />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* ═══ PANORAMIC HERO (PERIWINKLE WASH) ═══ */}
      <section className="w-full section-periwinkle-wash border-b border-[#000000]/10 px-4 pt-12 pb-16 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1700px]">
          <div className="relative h-[340px] sm:h-[420px] lg:h-[480px] w-full overflow-hidden rounded-3xl border border-black/10 shadow-lg">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/50 to-transparent" />

            <div className="absolute bottom-0 left-0 p-6 sm:p-12 max-w-5xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="rounded-full bg-white text-black px-3.5 py-1 text-xs font-mono font-bold shadow">
                  {project.category}
                </span>
                <span className="rounded-full bg-black text-white px-3.5 py-1 text-xs font-mono font-bold border border-white/20">
                  {project.badge}
                </span>
              </div>
              <h1 className="font-display text-4xl font-bold text-white sm:text-6xl lg:text-7xl">
                {project.name}
              </h1>
              <p className="mt-4 text-base sm:text-xl text-slate-200 max-w-3xl leading-relaxed font-medium">
                {project.headline}
              </p>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Object.entries(project.metrics).map(([key, val]) => (
              <div
                key={key}
                className="partiful-card p-5 text-center bg-white"
              >
                <p className="font-display text-3xl font-extrabold text-[#000000]">{val}</p>
                <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#666666]">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MAIN BODY (2-COLUMN EDITORIAL) ═══ */}
      <section className="w-full py-16 px-4 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px] grid grid-cols-1 gap-12 lg:grid-cols-[1fr_420px]">
          {/* Main Details Stream */}
          <div className="space-y-16">
            {/* Problem Statement */}
            <section className="partiful-card p-8 sm:p-10 bg-white">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                  <ScanSearch className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#000000]">Problem Statement & Requirements</h2>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-[#444444]">
                {project.problemStatement}
              </p>
            </section>

            {/* Impact */}
            <section className="partiful-card p-8 sm:p-10 bg-white">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                  <Activity className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#000000]">Engineered Impact & Results</h2>
              </div>
              <p className="text-base sm:text-lg leading-relaxed text-[#222222] mb-8 font-medium">
                {project.impact}
              </p>
              <div className="grid gap-4">
                {project.points.map((pt, i) => (
                  <div key={i} className="flex gap-4 rounded-xl border border-black/5 bg-black/[0.02] p-5">
                    <CheckCircle2 className="h-6 w-6 text-[#000000] shrink-0 mt-0.5" />
                    <p className="text-sm sm:text-base leading-relaxed text-[#444444] font-medium">{pt}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture Diagram */}
            <section className="partiful-card p-8 sm:p-10 bg-white">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                  <ServerCog className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#000000]">Technical Architecture & Topology</h2>
              </div>
              <div className="rounded-xl border border-black/15 bg-black text-white p-6 font-mono text-xs sm:text-sm overflow-x-auto whitespace-pre leading-relaxed shadow-inner">
                {project.architectureDiagram}
              </div>
            </section>

            {/* Engineering Features */}
            <section className="partiful-card p-8 sm:p-10 bg-white">
              <div className="flex items-center gap-3.5 mb-8">
                <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                  <Boxes className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#000000]">Key Engineering Modules</h2>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {project.features.map((feat, i) => (
                  <div key={i} className="partiful-card p-6 border border-black/10 bg-black/[0.02]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-[#000000]">0{i + 1}.</span>
                      <h3 className="font-display text-lg font-bold text-[#000000]">{feat.title}</h3>
                    </div>
                    <p className="text-sm text-[#555555] leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Comparison Benchmark Table */}
            <section className="partiful-card p-8 sm:p-10 bg-white">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#000000] mb-8">
                Comparative Benchmark & Efficiency
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans text-sm">
                  <thead>
                    <tr className="border-b border-black/10 font-mono text-xs text-[#666666]">
                      <th className="py-4 px-6">Evaluation Metric</th>
                      <th className="py-4 px-6">Traditional Approach</th>
                      <th className="py-4 px-6 text-[#000000] bg-black/5 font-bold">{project.name} Solution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {project.outcomes.map((out, i) => (
                      <tr key={i} className="hover:bg-black/[0.02] transition-colors">
                        <td className="py-4 px-6 font-bold text-[#000000]">{out.metric}</td>
                        <td className="py-4 px-6 text-[#666666]">{out.traditional}</td>
                        <td className="py-4 px-6 font-bold text-[#000000] bg-black/5">{out.matchmind}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-24 h-fit">
            {/* Tech Stack */}
            <div className="partiful-card p-7 bg-white">
              <h3 className="font-display text-xl font-bold text-[#000000] mb-5 flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-black" />
                <span>Full Tech Stack</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="partiful-pill text-xs font-bold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Formulas & Mathematical Logic */}
            <div className="partiful-card p-7 bg-white">
              <h3 className="font-display text-xl font-bold text-[#000000] mb-5 flex items-center gap-2.5">
                <Terminal className="h-5 w-5" />
                <span>Formulas & Logic</span>
              </h3>
              <div className="space-y-3 font-mono text-xs">
                <div className="rounded-xl border border-black/10 bg-black/[0.03] p-4 text-[#000000] overflow-x-auto font-bold">
                  <p className="text-[10px] text-[#666666] mb-1 font-normal">Formula</p>
                  {project.algorithmDetails.formula}
                </div>
                <div className="rounded-xl border border-black/10 bg-black/[0.03] p-4 text-[#333333] overflow-x-auto">
                  <p className="text-[10px] text-[#666666] mb-1">Subformula</p>
                  {project.algorithmDetails.subformula}
                </div>
                {project.algorithmDetails.semanticScoreFormula && (
                  <div className="rounded-xl border border-black/10 bg-black/[0.03] p-4 text-[#333333] overflow-x-auto">
                    <p className="text-[10px] text-[#666666] mb-1">Boundary / Rule</p>
                    {project.algorithmDetails.semanticScoreFormula}
                  </div>
                )}
              </div>
            </div>

            {/* Action Box */}
            <div className="partiful-card p-7 text-center bg-white">
              <p className="font-display text-lg font-bold text-[#000000] mb-2">Live Production System</p>
              <p className="text-xs text-[#666666] mb-6">Inspect live deployment or view source code.</p>
              <div className="flex flex-col gap-3">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-partiful-primary justify-center shadow"
                >
                  <Globe2 className="h-4 w-4" />
                  <span>Launch Live System</span>
                </a>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-partiful-ghost justify-center"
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

      {/* ═══ PROJECT PAGINATION SWITCHER ═══ */}
      <section className="w-full bg-[#ffffff] py-16 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1700px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Link
              to={`/projects/${prevProject.id}`}
              className="partiful-card flex items-center gap-4 p-7 hover:border-black transition-all bg-white"
            >
              <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                <ChevronLeft className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#666666]">Previous Project</span>
                <h4 className="font-display text-xl font-bold text-[#000000] mt-1">{prevProject.name}</h4>
              </div>
            </Link>

            <Link
              to={`/projects/${nextProject.id}`}
              className="partiful-card flex items-center justify-between p-7 hover:border-black transition-all bg-white sm:flex-row-reverse"
            >
              <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                <ChevronRight className="h-6 w-6" />
              </div>
              <div className="sm:text-right">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#666666]">Next Project</span>
                <h4 className="font-display text-xl font-bold text-[#000000] mt-1">{nextProject.name}</h4>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
