import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import {
  ArrowUpRight, ArrowRight, BrainCircuit, Code2, Database, GitBranch,
  Rocket, ScanSearch, ServerCog, Mail, Phone, Heart, Layers,
  ChevronDown, Star, Sparkles, Monitor, Cpu, Globe2,
  Terminal, FileCode, Boxes, Cloud, Award,
  Users, TrendingUp, CheckCircle2, X, ShieldCheck, Zap,
  Sliders, Layout, Lock, Activity, MessageSquareQuote, HelpCircle, ChevronRight, Menu
} from 'lucide-react';
import Water from '@/components/ui/water';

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
   DATA
   ═══════════════════════════════════════════════════════════════ */
const NAV_ITEMS = ['About', 'Services', 'Skills', 'Projects', 'Architecture', 'Experience', 'Contact'];

const SKILLS_MARQUEE = [
  'JavaScript ES6+', 'React.js', 'Redux', 'Material UI', 'Node.js', 'Express.js',
  'Spring Boot', 'REST APIs', 'MongoDB', 'MySQL', 'Oracle', 'Vector DB',
  'Agentic AI', 'RAG', 'AWS S3', 'Firebase', 'Nginx', 'PM2', 'Razorpay', 'RBAC',
  'Tailwind CSS', 'Git', 'Docker', 'CI/CD',
];

const SERVICES = [
  {
    num: '01',
    title: 'Full-Stack Web Architecture',
    icon: Layout,
    accent: '#00f5d4',
    copy: 'Designing end-to-end web applications with modern React frontends, robust Node.js/Spring Boot APIs, and production database schemas engineered for high concurrency.',
    tags: ['React.js', 'Node.js', 'Spring Boot', 'MERN Stack', 'RESTful APIs'],
  },
  {
    num: '02',
    title: 'Agentic AI & RAG Search Engines',
    icon: BrainCircuit,
    accent: '#8b5cf6',
    copy: 'Integrating vector databases, semantic search pipelines, and Agentic AI workflows to query complex unstructured data, agricultural research, and document corpuses.',
    tags: ['Agentic AI', 'RAG Architecture', 'Vector DB', 'Semantic Search', 'Embeddings'],
  },
  {
    num: '03',
    title: 'Enterprise ERP & Workflows',
    icon: Sliders,
    accent: '#fbbf24',
    copy: 'Building role-based organizational software for manufacturing, inventory tracking, quality assurance, multi-hierarchical access control, and automated notifications.',
    tags: ['MySQL', 'RBAC', 'Inventory ERP', 'WhatsApp API', 'Relational Schemas'],
  },
  {
    num: '04',
    title: 'DevOps & Cloud Infrastructure',
    icon: ServerCog,
    accent: '#ec4899',
    copy: 'Provisioning production VPS environments with Nginx reverse proxying, PM2 process management, Bunny CDN media delivery, AWS S3 storage, and 99%+ uptime SLAs.',
    tags: ['Hostinger VPS', 'Nginx', 'PM2', 'AWS S3', 'Bunny.net CDN'],
  },
];

const SKILL_GROUPS = [
  {
    title: 'Frontend Engineering',
    icon: Monitor,
    accent: '#00f5d4',
    description: 'Pixel-perfect, performant, accessible interfaces built with modern React patterns.',
    items: ['React.js', 'Redux', 'Material UI', 'Tailwind CSS', 'HTML5 / CSS3', 'Responsive Design', 'Framer Motion'],
  },
  {
    title: 'Backend & AI Systems',
    icon: BrainCircuit,
    accent: '#8b5cf6',
    description: 'Scalable APIs, agentic workflows, and intelligent search powered by RAG.',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'REST API Design', 'Agentic AI', 'RAG Architecture', 'Vector Database'],
  },
  {
    title: 'Data & Infrastructure',
    icon: Cloud,
    accent: '#fbbf24',
    description: 'Production databases, cloud storage, and DevOps pipelines for 99%+ uptime.',
    items: ['MongoDB', 'MySQL', 'Oracle', 'AWS S3', 'Firebase', 'VPS / Nginx', 'PM2', 'Docker'],
  },
];

const SKILL_METERS = [
  { name: 'Frontend Engineering (React / Redux / Tailwind)', level: 95, color: '#00f5d4' },
  { name: 'Backend Development (Node.js / Express / REST APIs)', level: 92, color: '#8b5cf6' },
  { name: 'Java & Enterprise (Spring Boot / MySQL / Oracle)', level: 88, color: '#fbbf24' },
  { name: 'AI & Data Systems (Agentic AI / RAG / Vector DB / MongoDB)', level: 86, color: '#ec4899' },
  { name: 'Cloud & DevOps (VPS / Nginx / PM2 / AWS S3 / CDN)', level: 85, color: '#3b82f6' },
];

const PROJECTS = [
  {
    name: 'Summer70',
    label: 'Solo EdTech Platform',
    badge: 'Production',
    href: 'https://summer70.com',
    visual: 'learning',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Student learning with laptop',
    stack: ['MERN', 'Redux', 'Material UI', 'VPS', 'Nginx', 'Razorpay', 'Bunny.net CDN'],
    impact: 'End-to-end learning platform with paid access, video delivery, assessments, and production deployment serving hundreds of students.',
    points: [
      'Architected and deployed a scalable MERN platform on Hostinger VPS with Nginx reverse proxy and PM2 process management for zero-downtime operation.',
      'Integrated Bunny.net CDN for low-latency HD lecture delivery with secure upload pipelines, CORS handling, and adaptive streaming for 3G+ connections.',
      'Built OTP authentication, Razorpay payment gateway, course access gates, timed assessments with negative marking, and real-time analytics dashboard.',
    ],
    metrics: { users: '500+', apis: '120+', uptime: '99.8%' },
  },
  {
    name: 'ICAR-CIWA NISWA',
    label: 'Government Research Platform',
    badge: 'Production',
    href: 'https://icar-ciwa-niswa.in',
    visual: 'ai-search',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Circuit board close-up',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'Firebase', 'AWS S3', 'Agentic AI', 'RAG'],
    impact: 'National agricultural data platform powering policy research with natural-language AI search over gender-disaggregated farm datasets.',
    points: [
      'Built a full-stack database platform for high-volume gender-disaggregated farm data with complex relational schemas and multi-stakeholder access controls.',
      'Designed AI search engine using Agentic workflows, RAG (Retrieval Augmented Generation), and vector database for natural-language querying over policy documents.',
      'Delivered optimized MySQL schemas, 300+ REST APIs, S3 media storage, Firebase auth, and production VPS deployment with monitoring and backup pipelines.',
    ],
    metrics: { users: '1000+', apis: '300+', uptime: '99.5%' },
  },
  {
    name: 'ERP Excel',
    label: 'Manufacturing ERP',
    badge: 'Production',
    href: 'https://erp-excel.tech',
    visual: 'erp',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Manufacturing facility operations',
    stack: ['MERN', 'MySQL', 'RBAC', 'WhatsApp Integration', 'VPS'],
    impact: 'Custom ERP system for manufacturing operations — inventory management, production tracking, reporting, and multi-role organizational workflows.',
    points: [
      'Translated complex manufacturing requirements into structured digital workflows covering raw materials, production batches, quality checks, and shipping.',
      'Implemented secure role-based access control (RBAC) for multi-user organizational hierarchies — from factory floor operators to management dashboards.',
      'Engineered relational schemas for interconnected enterprise data and built real-time reporting with WhatsApp notification integration for critical alerts.',
    ],
    metrics: { users: '200+', apis: '150+', uptime: '99.9%' },
  },
  {
    name: 'AKG Properties',
    label: 'Real Estate Platform',
    badge: 'Client',
    href: 'https://akg-property.vercel.app/',
    visual: 'property',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern luxury building',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Responsive Design', 'SEO', 'Vercel'],
    impact: 'Premium real estate web platform for the Aadish Kamakshi Group — supporting buy, sell, rent services with 5-step property verification and corporate gold-accent design.',
    points: [
      'Built a premium corporate-grade landing platform with gold-accent dark theme, grid-based service layouts, and modular card components for property listings.',
      'Engineered multi-division service architecture (Property, Finance, Import/Export) with dynamic "Coming Soon" and "Active" module states and CTA routing.',
      'Implemented testimonials carousel, trust verification checklist, responsive property category sections, and SEO-optimized meta structure for organic discovery.',
    ],
    metrics: { views: '2K+', sections: '12+', score: '95 SEO' },
  },
  {
    name: 'Travel Culture',
    label: 'Travel & Tourism Platform',
    badge: 'Client',
    href: 'https://trave-culture.vercel.app/',
    visual: 'travel',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Scenic travel destination',
    stack: ['React', 'Vite', 'Dark/Light Theme', 'Carousel UI', 'WhatsApp API', 'Vercel'],
    impact: 'Full-featured travel agency platform with immersive hero carousels, tour packages with pricing, destination search, and WhatsApp-integrated booking.',
    points: [
      'Developed immersive multi-slide hero carousel with thumbnail navigation, destination search filters, and category-based tour discovery for 50+ destinations.',
      'Built featured tour package listings with discount badges, pricing breakdowns, IATA accreditation badges, and traveler review dashboards with ratings.',
      'Integrated WhatsApp floating action for instant itinerary planning, implemented light/dark theme toggle with smooth CSS transitions, and mobile-first design.',
    ],
    metrics: { destinations: '50+', packages: '30+', theme: '2 modes' },
  },
  {
    name: 'AURÉA Living',
    label: 'E-Commerce / Home Décor',
    badge: 'Client',
    href: 'https://homedecor-pi.vercel.app/',
    visual: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Elegant interior design',
    stack: ['React', 'Vite', 'Product Catalog', 'Snap Scroll', 'Cart System', 'Vercel'],
    impact: 'Luxury e-commerce storefront for handcrafted home furnishings — editorial-grade minimalist design, horizontal snap-scroll catalogs, and social-proof gallery.',
    points: [
      'Crafted luxury editorial-grade storefront with monochromatic dark theme, elegant serif typography, spacious whitespace-driven layouts, and premium micro-animations.',
      'Built horizontal snap-scroll product catalogs with zoom-on-hover effects, quick-add cart triggers, structured pricing cards with star ratings and material tags.',
      'Implemented social proof gallery (#AUREALiving), community favorites slider, multi-column footer with Shop/Brand/Support categorization, and newsletter capture.',
    ],
    metrics: { products: '80+', categories: '8+', design: 'Editorial' },
  },
];

const ARCHITECTURE_PRINCIPLES = [
  {
    num: '01',
    title: 'Type Safety & API Contracts',
    icon: Code2,
    accent: '#00f5d4',
    copy: 'Designing structured REST API endpoints with clear request/response DTO schemas, input validation gates, and backward-compatible versioning across updates.',
  },
  {
    num: '02',
    title: 'Optimized Querying & Vector Caching',
    icon: Database,
    accent: '#8b5cf6',
    copy: 'Indexing relational schemas, leveraging Redis/vector DB embeddings for low-latency searches, and optimizing join queries to keep backend latency under 100ms.',
  },
  {
    num: '03',
    title: 'Fine-Grained RBAC & Security',
    icon: Lock,
    accent: '#fbbf24',
    copy: 'Implementing JWT authentication, role-based authorization hierarchies, CORS protection, rate-limiting, and encrypted payload gates for sensitive enterprise workflows.',
  },
  {
    num: '04',
    title: 'Zero-Downtime Deployment & Observability',
    icon: Activity,
    accent: '#ec4899',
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
    role: 'Government Agricultural Researchers',
    quote: 'The AI search system and 300+ REST APIs Bablu engineered transformed how policy researchers query complex farm data. Natural-language search over agricultural documents has saved hundreds of hours of manual research.',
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
  { value: '6+', label: 'Projects Shipped', icon: Boxes },
  { value: '1000+', label: 'Users Served', icon: Users },
  { value: '300+', label: 'REST APIs Built', icon: Terminal },
  { value: '99%+', label: 'Uptime Record', icon: TrendingUp },
];

/* ═══════════════════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════════════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i = 0) => ({
    opacity: 1, scale: 1,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ═══════════════════════════════════════════════════════════════
   UTILITY HOOKS
   ═══════════════════════════════════════════════════════════════ */
function useMotionInView(options = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px', ...options });
  return [ref, inView];
}

/* ═══════════════════════════════════════════════════════════════
   ANIMATED CODING BG & FLOATING SNIPPETS
   ═══════════════════════════════════════════════════════════════ */
function AnimatedCodeStreams() {
  const codeLines = [
    'async function queryRAG(vector) { return await pinecone.search(vector); }',
    'const app = express(); app.use(cors()); app.use(express.json());',
    'SELECT * FROM gender_disaggregated_data WHERE state = "Odisha";',
    'const [state, dispatch] = useReducer(reducer, initialState);',
    '@RestController @RequestMapping("/api/v1/auth") public class AuthController {}',
    'docker run -d -p 80:80 --name nginx-proxy my-app:latest',
    'const embedding = await openai.embeddings.create({ input: query });',
    'pm2 start server.js --name "summer70-api" -i max',
    'git commit -m "feat: agentic AI RAG search pipeline implementation"',
    'const res = await razorpay.orders.create({ amount: 49900, currency: "INR" });',
  ];

  return (
    <div className="coding-bg-stream" aria-hidden="true">
      {codeLines.map((line, idx) => (
        <div
          key={idx}
          className="code-line-float text-[#00f5d4]"
          style={{
            left: `${(idx * 10) % 90}%`,
            animationDuration: `${18 + (idx % 5) * 6}s`,
            animationDelay: `${idx * 2}s`,
          }}
        >
          <span className="text-[#8b5cf6]">&gt;</span> {line}
        </div>
      ))}

      {/* Floating Code Window 1 */}
      <div className="floating-code-card hidden lg:block top-[22%] right-[4%] w-[320px] p-4">
        <div className="flex items-center gap-1.5 mb-3 border-b border-white/10 pb-2">
          <span className="size-2.5 rounded-full bg-red-500/80" />
          <span className="size-2.5 rounded-full bg-yellow-500/80" />
          <span className="size-2.5 rounded-full bg-green-500/80" />
          <span className="ml-2 text-[10px] text-slate-400 font-mono">ragEngine.ts</span>
        </div>
        <p className="text-[11px] text-[#00f5d4]"><span className="text-[#ec4899]">const</span> agent = <span className="text-[#fbbf24]">createAgent</span>(&#123;</p>
        <p className="text-[11px] text-slate-300 pl-3">tools: [vectorSearch, sqlQuery],</p>
        <p className="text-[11px] text-slate-300 pl-3">model: <span className="text-[#8b5cf6]">'gpt-4o'</span></p>
        <p className="text-[11px] text-[#00f5d4]">&#125;);</p>
      </div>

      {/* Floating Code Window 2 */}
      <div className="floating-code-card hidden lg:block top-[65%] left-[3%] w-[300px] p-4" style={{ animationDelay: '4s' }}>
        <div className="flex items-center gap-1.5 mb-3 border-b border-white/10 pb-2">
          <span className="size-2.5 rounded-full bg-red-500/80" />
          <span className="size-2.5 rounded-full bg-yellow-500/80" />
          <span className="size-2.5 rounded-full bg-green-500/80" />
          <span className="ml-2 text-[10px] text-slate-400 font-mono">deploy.sh</span>
        </div>
        <p className="text-[11px] text-slate-400"># Deploying MERN platform</p>
        <p className="text-[11px] text-[#00f5d4]"><span className="text-[#fbbf24]">nginx</span> -t &amp;&amp; systemctl reload nginx</p>
        <p className="text-[11px] text-[#8b5cf6]">pm2 reload all --update-env</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   INTERACTIVE CANVAS PARTICLES COMPONENT
   ═══════════════════════════════════════════════════════════════ */
function InteractiveCanvasParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: width / 2, y: height / 2, radius: 160 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const particleCount = Math.min(Math.floor((width * height) / 16000), 80);
    const colors = ['#00f5d4', '#8b5cf6', '#ec4899', '#3b82f6', '#fbbf24'];

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      radius: Math.random() * 2 + 1.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.6 + 0.35,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = particles[i].color;
            ctx.globalAlpha = (1 - dist / 135) * 0.28;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

        if (mdist < mouse.radius) {
          const angle = Math.atan2(mdy, mdx);
          const force = (mouse.radius - mdist) / mouse.radius;
          p.x -= Math.cos(angle) * force * 2.2;
          p.y -= Math.sin(angle) * force * 2.2;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[-10] pointer-events-none" aria-hidden="true" />;
}

/* ═══════════════════════════════════════════════════════════════
   BACKGROUND SYSTEM
   ═══════════════════════════════════════════════════════════════ */
function AnimatedBackground() {
  return (
    <>
      <div className="fixed inset-0 z-[-25] pointer-events-none opacity-40 overflow-hidden" aria-hidden="true">
        <Water
          image="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85"
          colorBack="#040817"
          colorHighlight="#00f5d4"
          highlights={0.75}
          layering={0.8}
          edges={0.5}
          waves={0.5}
          caustic={0.6}
          size={1.3}
          speed={0.4}
          scale={1.8}
          fit="cover"
          style={{ width: '100%', height: '100%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040817]/60 via-[#040817]/40 to-[#040817]/90" />
      </div>

      <div className="mesh-bg" aria-hidden="true" />
      <div className="cyber-grid-3d" aria-hidden="true" />
      <div className="laser-beam-horizontal" aria-hidden="true" />

      <AnimatedCodeStreams />
      <InteractiveCanvasParticles />

      <div className="fixed inset-0 z-[-18] pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="orb orb-5" />
      </div>

      <div className="circuit-overlay" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit-pattern" width="220" height="220" patternUnits="userSpaceOnUse">
              <path d="M20 110 H90 M90 110 V60 H150 M150 60 V20" stroke="rgba(0,245,212,0.6)" strokeWidth="1.2" fill="none" />
              <path d="M110 200 V150 H180 V110" stroke="rgba(139,92,246,0.5)" strokeWidth="1.2" fill="none" />
              <circle cx="90" cy="110" r="3.5" fill="#00f5d4" />
              <circle cx="150" cy="60" r="3.5" fill="#00f5d4" />
              <circle cx="150" cy="20" r="2.5" fill="#8b5cf6" />
              <circle cx="180" cy="110" r="3.5" fill="#8b5cf6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
        </svg>
      </div>
    </>
  );
}

function SectionDivider() {
  return <div className="section-divider my-6" aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, description }) {
  const [ref, inView] = useMotionInView();
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <motion.p variants={fadeUp} className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#00f5d4]">{eyebrow}</motion.p>
      <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">{title}</motion.h2>
      {description && <motion.p variants={fadeUp} custom={2} className="mt-5 text-base leading-8 text-slate-300 md:text-lg">{description}</motion.p>}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ULTRA-PREMIUM NAVBAR COMPONENT
   ═══════════════════════════════════════════════════════════════ */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setNavScrolled(window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${navScrolled ? 'navbar-scrolled py-2 sm:py-3' : 'py-4 sm:py-5'}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <nav className="navbar-floating-capsule flex items-center justify-between rounded-full p-2 pl-3 sm:px-5 sm:py-2.5">
          {/* Brand Logo */}
          <a href="#top" className="group flex items-center gap-3" aria-label="Bablu Dangi Portfolio">
            <span className="brand-gradient-glow grid size-9 sm:size-10 place-items-center rounded-full text-[#040817] font-extrabold transition-transform duration-300 group-hover:rotate-12">
              <Code2 size={19} strokeWidth={2.8} />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-base sm:text-lg font-black tracking-tight text-white group-hover:text-[#00f5d4] transition-colors">
                Bablu Dangi
              </span>
              <span className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#00f5d4]">
                <span className="size-1.5 rounded-full bg-[#00f5d4] animate-pulse" />
                Available for Hire
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] p-1 backdrop-blur-md">
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link-pill rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/10"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Hire Me CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="mailto:bablu.dangi9788@gmail.com"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#00f5d4] via-[#3b82f6] to-[#8b5cf6] p-[1.5px] font-bold text-[#040817] shadow-[0_0_25px_rgba(0,245,212,0.25)] transition-all duration-300 hover:scale-[1.04] active:scale-[0.97]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 sm:px-5 sm:py-2 text-xs sm:text-sm font-black text-[#040817] transition-all group-hover:bg-[#00f5d4]">
                <Mail size={14} className="text-[#040817]" />
                Hire Me
              </span>
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="grid size-9 sm:size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white lg:hidden transition-colors hover:bg-white/20"
              aria-label="Toggle Navigation Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Glass Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 z-40 lg:hidden"
          >
            <div className="glass-premium border-glow rounded-3xl p-6 shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00f5d4]">Navigation</span>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
                  <span className="size-2 rounded-full bg-[#00f5d4] animate-pulse" /> Full-Stack &amp; AI Engineer
                </span>
              </div>
              <div className="grid gap-2">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold text-slate-200 transition-all hover:bg-white/10 hover:text-[#00f5d4]"
                  >
                    <span>{item}</span>
                    <ChevronRight size={16} className="text-slate-500" />
                  </motion.a>
                ))}
              </div>

              {/* Mobile Quick Action Buttons */}
              <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                <a
                  href="mailto:bablu.dangi9788@gmail.com"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-bold text-white transition-all hover:bg-[#00f5d4] hover:text-[#040817]"
                >
                  <Mail size={14} /> Email Me
                </a>
                <a
                  href="tel:+916266007182"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-xs font-bold text-white transition-all hover:bg-[#00f5d4] hover:text-[#040817]"
                >
                  <Phone size={14} /> Call Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ULTRA-PREMIUM FOOTER COMPONENT
   ═══════════════════════════════════════════════════════════════ */
function PremiumFooter() {
  const navLinks = NAV_ITEMS.map((n) => ({ label: n, href: `#${n.toLowerCase()}` }));
  const projectLinks = PROJECTS.map((p) => ({ label: p.name, href: p.href, badge: p.badge }));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 footer-bg pt-20 pb-12 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-8 relative z-10">

        {/* Top Banner Card inside Footer */}
        <div className="footer-cta-card border-glow rounded-[2rem] p-6 sm:p-10 mb-16 relative overflow-hidden">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/30 bg-[#00f5d4]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#00f5d4] mb-3">
                <Sparkles size={14} /> Let's Work Together
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">Have a project or engineering role in mind?</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl">I am available for full-stack engineering roles, technical consulting, and production platform delivery.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:bablu.dangi9788@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-[#00f5d4] px-6 py-3.5 text-sm font-black text-[#040817] shadow-[0_0_30px_rgba(0,245,212,0.3)] transition-all hover:scale-105 hover:bg-white"
              >
                Send an Email <ArrowRight size={16} />
              </a>
              <a
                href="tel:+916266007182"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition-all hover:bg-white/20"
              >
                <Phone size={15} /> +91 6266007182
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Multi-Column Grid */}
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr] pb-12 border-b border-white/10">

          {/* Col 1: Brand & Bio */}
          <div>
            <a href="#top" className="group flex items-center gap-3" aria-label="Bablu Dangi">
              <span className="brand-gradient-glow grid size-10 place-items-center rounded-full text-[#040817] font-extrabold transition-transform group-hover:rotate-12">
                <Code2 size={20} strokeWidth={2.8} />
              </span>
              <span className="font-display text-xl font-black text-white">Bablu Dangi</span>
            </a>
            <p className="mt-4 text-sm leading-7 text-slate-400 max-w-xs">
              Full-stack engineer specializing in MERN, Java Spring Boot, Agentic AI, RAG architecture, and production DevOps operations.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#00f5d4]">
              <span className="size-2 rounded-full bg-[#00f5d4] animate-pulse" />
              <span>Based in Bhubaneswar, Odisha, India</span>
            </div>

            {/* Social Action Pill Buttons */}
            <div className="mt-6 flex gap-2.5">
              {[
                { href: 'mailto:bablu.dangi9788@gmail.com', icon: Mail, label: 'Email' },
                { href: 'tel:+916266007182', icon: Phone, label: 'Phone' },
                { href: 'https://www.linkedin.com/', icon: LinkedinIcon, label: 'LinkedIn', ext: true },
                { href: 'https://github.com/', icon: GithubIcon, label: 'GitHub', ext: true },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.ext ? '_blank' : undefined}
                  rel={s.ext ? 'noreferrer' : undefined}
                  className="grid size-10 place-items-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition-all duration-300 hover:border-[#00f5d4]/50 hover:bg-[#00f5d4]/15 hover:text-[#00f5d4] hover:-translate-y-1"
                  aria-label={s.label}
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#00f5d4]">Navigation</h4>
            <ul className="grid gap-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="footer-link text-sm font-semibold flex items-center gap-2">
                    <span className="text-[#00f5d4] opacity-40">&gt;</span> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Featured Projects */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#00f5d4]">Featured Projects</h4>
            <ul className="grid gap-3">
              {projectLinks.map((p) => (
                <li key={p.label}>
                  <a href={p.href} target="_blank" rel="noreferrer" className="footer-link text-sm font-semibold flex items-center justify-between gap-2">
                    <span className="truncate">{p.label}</span>
                    <span className="text-[10px] font-mono font-bold text-slate-500 shrink-0">Live ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Core Tech Stack Pills */}
          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#00f5d4]">Tech Stack Stacked</h4>
            <div className="flex flex-wrap gap-2">
              {['React.js', 'Redux', 'Node.js', 'Express', 'Spring Boot', 'REST APIs', 'Agentic AI', 'RAG', 'Vector DB', 'MongoDB', 'MySQL', 'AWS S3', 'Bunny CDN', 'Hostinger VPS', 'Nginx', 'PM2', 'Docker'].map((t) => (
                <span key={t} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:border-[#00f5d4]/40 hover:text-white transition-all">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar & Back to Top Trigger */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} Bablu Dangi. All rights reserved. Built for production excellence.
          </p>

          <div className="flex items-center gap-4">
            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              Made with <Heart size={12} className="text-rose-400 animate-pulse fill-rose-400" /> by Bablu Dangi
            </p>

            <button
              onClick={scrollToTop}
              className="back-to-top-btn flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold tracking-wider"
              aria-label="Back to top"
            >
              <span>TOP</span>
              <ArrowUpRight size={15} className="-rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TECH VISUALS (SVG)
   ═══════════════════════════════════════════════════════════════ */
function TechnologyVisual({ variant }) {
  if (variant === 'learning') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="EdTech dashboard">
        <rect width="480" height="240" rx="18" fill="#081b2b" />
        <rect x="18" y="18" width="444" height="204" rx="14" fill="#0e2a3b" stroke="#286377" strokeOpacity=".5" />
        <rect x="38" y="40" width="105" height="14" rx="7" fill="#00f5d4" opacity=".9" />
        <rect x="38" y="70" width="178" height="100" rx="10" fill="#102f45" />
        <circle cx="126" cy="120" r="23" fill="#07111f" stroke="#fff" strokeOpacity=".8" />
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
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="AI search system">
        <rect width="480" height="240" rx="18" fill="#090f27" />
        <path d="M115 71 C170 30 206 66 240 120 S328 208 390 164" fill="none" stroke="#244b78" strokeWidth="2.5" />
        <path d="M90 172 C159 200 199 119 240 120 S340 49 409 94" fill="none" stroke="#7447c4" strokeWidth="2.5" />
        {[[94,172,'#00f5d4'],[115,71,'#8b5cf6'],[240,120,'#fbbf24'],[390,164,'#00f5d4'],[409,94,'#8b5cf6']].map(([cx,cy,fill]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="14" fill={fill} opacity=".95" />
        ))}
        <circle cx="240" cy="120" r="38" fill="#0c1838" stroke="#00f5d4" strokeWidth="2.5" />
        <path d="M218 114 H262 M218 128 H252" stroke="#d9ffff" strokeWidth="3.5" strokeLinecap="round" />
        <text x="240" y="176" fill="#a6bac9" textAnchor="middle" fontSize="11" fontFamily="monospace">AGENTIC RAG QUERY</text>
      </svg>
    );
  }
  if (variant === 'erp') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="ERP dashboard">
        <rect width="480" height="240" rx="18" fill="#11192a" />
        <rect x="26" y="25" width="428" height="190" rx="14" fill="#15243a" stroke="#35516d" strokeOpacity=".5" />
        <rect x="46" y="48" width="95" height="130" rx="10" fill="#0d1729" />
        {['Inventory','Production','Reports'].map((t,i) => <text key={t} x="60" y={76+i*33} fill={i===1?'#00f5d4':'#90a7bd'} fontSize="11" fontFamily="monospace">{t}</text>)}
        <rect x="164" y="48" width="258" height="38" rx="8" fill="#1b334f" />
        <text x="180" y="72" fill="#dbf7ff" fontSize="12" fontFamily="monospace">FACTORY OPS / LIVE</text>
        <path d="M178 158 L198 138 L218 151 L250 117 L262 126" fill="none" stroke="#00f5d4" strokeWidth="3" />
        <rect x="310" y="145" width="18" height="19" rx="2" fill="#8b5cf6" />
        <rect x="338" y="125" width="18" height="39" rx="2" fill="#00f5d4" />
        <rect x="366" y="136" width="18" height="28" rx="2" fill="#fbbf24" />
        <rect x="394" y="114" width="18" height="50" rx="2" fill="#ec4899" />
        <circle cx="436" cy="54" r="7" fill="#00f5d4" className="status-pulse" />
      </svg>
    );
  }
  if (variant === 'property') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="Real estate dashboard">
        <rect width="480" height="240" rx="18" fill="#0A1128" />
        <rect x="20" y="20" width="440" height="200" rx="14" fill="#0F1B35" stroke="#C5A880" strokeOpacity=".3" />
        <rect x="38" y="36" width="120" height="16" rx="8" fill="#C5A880" opacity=".85" />
        <rect x="38" y="68" width="130" height="80" rx="10" fill="#162044" stroke="#C5A880" strokeOpacity=".25" />
        <rect x="46" y="76" width="114" height="40" rx="6" fill="#1A2A50" />
        <rect x="46" y="124" width="70" height="8" rx="4" fill="#C5A880" opacity=".6" />
        <rect x="178" y="68" width="130" height="80" rx="10" fill="#162044" stroke="#C5A880" strokeOpacity=".25" />
        <rect x="186" y="76" width="114" height="40" rx="6" fill="#1A2A50" />
        <rect x="186" y="124" width="70" height="8" rx="4" fill="#C5A880" opacity=".6" />
        <rect x="318" y="68" width="130" height="80" rx="10" fill="#162044" stroke="#C5A880" strokeOpacity=".25" />
        <text x="383" y="100" fill="#C5A880" textAnchor="middle" fontSize="22" fontFamily="monospace" fontWeight="bold">₹</text>
        <rect x="38" y="164" width="410" height="36" rx="10" fill="#162044" />
        <text x="240" y="185" fill="#7A8AAA" textAnchor="middle" fontSize="10" fontFamily="monospace">BUY • SELL • RENT</text>
      </svg>
    );
  }
  if (variant === 'travel') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="Travel platform">
        <rect width="480" height="240" rx="18" fill="#1A0E0A" />
        <rect x="18" y="18" width="444" height="204" rx="14" fill="#231510" stroke="#E85D3D" strokeOpacity=".25" />
        <rect x="34" y="34" width="220" height="120" rx="12" fill="#2D1A14" />
        <text x="144" y="85" fill="#E85D3D" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="bold">01/07</text>
        <text x="144" y="105" fill="#FFE0D5" textAnchor="middle" fontSize="10" fontFamily="monospace">DESTINATION</text>
        <rect x="60" y="132" width="80" height="12" rx="6" fill="#E85D3D" opacity=".75" />
        <rect x="268" y="34" width="56" height="56" rx="8" fill="#2D1A14" stroke="#E85D3D" strokeOpacity=".35" />
        <rect x="332" y="34" width="56" height="56" rx="8" fill="#2D1A14" stroke="#F2B84B" strokeOpacity=".35" />
        <rect x="396" y="34" width="56" height="56" rx="8" fill="#2D1A14" stroke="#E85D3D" strokeOpacity=".35" />
        <rect x="268" y="100" width="184" height="54" rx="8" fill="#2D1A14" stroke="#E85D3D" strokeOpacity=".2" />
        <rect x="34" y="170" width="418" height="36" rx="10" fill="#2D1A14" />
        <circle cx="56" cy="188" r="8" fill="#25D366" opacity=".7" />
        <text x="240" y="220" fill="#7A6A5A" textAnchor="middle" fontSize="9" fontFamily="monospace">IATA ACCREDITED</text>
      </svg>
    );
  }
  if (variant === 'ecommerce') {
    return (
      <svg viewBox="0 0 480 240" className="tech-visual" role="img" aria-label="E-commerce storefront">
        <rect width="480" height="240" rx="18" fill="#0C0C0C" />
        <rect x="18" y="18" width="444" height="204" rx="14" fill="#141414" stroke="#3A3A3A" strokeOpacity=".5" />
        <rect x="34" y="32" width="100" height="14" rx="7" fill="#E8E0D4" opacity=".85" />
        {[34,144,254].map((x) => (
          <g key={x}>
            <rect x={x} y="58" width="100" height="100" rx="10" fill="#1E1E1E" stroke="#3A3A3A" strokeOpacity=".35" />
            <rect x={x+8} y="66" width="84" height="56" rx="6" fill="#252525" />
            <rect x={x+8} y="130" width="60" height="8" rx="4" fill="#E8E0D4" opacity=".6" />
            <rect x={x+8} y="142" width="40" height="6" rx="3" fill="#8A8A8A" />
          </g>
        ))}
        <rect x="364" y="58" width="90" height="100" rx="10" fill="#1E1E1E" stroke="#E8E0D4" strokeOpacity=".2" />
        <text x="409" y="85" fill="#E8E0D4" textAnchor="middle" fontSize="16" fontFamily="monospace">🛒</text>
        <rect x="34" y="172" width="418" height="34" rx="10" fill="#1E1E1E" />
        <text x="240" y="192" fill="#8A8A8A" textAnchor="middle" fontSize="9" fontFamily="monospace">#AUREALIVING</text>
      </svg>
    );
  }
  return null;
}

/* ═══════════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════════ */
function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.25], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24 sm:pt-28">
      <div className="absolute inset-0 z-0">
        <video autoPlay loop playsInline muted preload="auto" className="absolute inset-0 w-full h-full object-cover opacity-35">
          <source src="/hero_video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-[#040817]/95 via-[#040817]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040817]/50 via-transparent to-[#040817]" />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-6 md:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex-1 flex flex-col items-start space-y-6">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00f5d4]/40 bg-[#00f5d4]/12 px-4 py-2 backdrop-blur-md shadow-[0_0_20px_rgba(0,245,212,0.2)]">
                <Sparkles className="w-3.5 h-3.5 text-[#00f5d4]" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#00f5d4]">Full Stack Engineer • 2+ Years</span>
                <Star className="w-3 h-3 text-[#fbbf24] fill-[#fbbf24]" />
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold leading-[1.08] tracking-[-0.03em]"
            >
              <span className="block text-white">Bablu Dangi —</span>
              <span className="block gradient-text">Full Stack Engineer</span>
              <span className="block text-white">Shipping Systems That Scale.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="max-w-lg text-sm sm:text-base md:text-lg leading-relaxed text-slate-300"
            >
              Building full-stack platforms across EdTech, government research, fintech, and manufacturing — with architecture-first thinking, AI-powered search, and production-grade DevOps.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 sm:px-7 sm:py-3.5 text-sm font-bold text-[#040817] transition-all duration-300 hover:scale-[1.04] hover:bg-[#00f5d4] hover:shadow-[0_0_40px_rgba(0,245,212,0.35)] active:scale-[0.97]">
                View Projects <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="mailto:bablu.dangi9788@gmail.com" className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 sm:px-7 sm:py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/30">
                <Mail className="w-4 h-4" /> Get In Touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="flex gap-8 pt-4"
            >
              {[['6+', 'Projects'], ['1K+', 'Users'], ['2+', 'Years']].map(([num, label]) => (
                <div key={label}>
                  <p className="text-xl sm:text-2xl font-bold text-white">{num}</p>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:max-w-[420px]"
          >
            <div className="glass-premium rounded-3xl p-6 sm:p-8 border-glow">
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#00f5d4]">Core Tech Stack</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'React.js', icon: Monitor, color: '#61DAFB' },
                  { name: 'Node.js', icon: Terminal, color: '#68A063' },
                  { name: 'Spring Boot', icon: Cpu, color: '#6DB33F' },
                  { name: 'MongoDB', icon: Database, color: '#00ED64' },
                  { name: 'MySQL', icon: Layers, color: '#4479A1' },
                  { name: 'Agentic AI', icon: BrainCircuit, color: '#8b5cf6' },
                  { name: 'AWS / Firebase', icon: Cloud, color: '#FF9900' },
                  { name: 'DevOps', icon: Globe2, color: '#00f5d4' },
                ].map((tech) => (
                  <div key={tech.name} className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 transition-all duration-300 hover:bg-white/[0.1] hover:border-[#00f5d4]/40">
                    <tech.icon className="w-4 h-4 shrink-0 transition-colors" style={{ color: tech.color }} />
                    <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown className="w-4 h-4 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SERVICES SECTION
   ═══════════════════════════════════════════════════════════════ */
function ServicesSection() {
  const [ref, inView] = useMotionInView();
  return (
    <section id="services" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
      <SectionHeading
        eyebrow="Services"
        title="Engineering solutions I deliver for products & teams."
        description="Whether building a new platform from scratch or scaling an existing system, I bring full-stack architecture, clean code, and operational ownership."
      />
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={stagger}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SERVICES.map((s, idx) => (
          <motion.div
            key={s.title}
            variants={scaleIn}
            custom={idx}
            className="glass border-glow rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="grid size-12 place-items-center rounded-2xl ring-1" style={{ background: `${s.accent}15`, color: s.accent, ringColor: `${s.accent}30` }}>
                  <s.icon size={22} />
                </div>
                <span className="font-mono text-xl font-bold opacity-30">{s.num}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm leading-7 text-slate-300">{s.copy}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
              {s.tags.map((t) => (
                <span key={t} className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-slate-300">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SKILL MATRIX SECTION
   ═══════════════════════════════════════════════════════════════ */
function SkillMatrixSection() {
  const [ref, inView] = useMotionInView();
  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
      <SectionHeading
        eyebrow="Skills & Proficiency"
        title="Technical stack shaped by deployed work."
        description="Every tool in this stack was chosen because it solved a real problem in a production system — not because it was trendy."
      />
      <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="grid gap-8 lg:grid-cols-2">
        <div className="grid gap-5">
          {SKILL_GROUPS.map((g, idx) => (
            <motion.div key={g.title} variants={scaleIn} custom={idx} className="glass border-glow rounded-[1.5rem] p-6 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="grid size-10 place-items-center rounded-xl ring-1" style={{ background: `${g.accent}15`, color: g.accent, ringColor: `${g.accent}30` }}><g.icon size={18} /></div>
                <h3 className="font-display text-xl font-bold text-white">{g.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">{g.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-[#00f5d4]/40 hover:bg-[#00f5d4]/10 hover:text-white">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={scaleIn} custom={1} className="glass border-glow rounded-[1.5rem] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">Core Proficiency Metrics</h3>
            <p className="text-sm leading-6 text-slate-400 mb-6">Quantitative rating across primary engineering domains based on deployed codebase volume and production maintenance.</p>
            <div className="grid gap-6">
              {SKILL_METERS.map((m) => (
                <div key={m.name}>
                  <div className="flex justify-between text-xs font-bold text-slate-200 mb-2">
                    <span>{m.name}</span>
                    <span style={{ color: m.color }}>{m.level}%</span>
                  </div>
                  <div className="skill-progress-bar">
                    <div className="skill-progress-fill" style={{ width: inView ? `${m.level}%` : '0%' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>READY FOR PRODUCTION</span>
            <span className="text-[#00f5d4] flex items-center gap-1.5"><ShieldCheck size={14} /> VERIFIED AGILITY</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PROJECT CARD
   ═══════════════════════════════════════════════════════════════ */
function ProjectCard({ project, index }) {
  const [ref, inView] = useMotionInView();
  const isEven = index % 2 === 1;
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={scaleIn}
      custom={0}
    >
      <div className="project-card glass border-glow rounded-[2rem] p-1">
        <article className="relative rounded-[1.85rem] bg-[#040817]/60 overflow-hidden">
          <div className="flex items-start justify-between px-5 pt-5 sm:px-7 sm:pt-7">
            <div className="flex items-center gap-4">
              <span className="project-number">{num}</span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">{project.label}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">{project.name}</h3>
              </div>
            </div>
            <span className={`mt-2 hidden sm:inline-flex rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] ${project.badge === 'Production' ? 'badge-production' : 'badge-client'}`}>
              {project.badge === 'Production' ? '⚡ Production' : '🎯 Client'}
            </span>
          </div>

          <div className={`grid gap-6 p-5 sm:p-7 lg:grid-cols-2 ${isEven ? 'lg:[direction:rtl]' : ''}`}>
            <div className={isEven ? 'lg:[direction:ltr]' : ''}>
              <div className="project-img-wrap border border-white/12 h-52 sm:h-60 lg:h-64">
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#040817]/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  {project.badge === 'Production' ? 'Production' : 'Client delivery'}
                </span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{project.impact}</p>

              {project.metrics && (
                <div className="mt-4 flex gap-4">
                  {Object.entries(project.metrics).map(([key, val]) => (
                    <div key={key} className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-center">
                      <p className="text-sm font-bold text-white">{val}</p>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">{key}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5">
                <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#040817] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#00f5d4] hover:shadow-[0_0_30px_rgba(0,245,212,0.3)]">
                  Visit Live <ArrowUpRight className="ml-1.5" size={15} />
                </a>
              </div>
              <TechnologyVisual variant={project.visual} />
            </div>

            <div className={isEven ? 'lg:[direction:ltr]' : ''}>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="tech-pill rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-violet-200">{s}</span>
                ))}
              </div>
              <div className="mt-6 grid gap-4">
                {project.points.map((point, i) => (
                  <div key={i} className="eng-point rounded-xl bg-white/[0.03] p-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00f5d4]/15 font-mono text-[10px] font-bold text-[#00f5d4]">{String(i+1).padStart(2,'0')}</span>
                      <p className="text-sm leading-7 text-slate-300">{point}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ARCHITECTURE & SYSTEM DESIGN PRINCIPLES
   ═══════════════════════════════════════════════════════════════ */
function ArchitectureSection() {
  const [ref, inView] = useMotionInView();
  return (
    <section id="architecture" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
      <SectionHeading
        eyebrow="System Architecture"
        title="Core engineering principles behind every build."
        description="Software should be simple to reason about, secure by default, and resilient when underlying traffic spikes occur."
      />
      <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="grid gap-6 sm:grid-cols-2">
        {ARCHITECTURE_PRINCIPLES.map((p, idx) => (
          <motion.div key={p.title} variants={scaleIn} custom={idx} className="glass border-glow rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between mb-6">
              <div className="grid size-12 place-items-center rounded-2xl ring-1" style={{ background: `${p.accent}15`, color: p.accent, ringColor: `${p.accent}30` }}>
                <p.icon size={22} />
              </div>
              <span className="font-mono text-2xl font-extrabold opacity-30">{p.num}</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-3">{p.title}</h3>
            <p className="text-sm leading-7 text-slate-300">{p.copy}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TESTIMONIALS SECTION
   ═══════════════════════════════════════════════════════════════ */
function TestimonialsSection() {
  const [ref, inView] = useMotionInView();
  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
      <SectionHeading
        eyebrow="Client & Project Impact"
        title="What stakeholders say about shipped software."
        description="Delivering measurable business value across EdTech, government research, and manufacturing ERP."
      />
      <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, idx) => (
          <motion.div key={t.project} variants={scaleIn} custom={idx} className="glass border-glow rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
            <div>
              <MessageSquareQuote size={32} className="text-[#00f5d4] opacity-50 mb-4" />
              <p className="text-sm leading-7 text-slate-300 italic">"{t.quote}"</p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-sm font-bold text-white">{t.name}</p>
              <p className="text-xs font-semibold text-[#00f5d4]">{t.project}</p>
              <p className="text-[11px] text-slate-400">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FAQ SECTION
   ═══════════════════════════════════════════════════════════════ */
function FAQSection() {
  const [ref, inView] = useMotionInView();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative z-10 mx-auto max-w-4xl px-4 py-24 sm:px-5 md:px-8">
      <SectionHeading
        eyebrow="Engineering FAQ"
        title="Frequently asked technical questions."
        description="Direct answers about my full-stack workflow, AI search implementations, and availability."
      />
      <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="grid gap-4">
        {FAQS.map((faq, idx) => (
          <motion.div key={faq.q} variants={scaleIn} custom={idx} className="glass border-glow rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className="w-full flex items-center justify-between p-5 text-left font-display text-lg font-bold text-white transition-colors hover:text-[#00f5d4]"
            >
              <span className="flex items-center gap-3">
                <HelpCircle size={18} className="text-[#00f5d4] shrink-0" />
                {faq.q}
              </span>
              <ChevronRight size={18} className={`shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-90 text-[#00f5d4]' : 'text-slate-400'}`} />
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-5 pb-5 pt-1 text-sm leading-7 text-slate-300 border-t border-white/10"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════════ */
export default function App() {
  useEffect(() => {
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

  return (
    <div className="relative isolate min-h-screen bg-[#040817] text-slate-100">
      <AnimatedBackground />

      <div className="relative z-10">
        {/* ULTRA-PREMIUM NAVBAR */}
        <Navbar />

        {/* HERO */}
        <HeroSection />

        {/* SKILL MARQUEE */}
        <div className="relative z-10 border-y border-white/10 bg-white/[0.04] py-4 overflow-hidden">
          <div className="flex whitespace-nowrap">
            <div className="skill-marquee flex min-w-max gap-3 pr-3">
              {[...SKILLS_MARQUEE, ...SKILLS_MARQUEE].map((s, i) => (
                <span key={`${s}-${i}`} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-slate-300">{s}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
          <SectionHeading
            eyebrow="About"
            title="I turn messy requirements into calm, useful products."
            description="The goal is not just shipping code — it's making the experience feel simple while the architecture does the difficult work underneath. I work across the full product surface from design to deployment."
          />

          {(() => {
            const [ref, inView] = useMotionInView();
            return (
              <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <motion.div variants={scaleIn} className="glass border-glow about-card-bg rounded-[2rem] p-6 md:p-9 min-h-[520px] flex flex-col relative overflow-hidden">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-[#00f5d4]/30 bg-[#00f5d4]/10 text-[#00f5d4]"><GitBranch size={18} /></span>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#00f5d4]">Engineering Workflow</p>
                  </div>
                  <h3 className="mt-7 max-w-xl font-display text-3xl md:text-4xl font-bold leading-tight text-white">From first signal to a system people can depend on.</h3>
                  <p className="mt-5 max-w-lg leading-7 text-slate-300">I work across the full product surface: clarify the problem, model the data, build the interface, then take ownership of deployment, monitoring, and the real-world details that emerge after launch.</p>

                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {[
                      [ScanSearch, '01', 'Understand', 'Users, rules, data, edge-cases, constraints, existing systems'],
                      [Code2, '02', 'Build', 'Interfaces, APIs, integrations, tests, accessibility'],
                      [Rocket, '03', 'Operate', 'Deploy, monitor, iterate, scale, document'],
                    ].map(([Icon, num, title, desc]) => (
                      <div key={num} className="rounded-xl border border-white/10 bg-[#040817]/60 p-4 backdrop-blur transition-all duration-300 hover:border-[#00f5d4]/30 hover:bg-[#00f5d4]/[0.05]">
                        <div className="flex items-center justify-between text-[#00f5d4]"><Icon size={18} /><span className="font-mono text-[10px] font-bold">{num}</span></div>
                        <p className="mt-4 font-display text-lg font-bold text-white">{title}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-10">
                    {['MERN', 'SPRING BOOT', 'AGENTIC AI', 'DEVOPS', 'RAG', 'CLOUD'].map((t) => (
                      <span key={t} className="rounded-full border border-white/12 bg-white/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-bold text-slate-200">{t}</span>
                    ))}
                  </div>
                </motion.div>

                <div className="grid gap-5">
                  {[
                    [ServerCog, 'Production Ownership', 'Solo-architected and deployed a live EdTech platform with payments, authentication, video CDN, and assessments — from idea to production in weeks.'],
                    [Database, 'Government-Grade Data', 'Built NISWA for ICAR-CIWA: relational data engine with 300+ REST APIs, AWS S3 storage, Firebase auth, and government-compliance data handling.'],
                    [BrainCircuit, 'AI Search Layer', 'Designed Agentic AI and RAG-based natural language querying over agricultural datasets, policy documents, and research databases using vector embeddings.'],
                  ].map(([Icon, title, desc], idx) => (
                    <motion.div key={title} variants={fadeUp} custom={idx + 1} className="glass border-glow rounded-[1.5rem] p-5 md:p-6 transition-all duration-300 hover:-translate-y-1">
                      <div className="flex gap-4">
                        <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#00f5d4]/10 text-[#00f5d4] ring-1 ring-[#00f5d4]/25"><Icon size={20} /></div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                          <p className="mt-2 text-sm leading-7 text-slate-300">{desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })()}
        </section>

        <SectionDivider />

        {/* SERVICES */}
        <ServicesSection />

        <SectionDivider />

        {/* SKILL MATRIX */}
        <SkillMatrixSection />

        <SectionDivider />

        {/* PROJECTS */}
        <section id="projects" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
          <SectionHeading
            eyebrow="Projects"
            title="Flagship builds with real users and production constraints."
            description="Each project focuses on architecture, delivery, security, data, and practical business value. These aren't demos — they're live systems people depend on."
          />

          {(() => {
            const [ref, inView] = useMotionInView();
            return (
              <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {STATS.map((s, i) => (
                  <motion.div key={s.label} variants={scaleIn} custom={i} className="glass border-glow rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1">
                    <s.icon className="mx-auto mb-2 text-[#00f5d4]" size={20} />
                    <p className="stat-number text-2xl sm:text-3xl font-extrabold">{s.value}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">{s.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            );
          })()}

          <div className="grid gap-8">
            {PROJECTS.map((p, i) => <ProjectCard key={p.name} project={p} index={i} />)}
          </div>
        </section>

        <SectionDivider />

        {/* ARCHITECTURE PRINCIPLES */}
        <ArchitectureSection />

        <SectionDivider />

        {/* TESTIMONIALS */}
        <TestimonialsSection />

        <SectionDivider />

        {/* EXPERIENCE */}
        <section id="experience" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Career timeline — building production systems."
            description="From trainee to associate engineer — each role taught me something about shipping reliable software at scale."
          />

          {(() => {
            const [ref, inView] = useMotionInView();
            return (
              <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={stagger} className="grid gap-6 lg:grid-cols-[1fr_0.55fr]">
                <div className="relative">
                  <div className="timeline-line hidden md:block" />
                  <div className="grid gap-5">
                    {EXPERIENCES.map((exp, idx) => (
                      <motion.div key={exp.company} variants={fadeUp} custom={idx} className="relative pl-0 md:pl-14">
                        <div className="timeline-dot hidden md:block" style={exp.current ? { borderColor: '#00f5d4', boxShadow: '0 0 18px rgba(0,245,212,0.6)' } : {}} />
                        <div className="glass border-glow rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                                {exp.current && <span className="rounded-full bg-[#00f5d4]/15 border border-[#00f5d4]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#00f5d4]">Current</span>}
                              </div>
                              <p className="mt-1 font-semibold text-[#00f5d4]">{exp.company}</p>
                            </div>
                            <div className="text-left sm:text-right shrink-0">
                              <p className="text-sm font-bold text-white">{exp.period}</p>
                              <p className="text-sm text-slate-400">{exp.location}</p>
                            </div>
                          </div>
                          <div className="mt-4 grid gap-2.5">
                            {exp.details.map((d, i) => (
                              <p key={i} className="text-sm leading-7 text-slate-300 pl-4 border-l border-white/10">{d}</p>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div variants={fadeUp} custom={3} className="glass border-glow rounded-2xl p-6 h-fit">
                  <h3 className="font-display text-2xl font-bold text-white mb-6">Education</h3>
                  <div className="grid gap-4">
                    {EDUCATION.map((e) => (
                      <div key={e.degree} className="flex gap-3 items-start rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#00f5d4]/30 hover:bg-white/[0.06]">
                        <e.icon className="shrink-0 mt-0.5 text-[#00f5d4]" size={18} />
                        <div>
                          <p className="text-sm font-bold text-white">{e.degree}</p>
                          <p className="mt-1 text-xs text-slate-400">{e.institution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
        </section>

        <SectionDivider />

        {/* FAQ */}
        <FAQSection />

        <SectionDivider />

        {/* CONTACT */}
        <section id="contact" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-5 md:px-8">
          {(() => {
            const [ref, inView] = useMotionInView();
            return (
              <motion.div ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={scaleIn}>
                <div className="glass-premium border-glow rounded-[2rem] overflow-hidden p-6 sm:p-8 md:p-12">
                  <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#00f5d4]">Get in Touch</p>
                      <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">Let's build something production-ready.</h2>
                      <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 md:text-lg">Available for full-stack engineering roles and projects involving MERN, Spring Boot, AI search, dashboards, ERP, EdTech, APIs, and DevOps deployment.</p>
                      <div className="mt-8 flex flex-wrap gap-3">
                        {['Full-Time Roles', 'Freelance Projects', 'Contract Work', 'Consulting'].map((t) => (
                          <span key={t} className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-slate-200">{t}</span>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-3">
                      <a href="mailto:bablu.dangi9788@gmail.com" className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-all duration-300 hover:border-[#00f5d4]/40 hover:bg-[#00f5d4]/10">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Email</p>
                        <p className="mt-2 font-display text-lg font-bold text-white break-all group-hover:text-[#00f5d4] transition-colors">bablu.dangi9788@gmail.com</p>
                      </a>
                      <a href="tel:+916266007182" className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition-all duration-300 hover:border-[#00f5d4]/40 hover:bg-[#00f5d4]/10">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Phone</p>
                        <p className="mt-2 font-display text-xl font-bold text-white group-hover:text-[#00f5d4] transition-colors">+91 6266 007 182</p>
                      </a>
                      <div className="grid grid-cols-2 gap-3">
                        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-center font-bold text-white transition-all duration-300 hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/10 hover:text-[#8b5cf6]">LinkedIn</a>
                        <a href="https://github.com/" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-center font-bold text-white transition-all duration-300 hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/10 hover:text-[#8b5cf6]">GitHub</a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </section>

        {/* ULTRA-PREMIUM FOOTER */}
        <PremiumFooter />
      </div>
    </div>
  );
}
