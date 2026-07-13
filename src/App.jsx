import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUpRight, BrainCircuit, Code2, Database, GitBranch, Rocket, ScanSearch, ServerCog } from 'lucide-react';
import Water from '@/components/ui/water';
import HeroSection from '@/components/ui/glassmorphism-trust-hero';

const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

const skills = [
  'JavaScript ES6+',
  'React.js',
  'Redux',
  'Material UI',
  'Node.js',
  'Express.js',
  'Spring Boot',
  'REST APIs',
  'MongoDB',
  'MySQL',
  'Oracle',
  'Vector DB',
  'Agentic AI',
  'RAG',
  'AWS S3',
  'Firebase',
  'Nginx',
  'PM2',
  'Razorpay',
  'RBAC',
];

const skillGroups = [
  {
    title: 'Frontend Systems',
    items: ['React.js', 'Redux', 'Material UI', 'HTML5', 'CSS3', 'Responsive UI'],
  },
  {
    title: 'Backend + AI',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'REST API Design', 'Agentic AI', 'RAG Architecture'],
  },
  {
    title: 'Data + DevOps',
    items: ['MongoDB', 'MySQL', 'Oracle', 'Vector Database', 'AWS S3', 'Firebase', 'VPS', 'Nginx', 'PM2'],
  },
];

const projects = [
  {
    name: 'Summer70',
    label: 'Solo EdTech Platform',
    href: 'https://summer70.com',
    visual: 'learning',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Developer learning with a laptop and code editor',
    stack: ['MERN', 'Redux', 'Material UI', 'VPS', 'Nginx', 'Razorpay', 'Bunny.net CDN'],
    impact: 'End-to-end learning platform with paid access, video delivery, assessments, and production deployment.',
    points: [
      'Architected and deployed a scalable MERN platform on Hostinger VPS with Nginx reverse proxy and PM2.',
      'Integrated Bunny.net CDN for low-latency HD lecture delivery with secure upload and CORS handling.',
      'Built OTP authentication, Razorpay payments, access gates, timers, negative marking, and analytics.',
    ],
  },
  {
    name: 'ICAR-CIWA NISWA',
    label: 'Government Research Platform',
    href: 'https://icar-ciwa-niswa.in',
    visual: 'ai-search',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Close-up of a computer circuit board',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Firebase', 'AWS S3', 'Agentic AI', 'RAG'],
    impact: 'National agricultural data platform powering policy research with natural-language AI search.',
    points: [
      'Built a full-stack database platform for high-volume gender-disaggregated farm data.',
      'Designed AI search with Agentic workflows, RAG, and vector database powered analytics.',
      'Delivered optimized MySQL schemas, 300+ REST APIs, S3 media storage, and VPS deployment.',
    ],
  },
  {
    name: 'ERP Excel',
    label: 'Manufacturing ERP',
    href: 'https://erp-excel.tech',
    visual: 'erp',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Engineer reviewing manufacturing operations',
    stack: ['MERN', 'MySQL', 'RBAC', 'WhatsApp Integration', 'VPS'],
    impact: 'Custom ERP for manufacturing operations, inventory, production tracking, and reporting.',
    points: [
      'Translated complex manufacturing requirements into structured digital workflows.',
      'Implemented secure role-based access for multi-user organizational hierarchies.',
      'Engineered relational schemas for interconnected enterprise data and real-time insights.',
    ],
  },
];

const experiences = [
  {
    role: 'Associate Software Engineer',
    company: 'Technoboot Pvt. Ltd.',
    period: 'Apr 2025 - Present',
    location: 'Bhubaneswar, Odisha',
    details: [
      'Developed scalable MERN applications, REST APIs, and responsive React frontends.',
      'Optimized backend queries and frontend rendering to reduce load times by about 20%.',
      'Resolved production bugs across applications serving 1000+ users while maintaining >99% uptime.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Credmarg Technologies Pvt. Ltd.',
    period: 'Apr 2024 - Jul 2024',
    location: 'Hyderabad',
    details: [
      'Built and integrated frontend and backend modules for fintech workflows.',
      'Contributed to secure, scalable product development, debugging, and code reviews.',
    ],
  },
  {
    role: 'Trainee Software Developer',
    company: 'Ypsilon IT Solutions',
    period: 'Dec 2022 - May 2023',
    location: 'Indore',
    details: [
      'Maintained databases, participated in code reviews, and followed team development practices.',
    ],
  },
];

const education = [
  'Bachelor of Computer Application - Govt. Nirbhay Singh Patel Science College, Indore',
  'Intermediate Science - Kalidas Vidhya Niketan H.S. School, Soyat - 78.23%',
  'Matriculation - Kalidas Vidhya Niketan H.S. School, Soyat - 86%',
];

function TechnologyVisual({ variant }) {
  if (variant === 'learning') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="EdTech course dashboard illustration">
        <rect width="480" height="240" rx="22" fill="#081b2b" />
        <rect x="18" y="18" width="444" height="204" rx="16" fill="#0e2a3b" stroke="#286377" />
        <rect x="38" y="40" width="105" height="14" rx="7" fill="#00f5d4" opacity=".8" />
        <rect x="38" y="70" width="178" height="100" rx="10" fill="#102f45" />
        <path d="M70 145 L100 112 L126 130 L164 87 L192 145 Z" fill="#00f5d4" opacity=".72" />
        <circle cx="126" cy="120" r="23" fill="#07111f" stroke="#fff" strokeOpacity=".7" />
        <path d="M121 110 L121 130 L138 120 Z" fill="white" />
        <rect x="236" y="70" width="185" height="12" rx="6" fill="#dbeafe" opacity=".8" />
        <rect x="236" y="95" width="144" height="9" rx="4" fill="#8aa8b9" />
        <rect x="236" y="120" width="162" height="9" rx="4" fill="#8aa8b9" />
        <rect x="236" y="151" width="137" height="22" rx="11" fill="#8b5cf6" />
        <rect x="38" y="187" width="383" height="7" rx="3" fill="#184052" />
        <rect x="38" y="187" width="265" height="7" rx="3" fill="#fbbf24" />
      </svg>
    );
  }

  if (variant === 'ai-search') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="Agentic AI and RAG search illustration">
        <rect width="480" height="240" rx="22" fill="#090f27" />
        <path d="M115 71 C170 30 206 66 240 120 S328 208 390 164" fill="none" stroke="#244b78" strokeWidth="2" />
        <path d="M90 172 C159 200 199 119 240 120 S340 49 409 94" fill="none" stroke="#7447c4" strokeWidth="2" />
        {[[94, 172, '#00f5d4'], [115, 71, '#8b5cf6'], [240, 120, '#fbbf24'], [390, 164, '#00f5d4'], [409, 94, '#8b5cf6']].map(([cx, cy, fill]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="15" fill={fill} opacity=".95" />
        ))}
        <circle cx="240" cy="120" r="39" fill="#0c1838" stroke="#00f5d4" strokeWidth="2" />
        <path d="M218 114 H262 M218 128 H252" stroke="#d9ffff" strokeWidth="4" strokeLinecap="round" />
        <text x="240" y="174" fill="#a6bac9" textAnchor="middle" fontSize="12" fontFamily="monospace">AGENTIC RAG QUERY FLOW</text>
        <rect x="32" y="28" width="116" height="24" rx="12" fill="#00f5d4" fillOpacity=".15" stroke="#00f5d4" strokeOpacity=".55" />
        <text x="90" y="44" fill="#bffff6" textAnchor="middle" fontSize="11" fontFamily="monospace">VECTOR DB</text>
        <rect x="326" y="188" width="122" height="24" rx="12" fill="#8b5cf6" fillOpacity=".16" stroke="#8b5cf6" strokeOpacity=".7" />
        <text x="387" y="204" fill="#e1d5ff" textAnchor="middle" fontSize="11" fontFamily="monospace">POLICY DATA</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="Manufacturing ERP dashboard illustration">
      <rect width="480" height="240" rx="22" fill="#11192a" />
      <rect x="26" y="25" width="428" height="190" rx="16" fill="#15243a" stroke="#35516d" />
      <rect x="46" y="48" width="95" height="130" rx="10" fill="#0d1729" />
      {['Inventory', 'Production', 'Reports'].map((item, index) => <text key={item} x="60" y={76 + index * 33} fill={index === 1 ? '#00f5d4' : '#90a7bd'} fontSize="11" fontFamily="monospace">{item}</text>)}
      <rect x="164" y="48" width="258" height="38" rx="8" fill="#1b334f" />
      <text x="180" y="72" fill="#dbf7ff" fontSize="12" fontFamily="monospace">FACTORY OPERATIONS / LIVE</text>
      <rect x="164" y="104" width="112" height="74" rx="9" fill="#102b3b" />
      <rect x="294" y="104" width="128" height="74" rx="9" fill="#202040" />
      <path d="M178 158 L198 138 L218 151 L250 117 L262 126" fill="none" stroke="#00f5d4" strokeWidth="3" />
      <rect x="310" y="145" width="18" height="19" rx="2" fill="#8b5cf6" />
      <rect x="338" y="125" width="18" height="39" rx="2" fill="#00f5d4" />
      <rect x="366" y="136" width="18" height="28" rx="2" fill="#fbbf24" />
      <rect x="394" y="114" width="18" height="50" rx="2" fill="#ff7a90" />
      <circle cx="436" cy="54" r="7" fill="#00f5d4" className="status-pulse" />
    </svg>
  );
}

function WaterAmbience() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      <Water
        image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85"
        colorBack="#061a2c"
        colorHighlight="#00f5d4"
        highlights={0.56}
        layering={0.73}
        edges={0.48}
        waves={0.46}
        caustic={0.42}
        size={1.25}
        speed={0.42}
        scale={1.7}
        fit="cover"
        style={{ width: '100%', height: '100%', opacity: 0.48 }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,9,20,.34),rgba(3,9,20,.75))]" />
    </div>
  );
}

function MagneticCard({ children, className = '' }) {
  const cardRef = useRef(null);

  const handleMove = (event) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      className={`group relative overflow-hidden rounded-[2rem] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute size-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyber/18 blur-3xl" style={{ left: 'var(--x)', top: 'var(--y)' }} />
      </div>
      {children}
    </div>
  );
}

function SectionLabel({ eyebrow, title, copy }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-cyber">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      {copy ? <p className="mt-4 text-base leading-8 text-slate-300 md:text-lg">{copy}</p> : null}
    </div>
  );
}

/* ===== Scroll-reveal hook ===== */
function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if reduced motion is preferred
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      el.classList.add('revealed');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function RevealSection({ children, className = '', id }) {
  const ref = useScrollReveal();
  return (
    <section id={id} ref={ref} className={`section-reveal ${className}`}>
      {children}
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  // Navbar background on scroll
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setNavScrolled(window.scrollY > 32);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(0,245,212,.15),transparent_30%),radial-gradient(circle_at_75%_10%,rgba(139,92,246,.18),transparent_32%),linear-gradient(135deg,rgba(7,17,31,.70)_0%,rgba(10,16,32,.74)_45%,rgba(17,24,39,.78)_100%)] text-slate-100">
      <WaterAmbience />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid bg-[length:42px_42px] opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      {/* ===== NAVBAR ===== */}
      <header className={`fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl transition-all duration-500 ${navScrolled ? 'navbar-scrolled' : ''}`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-5 sm:py-4 md:px-8">
          <a href="#top" className="group flex items-center gap-3" aria-label="Bablu Dangi home">
            <span className="grid size-9 place-items-center rounded-2xl bg-white text-ink shadow-glow transition-transform duration-300 group-hover:-rotate-6 sm:size-10"><Code2 size={20} strokeWidth={2.5} /></span>
            <span className="hidden font-display text-lg font-bold text-white sm:block">Bablu Dangi</span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white">
                {item}
              </a>
            ))}
          </div>

          <a href="mailto:bablu.dangi9788@gmail.com" className="hidden rounded-full bg-cyber px-5 py-2.5 text-sm font-black text-ink shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-white md:inline-flex">
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-sm font-bold text-white md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            Menu
          </button>
        </nav>
        {menuOpen ? (
          <div id="mobile-menu" className="mx-4 mb-4 grid gap-1 rounded-3xl border border-white/10 bg-panel/95 p-3 backdrop-blur-xl md:hidden sm:mx-5">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-2xl px-4 py-3 font-semibold text-slate-200 transition-colors duration-200 hover:bg-white/10">
                {item}
              </a>
            ))}
            <a href="mailto:bablu.dangi9788@gmail.com" className="mt-1 rounded-2xl bg-cyber px-4 py-3 text-center font-bold text-ink">
              Hire Me
            </a>
          </div>
        ) : null}
      </header>

      {/* ===== HERO ===== */}
      <div id="top">
        <HeroSection />
      </div>

      {/* ===== SKILL MARQUEE STRIP ===== */}
      <div className="border-y border-white/10 bg-white/[0.03] py-4">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="skill-marquee flex min-w-max gap-3 pr-3">
            {[...skills, ...skills].map((skill, index) => (
              <span key={`${skill}-${index}`} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ===== ABOUT ===== */}
      <RevealSection id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-5 sm:py-24 md:px-8">
        <SectionLabel
          eyebrow="About"
          title="I turn messy requirements into calm, useful products."
          copy="The goal is not just shipping code. It is making the experience feel simple while the architecture does the difficult work underneath."
        />
        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <MagneticCard className="about-stage glass min-h-[510px] p-6 md:p-9 reveal-child">
            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-2xl border border-cyber/30 bg-cyber/10 text-cyber"><GitBranch size={19} /></span>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-cyber">Engineering workflow</p>
              </div>
              <h3 className="mt-8 max-w-xl font-display text-3xl font-bold leading-tight text-white md:text-4xl">From first signal to a system people can depend on.</h3>
              <p className="mt-5 max-w-lg leading-7 text-slate-300">I work across the full product surface: clarify the problem, model the data, build the interface, then take ownership of deployment and the real-world details after launch.</p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  [ScanSearch, '01', 'Understand', 'Users, rules, data, constraints'],
                  [Code2, '02', 'Build', 'Interfaces, APIs, integrations'],
                  [Rocket, '03', 'Operate', 'Deploy, observe, iterate'],
                ].map(([Icon, number, title, copy]) => (
                  <div key={number} className="rounded-2xl border border-white/10 bg-ink/45 p-4 backdrop-blur">
                    <div className="flex items-center justify-between text-cyber"><Icon size={19} /><span className="font-mono text-[10px] font-bold">{number}</span></div>
                    <p className="mt-5 font-display text-lg font-bold text-white">{title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[11px] font-bold text-slate-200">MERN</span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[11px] font-bold text-slate-200">SPRING BOOT</span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[11px] font-bold text-slate-200">AGENTIC AI</span>
                <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono text-[11px] font-bold text-slate-200">DEVOPS</span>
              </div>
            </div>
            <div className="about-grid pointer-events-none absolute -right-24 -top-16 size-80 rounded-full border border-cyber/20" />
            <div className="about-grid pointer-events-none absolute -right-6 -top-2 size-52 rounded-full border border-violet/25" />
            <span className="pointer-events-none absolute right-12 top-24 size-3 rounded-full bg-cyber shadow-[0_0_30px_#00f5d4]" />
            <span className="pointer-events-none absolute right-32 top-44 size-2 rounded-full bg-violet shadow-[0_0_24px_#8b5cf6]" />
          </MagneticCard>

          <div className="grid gap-5">
          {[
            [ServerCog, 'Production Ownership', 'Solo-architected and deployed a live EdTech platform with payments, authentication, video CDN, and assessments.'],
            [Database, 'Government-Grade Data', 'Built NISWA for ICAR-CIWA with relational data, 300+ APIs, AWS S3 storage, and stakeholder-driven compliance.'],
            [BrainCircuit, 'AI Search Layer', 'Designed Agentic AI and RAG-based natural language querying over agricultural datasets and policy documents.'],
          ].map(([Icon, title, copy], index) => (
            <MagneticCard key={title} className={`glass flex-1 p-5 transition-all duration-300 hover:-translate-y-1 md:p-6 reveal-child`}>
              <div className="relative flex h-full gap-5">
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cyber/15 text-cyber ring-1 ring-cyber/30"><Icon size={22} /></div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white md:text-2xl">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-300">{copy}</p>
                </div>
              </div>
            </MagneticCard>
          ))}
          </div>
        </div>
      </RevealSection>

      {/* ===== SKILLS ===== */}
      <RevealSection id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-5 sm:py-24 md:px-8">
        <SectionLabel eyebrow="Skills" title="Technical stack shaped by deployed work." />
        <div className="grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <MagneticCard key={group.title} className={`glass p-6 reveal-child`}>
              <h3 className="font-display text-2xl font-bold text-white">{group.title}</h3>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
            </MagneticCard>
          ))}
        </div>
      </RevealSection>

      {/* ===== PROJECTS ===== */}
      <RevealSection id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-5 sm:py-24 md:px-8">
        <SectionLabel
          eyebrow="Projects"
          title="Flagship builds with real users and production constraints."
          copy="Each project focuses on architecture, delivery, security, data, and practical business value."
        />
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <MagneticCard key={project.name} className={`glass p-5 md:p-7 reveal-child`}>
              <article className="relative grid gap-8 rounded-[1.6rem] border border-white/10 bg-black/20 p-5 sm:p-6 lg:grid-cols-[0.75fr_1.25fr]">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.28em] text-cyber">0{index + 1} / {project.label}</p>
                  <h3 className="mt-4 font-display text-3xl font-black text-white md:text-5xl">{project.name}</h3>
                  <div className="project-photo relative mt-5 overflow-hidden rounded-2xl border border-white/10">
                    <img src={project.image} alt={project.imageAlt} loading="lazy" className="h-48 w-full object-cover" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,245,212,.20),transparent_55%,rgba(139,92,246,.24))]" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-ink/75 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur">Production case study</span>
                  </div>
                  <p className="mt-4 leading-7 text-slate-300">{project.impact}</p>
                  <a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-black text-ink transition-all duration-300 hover:-translate-y-1 hover:bg-cyber">
                    Visit Live Site <ArrowUpRight className="ml-2" size={17} />
                  </a>
                  <TechnologyVisual variant={project.visual} />
                </div>
                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full border border-violet/25 bg-violet/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-violet-100">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 grid gap-3">
                    {project.points.map((point) => (
                      <p key={point} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 leading-7 text-slate-300">
                        {point}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            </MagneticCard>
          ))}
        </div>
      </RevealSection>

      {/* ===== EXPERIENCE ===== */}
      <RevealSection id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-5 sm:py-24 md:px-8">
        <SectionLabel eyebrow="Experience" title="Career timeline." />
        <div className="grid gap-6 lg:grid-cols-[1fr_.62fr]">
          <div className="relative grid gap-5">
            {experiences.map((item, index) => (
              <MagneticCard key={`${item.company}-${item.period}`} className={`glass p-6 reveal-child`}>
                <div className="relative">
                  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{item.role}</h3>
                      <p className="mt-1 font-semibold text-cyber">{item.company}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="text-sm font-bold text-white">{item.period}</p>
                      <p className="text-sm text-slate-400">{item.location}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3">
                    {item.details.map((detail) => (
                      <p key={detail} className="leading-7 text-slate-300">{detail}</p>
                    ))}
                  </div>
                </div>
              </MagneticCard>
            ))}
          </div>
          <MagneticCard className="glass p-6 reveal-child">
            <h3 className="font-display text-2xl font-bold text-white">Education</h3>
            <div className="mt-6 grid gap-4">
              {education.map((item) => (
                <p key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 leading-7 text-slate-300">{item}</p>
              ))}
            </div>
          </MagneticCard>
        </div>
      </RevealSection>

      {/* ===== CONTACT ===== */}
      <RevealSection id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-5 sm:py-24 md:px-8">
        <div className="glass overflow-hidden rounded-[2rem] p-5 sm:p-6 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-cyber">Contact</p>
              <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-4xl md:text-6xl">Let us build something production-ready.</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Available for full-stack engineering roles and projects involving MERN, Java/Spring Boot, AI search, dashboards, ERP, EdTech, APIs, and DevOps.
              </p>
            </div>
            <div className="grid gap-3">
              <a href="mailto:bablu.dangi9788@gmail.com" className="rounded-3xl border border-white/10 bg-white/10 p-5 transition-all duration-300 hover:border-cyber/50 hover:bg-cyber/10">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Email</p>
                <p className="mt-2 font-display text-lg font-bold text-white sm:text-xl break-all">bablu.dangi9788@gmail.com</p>
              </a>
              <a href="tel:+916266007182" className="rounded-3xl border border-white/10 bg-white/10 p-5 transition-all duration-300 hover:border-cyber/50 hover:bg-cyber/10">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-400">Phone</p>
                <p className="mt-2 font-display text-xl font-bold text-white">+91 6266007182</p>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-white/10 p-5 text-center font-bold text-white transition-all duration-300 hover:border-violet/50 hover:bg-violet/10">
                  LinkedIn
                </a>
                <a href="https://github.com/" target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-white/10 p-5 text-center font-bold text-white transition-all duration-300 hover:border-violet/50 hover:bg-violet/10">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      <footer className="border-t border-white/10 px-5 py-8 text-center text-sm text-slate-400">
        <p>Designed and built with Vite, React, Tailwind CSS, and Three.js for Bablu Dangi.</p>
      </footer>
    </main>
  );
}

export default App;
