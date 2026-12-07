import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ParticleScatter from '../effects/ParticleScatter';
import LetterPortal from '../effects/LetterPortal';
import FlavorSpin from '../effects/FlavorSpin';
import HeroVideo from '../effects/HeroVideo';
import { HERO_VIDEO } from '../data/media';
import {
  ArrowUpRight, ArrowRight, BrainCircuit, Code2, Database, GitBranch,
  Rocket, ScanSearch, ServerCog, Mail, Phone, Heart, Layers,
  ChevronDown, Star, Sparkles, Monitor, Cpu, Globe2,
  Terminal, FileCode, Boxes, Cloud, Award,
  Users, TrendingUp, CheckCircle2, X, ShieldCheck, Zap,
  Sliders, Layout, Lock, Activity, MessageSquareQuote, HelpCircle, ChevronRight, Menu, PartyPopper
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

/* ═══════════════════════════════════════════════════════════════
   DATA STRUCTURES
   ═══════════════════════════════════════════════════════════════ */
const HERO_HEADLINE = [
  { text: 'Building Systems That ' },
  { text: 'Scale', className: 'underline decoration-[#000000] decoration-wavy decoration-2' },
  { text: ' & Power Value.' },
];

const NAV_ITEMS = ['About', 'Services', 'Skills', 'Projects', 'Architecture', 'Experience', 'Contact'];

const SKILLS_ROW_1 = [
  'JavaScript ES6+', 'React.js', 'Redux Toolkit', 'Node.js', 'Express.js',
  'Java 19', 'Spring Boot 3', 'REST API Architecture', 'MongoDB Atlas',
  'MySQL', 'Oracle Database', 'Agentic AI', 'RAG Pipelines', 'Vector Databases',
  'Pinecone / Milvus', 'Apache PDFBox'
];

const SKILLS_ROW_2 = [
  'AWS S3', 'Firebase Auth', 'Nginx Reverse Proxy', 'PM2 Process Clusters',
  'Docker', 'Razorpay Payments', 'STOMP WebSockets', 'TypeScript',
  'Tailwind CSS', 'Material UI', 'Git & GitHub Actions', 'Redis Caching',
  'Python 3', 'Computer Vision / YOLOv8', 'Linux VPS'
];

const SERVICES = [
  {
    num: '01',
    title: 'Full-Stack Web Architecture',
    icon: Layout,
    copy: 'Designing end-to-end web applications with modern React frontends, robust Node.js/Spring Boot APIs, and production database schemas engineered for high concurrency.',
    tags: ['React.js', 'Node.js', 'Spring Boot', 'MERN Stack', 'RESTful APIs'],
  },
  {
    num: '02',
    title: 'Agentic AI & RAG Search Engines',
    icon: BrainCircuit,
    copy: 'Integrating vector databases, semantic search pipelines, and Agentic AI workflows to query complex unstructured data, agricultural research, and document corpuses.',
    tags: ['Agentic AI', 'RAG Architecture', 'Vector DB', 'Semantic Search', 'Embeddings'],
  },
  {
    num: '03',
    title: 'Enterprise ERP & Workflows',
    icon: Sliders,
    copy: 'Building role-based organizational software for manufacturing, inventory tracking, quality assurance, multi-hierarchical access control, and automated notifications.',
    tags: ['MySQL', 'RBAC', 'Inventory ERP', 'WhatsApp API', 'Relational Schemas'],
  },
  {
    num: '04',
    title: 'DevOps & Cloud Infrastructure',
    icon: ServerCog,
    copy: 'Provisioning production VPS environments with Nginx reverse proxying, PM2 process management, Bunny CDN media delivery, AWS S3 storage, and 99%+ uptime SLAs.',
    tags: ['Hostinger VPS', 'Nginx', 'PM2', 'AWS S3', 'Bunny.net CDN'],
  },
];

const SKILL_GROUPS = [
  {
    title: 'Frontend Engineering',
    icon: Monitor,
    description: 'Pixel-perfect, performant, accessible interfaces built with modern React patterns.',
    items: ['React.js', 'Redux', 'Material UI', 'Tailwind CSS', 'HTML5 / CSS3', 'Responsive Design'],
  },
  {
    title: 'Backend & AI Systems',
    icon: BrainCircuit,
    description: 'Scalable APIs, agentic workflows, and intelligent search powered by RAG.',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'REST API Design', 'Agentic AI', 'RAG Architecture', 'Vector Database'],
  },
  {
    title: 'Data & Infrastructure',
    icon: Cloud,
    description: 'Production databases, cloud storage, and DevOps pipelines for 99%+ uptime.',
    items: ['MongoDB', 'MySQL', 'Oracle', 'AWS S3', 'Firebase', 'VPS / Nginx', 'PM2', 'Docker'],
  },
];

const SKILL_METERS = [
  { name: 'Frontend Engineering (React / Redux / Tailwind)', level: 95 },
  { name: 'Backend Development (Node.js / Express / REST APIs)', level: 92 },
  { name: 'Java & Enterprise (Spring Boot / MySQL / Oracle)', level: 88 },
  { name: 'AI & Data Systems (Agentic AI / RAG / Vector DB / MongoDB)', level: 86 },
  { name: 'Cloud & DevOps (VPS / Nginx / PM2 / AWS S3 / CDN)', level: 85 },
];

const ARCHITECTURE_PRINCIPLES = [
  {
    num: '01',
    title: 'Type Safety & API Contracts',
    icon: Code2,
    copy: 'Designing structured REST API endpoints with clear request/response DTO schemas, input validation gates, and backward-compatible versioning across updates.',
  },
  {
    num: '02',
    title: 'Optimized Querying & Vector Caching',
    icon: Database,
    copy: 'Indexing relational schemas, leveraging Redis/vector DB embeddings for low-latency searches, and optimizing join queries to keep backend latency under 100ms.',
  },
  {
    num: '03',
    title: 'Fine-Grained RBAC & Security',
    icon: Lock,
    copy: 'Implementing JWT authentication, role-based authorization hierarchies, CORS protection, rate-limiting, and encrypted payload gates for sensitive enterprise workflows.',
  },
  {
    num: '04',
    title: 'Zero-Downtime Deployment & Observability',
    icon: Activity,
    copy: 'Configuring Nginx reverse proxies with PM2 process clusters, automated log rotation, system health metrics, and CDN edge caching for global delivery.',
  },
];

const TESTIMONIALS = [
  {
    name: 'EdTech Platform Directors',
    project: 'Summer70.com',
    role: 'EdTech Platform Stakeholders',
    quote: 'Bablu single-handedly architected our entire learning platform — handling authentication, video CDN delivery, Razorpay payments, and live exam timers. The performance and 99.8% uptime exceeded all our expectations.',
  },
  {
    name: 'ICAR-CIWA Research Team',
    project: 'ICAR-CIWA NISWA',
    role: 'Government Agricultural Researchers & ICAR Scientists',
    quote: 'The national NISWA data platform Bablu engineered houses 10 Lakh+ farmer demographic records across all 36 Indian States and UTs with 500+ approved production REST APIs. The Agentic AI search has revolutionized agricultural policy planning and farmer welfare schemes.',
  },
  {
    name: 'Operations Leadership',
    project: 'ERP Excel',
    role: 'Manufacturing Executives',
    quote: 'ERP Excel digitized our entire factory workflow. From raw material intake to WhatsApp dispatch notifications, Bablu built a role-based system that simplified complex multi-tier manufacturing operations.',
  },
];

const FAQS = [
  {
    q: 'What is your core tech stack expertise?',
    a: 'My primary stack centers on MERN (MongoDB, Express.js, React.js, Node.js) and Java Spring Boot for backend systems. For AI search, I utilize Agentic AI workflows, RAG, and Vector Databases (Pinecone/Milvus). For DevOps, I work with VPS, Nginx, PM2, Docker, AWS S3, and Bunny CDN.',
  },
  {
    q: 'How do you approach Agentic AI and RAG integration?',
    a: 'I design RAG pipelines by chunking domain documents, generating vector embeddings, and indexing them in a vector database. For natural language queries, an Agentic workflow selects tool invocations, retrieves contextually relevant vectors, and generates precise, source-attributed responses.',
  },
  {
    q: 'Can you work on both frontend UI and backend architecture?',
    a: 'Yes, I am a true full-stack engineer. I handle frontend component design with React, Redux, and Tailwind CSS, while also building backend REST APIs, relational/document database schemas, security gates, and production VPS deployments.',
  },
  {
    q: 'Are you available for full-time software engineering roles?',
    a: 'Yes! I am actively open to Associate / Full-Stack Software Engineer positions as well as high-impact freelance development projects.',
  },
];

const EXPERIENCES = [
  {
    role: 'Associate Software Engineer',
    company: 'Technoboot Pvt. Ltd.',
    period: 'Apr 2025 – Present',
    location: 'Bhubaneswar, Odisha',
    current: true,
    details: [
      'Developing scalable MERN applications, REST APIs, and responsive React frontends for client products across EdTech, Government, and ERP domains.',
      'Optimized backend queries and frontend rendering to reduce load times by ~20% and improve Lighthouse scores across production applications.',
      'Resolved production bugs across applications serving 1,000+ users while maintaining >99% uptime and zero data-loss incidents.',
      'Led technical architecture decisions for new features, including AI search integration and real-time notification systems.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Credmarg Technologies Pvt. Ltd.',
    period: 'Apr 2024 – Jul 2024',
    location: 'Hyderabad, Telangana',
    current: false,
    details: [
      'Built and integrated frontend and backend modules for fintech workflows including KYC verification, loan processing, and payment dashboards.',
      'Contributed to secure, scalable product development, participated in code reviews, sprint planning, and CI/CD pipeline improvements.',
    ],
  },
  {
    role: 'Trainee Software Developer',
    company: 'Ypsilon IT Solutions',
    period: 'Dec 2022 – May 2023',
    location: 'Indore, Madhya Pradesh',
    current: false,
    details: [
      'Maintained databases, participated in code reviews, and followed Agile team development practices. Learned production workflow standards.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Govt. Nirbhay Singh Patel Science College, Indore',
    icon: Award,
  },
  {
    degree: 'Intermediate Science — 78.23%',
    institution: 'Kalidas Vidhya Niketan H.S. School, Soyat',
    icon: FileCode,
  },
  {
    degree: 'Matriculation — 86%',
    institution: 'Kalidas Vidhya Niketan H.S. School, Soyat',
    icon: CheckCircle2,
  },
];

const STATS = [
  { value: '8+', label: 'Shipped Systems', sub: 'Production Grade' },
  { value: '1000+', label: 'Active Users', sub: 'Across Live Platforms' },
  { value: '300+', label: 'REST APIs Built', sub: 'Documented & Scalable' },
  { value: '99.8%', label: 'Uptime SLA', sub: 'VPS & Cloud Infrastructure' },
];

function SectionDivider() {
  return <div className="border-t border-[#000000]/10 my-12" aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-16 max-w-4xl text-center">
      <span className="partiful-pill mb-4 inline-flex items-center gap-1.5 uppercase font-mono text-[11px] tracking-wider text-[#000000]">
        <Sparkles size={12} /> {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#000000] sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-[#666666] md:text-lg">{description}</p>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PARTIFUL NAVBAR
   ═══════════════════════════════════════════════════════════════ */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('About');

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#000000]/10 bg-[#ffffff]/95 backdrop-blur-md px-4 py-3.5 sm:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto flex max-w-[1700px] items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-3" aria-label="Bablu Dangi">
          <div className="flex size-10 items-center justify-center rounded-lg bg-[#000000] text-[#ffffff] font-display text-sm font-black transition-transform group-hover:scale-105">
            BD
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-[#000000] leading-none">
              BABLU DANGI
            </span>
            <span className="mt-1 text-[10px] font-mono font-medium tracking-wider text-[#666666] uppercase">
              Full Stack Engineer
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setActiveItem(item)}
              className={`rounded px-4 py-2 text-sm font-semibold transition-all ${
                activeItem === item
                  ? 'text-[#d9c58b] bg-[#000000] rounded-md font-bold'
                  : 'text-[#333333] hover:text-[#000000] hover:bg-black/5'
              }`}
            >
              {item}
            </a>
          ))}
          <Link
            to="/projects"
            className="ml-2 rounded-lg bg-[#000000] px-4 py-2 text-xs font-bold text-[#ffffff] transition-all hover:opacity-85"
          >
            All Projects (8)
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="mailto:bablu.dangi9788@gmail.com"
            className="btn-partiful-primary hidden sm:inline-flex"
          >
            <Mail size={14} />
            <span>Hire Me</span>
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg border border-[#000000] bg-white text-[#000000] lg:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-x-4 top-16 z-50 lg:hidden rounded-2xl border border-[#000000]/15 bg-[#ffffff] p-6 shadow-2xl">
          <div className="grid gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-bold text-[#000000] hover:bg-black/5"
              >
                <span>{item}</span>
                <ChevronRight size={16} className="text-[#666666]" />
              </a>
            ))}
            <Link
              to="/projects"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between rounded-lg bg-[#000000] px-4 py-3 text-sm font-bold text-[#ffffff]"
            >
              <span>Explore All Projects (8)</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ULTRA-PREMIUM HERO SECTION — PARTIFUL PHOTOGRAPHY & DEPTH
   ═══════════════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section id="top" className="relative w-full border-b border-[#000000]/10 overflow-hidden bg-white">
      {/* Full-bleed hero photography with Party Pink overlay */}
      <div className="relative min-h-[580px] sm:min-h-[620px] lg:min-h-[660px] w-full flex items-center px-4 py-16 sm:px-8 lg:px-12 xl:px-16">
        <img
          src="/images/partiful_hero.jpg"
          alt="Tech collaboration and celebration party"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Optional AI-generated hero loop (renders nothing if the file isn't there) */}
        <HeroVideo src={HERO_VIDEO} />
        {/* Party Pink to Mauve Gradient Overlay */}
        <div className="absolute inset-0 hero-photography-overlay" />
        {/* Particle Scatter: dots that scatter from the cursor and spring back */}
        <ParticleScatter className="z-[5]" />

        <div className="relative z-10 mx-auto w-full max-w-[1700px]">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.95fr] items-center">
            {/* Headline column */}
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full bg-[#000000] text-[#ffffff] px-4 py-2 text-xs font-bold uppercase tracking-wider mb-6 shadow-lg">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                <span>Full-Stack & AI Systems Engineer • 2+ Years Experience</span>
              </div>

              {/* Letter Portal: letters fly out of a glowing ring; hover to replay */}
              <LetterPortal
                as="h1"
                segments={HERO_HEADLINE}
                className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-[#000000] leading-[1.04]"
              />

              <p className="mt-6 text-base sm:text-xl font-medium leading-relaxed text-[#111111] max-w-2xl">
                Specialized in high-concurrency MERN, Java Spring Boot backends, Agentic AI search architectures, and zero-downtime production cloud deployments.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/projects" className="btn-partiful-primary text-base px-8 py-3.5 shadow-lg hover:scale-105">
                  <span>Explore All Projects (8)</span>
                  <ArrowRight size={17} />
                </Link>
                <a href="#projects" className="btn-partiful-white text-base px-7 py-3.5 shadow-md">
                  <span>Featured Systems</span>
                </a>
                <a
                  href="mailto:bablu.dangi9788@gmail.com"
                  className="btn-partiful-ghost text-base px-6 py-3.5 bg-white/80 backdrop-blur"
                >
                  <Mail size={16} />
                  <span>Get In Touch</span>
                </a>
              </div>
            </div>

            {/* Premium Tilted Cards Showcase */}
            <div className="hidden lg:flex flex-col gap-5">
              <div className="partiful-card rotate-tilt-right p-7 max-w-md ml-auto bg-white/95 backdrop-blur-md shadow-2xl border border-black/15">
                <div className="flex items-center justify-between mb-4">
                  <span className="partiful-pill bg-emerald-50 text-emerald-900 border-emerald-200 text-xs">
                    <CheckCircle2 size={13} className="text-emerald-600" /> Active Candidate
                  </span>
                  <span className="font-mono text-xs font-bold text-[#666666]">Associate Engineer</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#000000]">Bablu Dangi</h3>
                <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">
                  Proven track record in high-concurrency EdTech, Government agricultural AI, and multi-tier enterprise ERP.
                </p>
                <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between text-xs font-semibold text-[#333333]">
                  <span>📍 Bhubaneswar / Remote</span>
                  <span className="text-[#000000] font-black">99.8% Uptime Record</span>
                </div>
              </div>

              <div className="partiful-card rotate-tilt-left p-6 max-w-md ml-auto bg-white/95 backdrop-blur-md shadow-2xl border border-black/15">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="grid size-11 place-items-center rounded-xl bg-black text-white text-sm font-black shadow">
                      8+
                    </div>
                    <div>
                      <p className="text-sm font-bold text-black">Shipped Systems</p>
                      <p className="text-xs text-[#666666]">1,000+ Active Platform Users</p>
                    </div>
                  </div>
                  <span className="partiful-pill text-[11px] font-mono font-bold bg-[#f8c4ff]/40 border-[#f8c4ff]">
                    Verified Builds
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Banner */}
      <div className="w-full bg-[#ffffff] border-t border-[#000000]/10 px-4 py-8 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-[1700px] grid grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center sm:text-left border-r last:border-none border-black/10 pr-4">
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-[#000000]">{s.value}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[#000000] mt-1">{s.label}</p>
              <p className="text-[11px] text-[#666666]">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   INFINITE SEAMLESS SKILLS MARQUEE (TWO ROWS)
   ═══════════════════════════════════════════════════════════════ */
function SkillsMarqueeSection() {
  return (
    <section className="w-full bg-[#ffffff] border-b border-[#000000]/10 py-8 overflow-hidden">
      <div className="mx-auto max-w-[1700px] px-4 sm:px-8 mb-5 flex items-center justify-between">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#666666]">
          Core Tech Stack & Ecosystem
        </span>
        <span className="text-xs font-semibold text-[#888888] hidden sm:inline-block">
          Continuous Integration • 25+ Technologies
        </span>
      </div>

      {/* Row 1 — Moving Left */}
      <div className="marquee-mask overflow-hidden py-1.5">
        <div className="animate-marquee-left flex gap-3">
          {[...SKILLS_ROW_1, ...SKILLS_ROW_1].map((skill, index) => (
            <div
              key={`row1-${skill}-${index}`}
              className="partiful-card px-5 py-2.5 rounded-full border border-black/10 bg-white hover:border-black transition-all flex items-center gap-2 shrink-0 cursor-default shadow-sm"
            >
              <span className="size-2 rounded-full bg-black shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-[#000000] whitespace-nowrap">{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — Moving Right */}
      <div className="marquee-mask overflow-hidden py-1.5 mt-3">
        <div className="animate-marquee-right flex gap-3">
          {[...SKILLS_ROW_2, ...SKILLS_ROW_2].map((skill, index) => (
            <div
              key={`row2-${skill}-${index}`}
              className="partiful-card px-5 py-2.5 rounded-full border border-black/10 bg-[#fbfbfb] hover:border-black transition-all flex items-center gap-2 shrink-0 cursor-default shadow-sm"
            >
              <span className="size-2 rounded-full bg-black/40 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-[#222222] whitespace-nowrap">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SERVICES SECTION (PERIWINKLE GRADIENT WASH)
   ═══════════════════════════════════════════════════════════════ */
function ServicesSection() {
  return (
    <section id="services" className="w-full section-periwinkle-wash px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
      <div className="mx-auto max-w-[1700px]">
        <SectionHeading
          eyebrow="Services"
          title="Engineering solutions I deliver for products & teams."
          description="Whether building a new platform from scratch or scaling an existing system, I bring full-stack architecture, clean code, and operational ownership."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="partiful-card p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                    <s.icon size={22} />
                  </div>
                  <span className="font-mono text-xl font-bold text-[#999999]">{s.num}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#000000] mb-3">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#666666]">{s.copy}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-1.5 pt-4 border-t border-[#000000]/10">
                {s.tags.map((t) => (
                  <span key={t} className="partiful-pill text-[11px]">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SKILLS SECTION (PURE WHITE CANVAS)
   ═══════════════════════════════════════════════════════════════ */
function SkillMatrixSection() {
  return (
    <section id="skills" className="w-full bg-[#ffffff] px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
      <div className="mx-auto max-w-[1700px]">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Technical stack shaped by deployed work."
          description="Chosen for reliable performance in production environments."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="grid gap-5">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="partiful-card p-8 bg-white">
                <div className="flex items-center gap-3.5 mb-2">
                  <div className="grid size-10 place-items-center rounded-lg bg-black text-white">
                    <g.icon size={20} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#000000]">{g.title}</h3>
                </div>
                <p className="text-sm text-[#666666] mt-2">{g.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span key={item} className="partiful-pill text-xs font-bold">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="partiful-card p-8 sm:p-10 flex flex-col justify-between bg-white">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#000000] mb-2">Core Proficiency</h3>
              <p className="text-sm text-[#666666] mb-8">Quantitative rating across primary engineering domains based on deployed codebases.</p>
              <div className="grid gap-6">
                {SKILL_METERS.map((m) => (
                  <div key={m.name}>
                    <div className="flex justify-between text-xs font-bold text-[#000000] mb-2">
                      <span>{m.name}</span>
                      <span>{m.level}%</span>
                    </div>
                    <div className="w-full bg-black/10 h-2.5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-[#000000]" style={{ width: `${m.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FEATURED PROJECT CARD (PARTIFUL EDITORIAL CARD)
   ═══════════════════════════════════════════════════════════════ */
function ProjectCard({ project, index }) {
  return (
    <div className="partiful-card rounded-3xl p-6 sm:p-10 border border-black/10 bg-white">
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-3.5">
          <span className="rounded-full bg-black text-white px-3.5 py-1 font-mono text-xs font-bold">
            FEATURED 0{index + 1}
          </span>
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#666666]">{project.label}</p>
            <Link to={`/projects/${project.id}`}>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#000000] hover:underline mt-0.5">
                {project.name}
              </h3>
            </Link>
          </div>
        </div>
        <span className="partiful-pill text-xs font-bold">
          {project.badge}
        </span>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 items-center">
        <div>
          <div className="h-64 sm:h-80 w-full overflow-hidden rounded-2xl border border-black/10 relative shadow-md">
            <img src={project.image} alt={project.imageAlt} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
          </div>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#333333] font-medium">{project.impact}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`/projects/${project.id}`} className="btn-partiful-primary">
              <span>View Case Study</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="btn-partiful-ghost"
            >
              <span>Visit Live System</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((s) => (
              <span key={s} className="partiful-pill text-xs font-bold">{s}</span>
            ))}
          </div>
          <div className="grid gap-3">
            {project.points.map((point, i) => (
              <div key={i} className="flex items-start gap-3.5 rounded-xl border border-black/5 bg-black/[0.02] p-4">
                <CheckCircle2 size={20} className="text-[#000000] shrink-0 mt-0.5" />
                <p className="text-sm text-[#444444] leading-relaxed font-medium">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ArchitectureSection() {
  return (
    <section id="architecture" className="w-full section-periwinkle-wash px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
      <div className="mx-auto max-w-[1700px]">
        <SectionHeading
          eyebrow="Architecture"
          title="Core engineering principles behind every build."
          description="Software should be simple to reason about, secure by default, and resilient under load."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {ARCHITECTURE_PRINCIPLES.map((p) => (
            <div key={p.title} className="partiful-card p-8 sm:p-10 bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="grid size-12 place-items-center rounded-xl bg-black text-white">
                  <p.icon size={22} />
                </div>
                <span className="font-mono text-2xl font-bold text-[#999999]">{p.num}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#000000] mb-2">{p.title}</h3>
              <p className="text-base leading-relaxed text-[#666666]">{p.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="w-full bg-[#ffffff] px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
      <div className="mx-auto max-w-[1700px]">
        <SectionHeading
          eyebrow="Stakeholder Impact"
          title="What stakeholders say about shipped software."
          description="Delivering measurable business value across EdTech, government research, and manufacturing ERP."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div key={t.project} className="partiful-card p-8 flex flex-col justify-between bg-white">
              <div>
                <MessageSquareQuote size={32} className="text-[#000000] mb-4" />
                <p className="text-base leading-relaxed text-[#444444] italic">"{t.quote}"</p>
              </div>
              <div className="mt-8 pt-5 border-t border-black/10">
                <p className="text-base font-bold text-[#000000]">{t.name}</p>
                <p className="text-xs text-[#666666] font-semibold">{t.project}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full section-pink-wash px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked technical questions."
          description="Direct answers about my full-stack workflow, AI search implementations, and availability."
        />
        <div className="grid gap-4">
          {FAQS.map((faq, idx) => (
            <div key={faq.q} className="partiful-card overflow-hidden bg-white">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="w-full flex items-center justify-between p-6 text-left font-display text-lg font-bold text-[#000000]"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle size={20} className="text-[#000000] shrink-0" />
                  {faq.q}
                </span>
                <ChevronRight size={20} className={`shrink-0 transition-transform ${openIndex === idx ? 'rotate-90 text-[#000000]' : 'text-[#999999]'}`} />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 pt-1 text-base leading-relaxed text-[#555555] border-t border-black/10">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PARTIFUL FOOTER
   ═══════════════════════════════════════════════════════════════ */
function PremiumFooter() {
  const navLinks = NAV_ITEMS.map((n) => ({ label: n, href: `#${n.toLowerCase()}` }));
  const projectLinks = PROJECTS.map((p) => ({ label: p.name, href: p.href, badge: p.badge }));

  return (
    <footer className="bg-[#ffffff] pt-20 pb-12 px-4 sm:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto max-w-[1700px]">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr] pb-12 border-b border-[#000000]/10">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#000000] text-[#ffffff] font-display text-sm font-black">
                BD
              </div>
              <span className="font-display text-xl font-bold text-[#000000]">BABLU DANGI</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#666666] max-w-sm">
              Full-stack engineer specializing in MERN, Java Spring Boot, Agentic AI, RAG architecture, and production DevOps infrastructure.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#000000]">Navigation</h4>
            <ul className="grid gap-2 text-sm text-[#666666]">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-[#000000] font-medium">{l.label}</a>
                </li>
              ))}
              <li>
                <Link to="/projects" className="text-[#000000] hover:underline font-bold">
                  All Projects (8) →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#000000]">Featured Projects</h4>
            <ul className="grid gap-2 text-sm text-[#666666]">
              {projectLinks.slice(0, 5).map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noreferrer" className="hover:text-[#000000] font-medium">{p.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#000000]">Direct Contact</h4>
            <p className="text-sm text-[#000000] font-mono font-bold">bablu.dangi9788@gmail.com</p>
            <p className="text-sm text-[#000000] mt-1 font-mono font-bold">+91 6266 007 182</p>
            <div className="flex gap-2.5 mt-4">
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
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row text-xs text-[#666666]">
          <p>© {new Date().getFullYear()} Bablu Dangi. Built with celebration and precision.</p>
          <a href="#top" className="hover:text-[#000000] font-bold">Back to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN HOME APP WITH LENIS SMOOTH SCROLL
   ═══════════════════════════════════════════════════════════════ */
export default function Home() {
  // Smooth scroll, Jelly Scroll and Gravity drops are provided globally by <EffectsRoot />
  return (
    <div className="min-h-screen bg-[#ffffff] text-[#000000]">
      {/* Top Announcement Banner (Party Pink gradient) */}
      <div className="partiful-banner py-2.5 px-4 text-center text-xs sm:text-sm font-semibold border-b border-black/10">
        🎉 Full-Stack & AI Systems Engineer Portfolio — 2+ Years Experience • Open for High-Impact Roles
      </div>

      <Navbar />
      <HeroSection />
      <SkillsMarqueeSection />

      {/* ABOUT */}
      <section id="about" className="w-full bg-[#ffffff] px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px]">
          <SectionHeading
            eyebrow="About"
            title="I turn complex requirements into calm, useful systems."
            description="The goal is making the user experience intuitive while the underlying architecture handles the scale, security, and concurrency."
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="partiful-card p-8 md:p-12 flex flex-col justify-between bg-white">
              <div>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-black text-white"><GitBranch size={18} /></span>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#000000]">Engineering Workflow</p>
                </div>
                <h3 className="mt-6 font-display text-3xl sm:text-4xl font-bold text-[#000000] leading-tight">From first signal to a system people can depend on.</h3>
                <p className="mt-4 leading-relaxed text-[#555555] text-base sm:text-lg">I work across the full product surface: clarify the problem, model the data, build the interface, then take ownership of deployment and monitoring.</p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    [ScanSearch, '01', 'Understand', 'Users, rules, constraints'],
                    [Code2, '02', 'Build', 'Interfaces, APIs, tests'],
                    [Rocket, '03', 'Operate', 'Deploy, monitor, scale'],
                  ].map(([Icon, num, title, desc]) => (
                    <div key={num} className="rounded-2xl border border-black/10 bg-black/[0.02] p-5">
                      <div className="flex items-center justify-between text-[#000000]"><Icon size={18} /><span className="font-mono text-[10px] font-bold">{num}</span></div>
                      <p className="mt-3 font-display text-lg font-bold text-[#000000]">{title}</p>
                      <p className="mt-1 text-xs text-[#666666] leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-10">
                {['MERN', 'SPRING BOOT', 'AGENTIC AI', 'DEVOPS', 'RAG', 'CLOUD'].map((t) => (
                  <span key={t} className="partiful-pill text-[10px] font-mono font-bold">{t}</span>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {[
                [ServerCog, 'Production Ownership', 'Solo-architected and deployed live EdTech platform with payments, auth, video CDN, and assessments.'],
                [Database, 'National Farmer Data Lake (10L+ Records)', 'Built NISWA for ICAR-CIWA: nationwide data engine covering 10 Lakh+ farmers across 36 States/UTs with 500+ approved REST APIs, AWS S3, and Firebase auth.'],
                [BrainCircuit, 'AI Search Layer', 'Designed Agentic AI and RAG-based natural language querying over research datasets using vector embeddings.'],
              ].map(([Icon, title, desc]) => (
                <div key={title} className="partiful-card p-6 sm:p-7 flex gap-4 bg-white">
                  <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-black text-white"><Icon size={20} /></div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#000000]">{title}</h3>
                    <p className="mt-1.5 text-sm text-[#555555] leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServicesSection />
      <SkillMatrixSection />

      {/* FEATURED PROJECTS ON HOME */}
      <section id="projects" className="w-full section-periwinkle-wash px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px]">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Flagship systems with live users and production constraints."
            description="Focusing on architecture, delivery, security, data, and practical impact."
          />

          <div className="grid gap-10">
            {PROJECTS.filter(p => p.id === 'icar-ciwa-niswa' || p.id === 'summer70').map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/projects"
              className="btn-partiful-primary text-base sm:text-lg px-10 py-4 shadow-lg hover:scale-105"
            >
              <span>Explore All Projects & Case Studies ({PROJECTS.length})</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FLAVOR SPIN */}
      <section id="flavors" className="relative w-full overflow-hidden bg-[#ffffff] px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px]">
          <SectionHeading
            eyebrow="Pick a Flavor"
            title="Spin through the systems I've shipped."
            description="Drag the ring, use the arrows, or hit spin — every flavor is a real production project."
          />
          <FlavorSpin />
        </div>
      </section>

      <ArchitectureSection />
      <TestimonialsSection />

      {/* EXPERIENCE */}
      <section id="experience" className="w-full bg-[#ffffff] px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px]">
          <SectionHeading
            eyebrow="Career Experience"
            title="Timeline of building production systems."
            description="From trainee to associate engineer — each role taught me something about shipping reliable software at scale."
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.55fr]">
            <div className="grid gap-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.company} className="partiful-card p-7 bg-white">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#000000]">{exp.role}</h3>
                      <p className="text-sm font-semibold text-[#666666] mt-0.5">{exp.company}</p>
                    </div>
                    <p className="text-xs font-mono text-[#999999]">{exp.period}</p>
                  </div>
                  <div className="mt-4 grid gap-2.5">
                    {exp.details.map((d, i) => (
                      <p key={i} className="text-sm sm:text-base text-[#444444] pl-4 border-l-2 border-black leading-relaxed">{d}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="partiful-card p-8 h-fit bg-white">
              <h3 className="font-display text-2xl font-bold text-[#000000] mb-6">Education</h3>
              <div className="grid gap-4">
                {EDUCATION.map((e) => (
                  <div key={e.degree} className="rounded-2xl border border-black/10 bg-black/[0.02] p-5">
                    <p className="text-sm sm:text-base font-bold text-[#000000]">{e.degree}</p>
                    <p className="mt-1 text-xs text-[#666666]">{e.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />

      {/* CONTACT */}
      <section id="contact" className="w-full section-pink-wash px-4 py-24 sm:px-8 lg:px-12 xl:px-16 border-b border-[#000000]/10">
        <div className="mx-auto max-w-[1700px]">
          <div className="partiful-card rounded-3xl p-8 md:p-14 border border-black/10 bg-white shadow-xl">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="partiful-pill text-xs font-bold uppercase mb-4">Direct Contact</span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#000000]">Let's build something production-ready.</h2>
                <p className="mt-4 text-[#555555] text-base sm:text-lg max-w-lg">Available for full-stack engineering roles, high-concurrency systems, and scalable digital product delivery.</p>
              </div>
              <div className="grid gap-4">
                <a href="mailto:bablu.dangi9788@gmail.com" className="partiful-card p-6 hover:border-black transition-all bg-white">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#666666]">Email</p>
                  <p className="text-base sm:text-xl font-bold text-[#000000] mt-1 font-mono">bablu.dangi9788@gmail.com</p>
                </a>
                <a href="tel:+916266007182" className="partiful-card p-6 hover:border-black transition-all bg-white">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#666666]">Phone</p>
                  <p className="text-base sm:text-xl font-bold text-[#000000] mt-1 font-mono">+91 6266 007 182</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PremiumFooter />
    </div>
  );
}
