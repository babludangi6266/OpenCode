export const PROJECTS = [
  {
    id: 'matchmind',
    name: 'MatchMind',
    headline: 'AI-Powered Job Matching & ATS Platform',
    label: 'AI Vector ATS Platform',
    category: 'AI & Enterprise',
    badge: 'Production',
    href: 'https://github.com/babludangi6266/MatchMind.git',
    github: 'https://github.com/babludangi6266/MatchMind.git',
    visual: 'ai-search',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'AI matching algorithm and resume analysis dashboard',
    stack: ['Java 19', 'Spring Boot 3.2.3', 'Spring Security', 'JWT', 'MongoDB Atlas', 'Apache PDFBox 3.0.1', 'STOMP WebSockets', 'React 18', 'TypeScript', 'Tailwind CSS', 'Google Gemini AI', 'Zustand', 'Recharts'],
    impact: 'Enterprise-grade high-dimensional AI Vector Match & Applicant Tracking System (ATS) merging semantic embeddings with hard criteria filters in a zero-cost architecture.',
    points: [
      'Engineered a Hybrid Semantic Vector Match Engine combining Google Gemini text-embedding-004 cosine similarity (60% weight) with structured hard filters (40% weight).',
      'Built automated resume text extraction using Apache PDFBox 3.0.1 with auto-detection of experience years and 35+ technical skills.',
      'Constructed an interactive ATS Kanban pipeline with immutable stage audit logs, recruiter conversion analytics, and real-time Spring STOMP WebSockets.',
      'Implemented an offline 64-Dimensional Deterministic TF-IDF / N-Gram SHA-256 fallback generator normalized to unit L2 norm when external APIs are unconfigured.',
    ],
    metrics: { matchPrecision: '95%+', latency: '<120ms', testsPassed: '100%', infraCost: '$0 Free Tier' },
    problemStatement: 'Traditional ATS tools rely on rigid keyword matching, unfairly rejecting qualified candidates with synonym phrasing (e.g. "React.js" vs "ReactJS"), overwhelming recruiters with manual scanning, and charging thousands in recurring enterprise SaaS subscriptions.',
    algorithmDetails: {
      formula: 'MatchScore = 0.6 × SemanticScore + 0.4 × FilterScore',
      subformula: 'CosSim(u, v) = (u · v) / (||u||₂ ||v||₂)',
      semanticScoreFormula: 'SemanticScore = max(0, min(100, ((CosSim(u, v) + 1) / 2) × 100))',
      filterScoreFormula: 'FilterScore = max(0, 100 - TotalDeductions)',
      penalties: [
        { condition: 'Candidate Target Salary > Job Max Salary', penalty: '-20%' },
        { condition: 'Candidate Experience < Min Job Experience Required', penalty: '-10% per missing year' },
        { condition: 'Candidate requires Remote, but Job is On-Site', penalty: '-15%' },
        { condition: 'Non-remote job in different city', penalty: '-10%' },
      ],
      aiFallback: 'Integrates Google Gemini text-embedding-004 REST API. If offline, seamlessly switches to a 64-Dimensional Deterministic TF-IDF / N-Gram Vector Generator using SHA-256 hashing normalized to unit L2 norm (||u||₂ = 1).',
    },
    architectureDiagram: `+-----------------------------------------------------------------------------------+
|                                  MATCHMIND FRONTEND                               |
|                  React 18 + TypeScript + Vite + Tailwind CSS                      |
|            [Candidate Portal]  [Recruiter Workspace]  [ATS Kanban]                |
+------------------------------------------+----------------------------------------+
                                           | HTTP REST / STOMP WebSockets
                                           v
+-----------------------------------------------------------------------------------+
|                                 SPRING BOOT BACKEND                               |
|                     Spring Security + JWT Bearer Auth Filter                      |
|                                          |                                        |
|   +-----------------------+   +----------v------------+   +-------------------+   |
|   |  ResumeParserService  |   | MatchingEngineService |   | AtsPipelineService|   |
|   |   (Apache PDFBox)     |   | (Vector Similarity)   |   | (State Machine)   |   |
|   +-----------+-----------+   +----------+------------+   +---------+---------+   |
|               |                          |                          |             |
|               +--------------------------+--------------------------+             |
|                                          |                                        |
|                          +---------------v---------------+                        |
|                          |       AiEmbeddingService      |                        |
|                          | Google Gemini text-embedding  |                        |
|                          |  (Offline 64-D Fallback)      |                        |
|                          +---------------+---------------+                        |
+------------------------------------------|----------------------------------------+
                                           v
+-----------------------------------------------------------------------------------+
|                                  DATABASE LAYER                                   |
|                        MongoDB Atlas (Document Store)                             |
|          Collections: users | candidate_profiles | job_postings | applications       |
+-----------------------------------------------------------------------------------+`,
    features: [
      { title: 'Apache PDFBox Resume AI Extractor', desc: 'Drag-and-drop PDF resume parser extracting unstructured candidate bios and matching 35+ skill tags with experience calculation.' },
      { title: 'AI Job Match Feed for Candidates', desc: 'Ranked job postings sorted by hybrid vector match score with salary range sliders ($50k–$250k) and 1-click application modal.' },
      { title: 'Interactive ATS Kanban Pipeline', desc: 'Stage transition state machine (APPLIED -> SCREENING -> INTERVIEW -> OFFER -> HIRED/REJECTED) with immutable audit history logs.' },
      { title: 'Recruiter Analytics & Funnel Aggregation', desc: 'Spring Data MongoDB aggregation pipelines visualizing candidate funnel conversion rates and average semantic similarity.' },
      { title: 'Real-Time WebSockets Notifications', desc: 'Built with Spring STOMP over /ws for instant push notifications on new applications and stage transitions.' },
    ],
    outcomes: [
      { metric: 'Phrasing Variance Handling', traditional: 'Fails (0% match on synonym)', matchmind: '95%+ High Semantic Similarity' },
      { metric: 'Match Score Precision', traditional: 'Binary (Yes/No match)', matchmind: 'Quantitative 0.0% – 100.0% Score' },
      { metric: 'Resume Skill Extraction', traditional: 'Manual candidate entry', matchmind: 'Automatic PDFBox Extraction' },
      { metric: 'Real-Time Status Sync', traditional: 'Page refresh required', matchmind: 'Instant STOMP WebSocket Sync' },
      { metric: 'Infrastructure Cost', traditional: '$2,000+/mo Enterprise SaaS', matchmind: '$0 Free-Tier Compatible' },
    ],
  },
  {
    id: 'agriergo',
    name: 'AgriErgo',
    headline: 'Video-Based Agricultural Ergonomics & Drudgery Assessment Platform',
    label: 'Computer Vision & Biomechanics',
    category: 'AI & Computer Vision',
    badge: 'Research',
    href: 'https://github.com/babludangi6266/AgriErgo.git',
    github: 'https://github.com/babludangi6266/AgriErgo.git',
    visual: 'ai-search',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Agricultural worker in field with AI computer vision posture tracking overlay',
    stack: ['Python 3.10+', 'YOLOv8-Pose', 'YOLOv8 Object Detection', 'ByteTrack', 'BoT-SORT', 'OpenCV 4.x', 'SciPy', 'NumPy', 'Streamlit', 'FastAPI', 'Uvicorn', 'Plotly', 'ReportLab', 'pytest'],
    impact: 'AI-powered computer vision and biomechanical analysis platform that automates farm worker posture tracking, repetitive motion fatigue, and musculoskeletal disorder (MSD) risk assessment directly from monocular field videos without wearable sensors.',
    points: [
      'Engineered real-time 17-keypoint body pose estimation using YOLOv8-Pose combined with ByteTrack and Hungarian tracklet stitching for persistent multi-worker tracking.',
      'Formulated the 5-Pillar Agricultural Drudgery Index (ADI 0–100) evaluating postural strain (30%), repetitive frequency (25%), work/rest deficit (20%), load burden (15%), and upper limb hazard (10%).',
      'Integrated validated occupational standards: REBA, RULA, ISO 11226 static posture limits, and Revised NIOSH Lifting Equation with L5/S1 spinal compression force calculation (N).',
      'Built a 1-Hour Activity Standardization Engine mathematically normalizing tracked durations to 3600s hourly baselines, backed by 29/29 passed pytest suites.',
    ],
    metrics: { testCoverage: '29/29 Tests', accuracy: '17 Keypoints', standards: 'REBA / RULA / NIOSH', outputParams: '11 Standardized' },
    problemStatement: 'Agricultural field workers suffer high rates of Musculoskeletal Disorders (MSDs) from repetitive bending, stooping, and load carrying. Traditional ergonomic assessments require invasive wearable sensors or tedious manual frame-by-frame scoring by human ergonomists.',
    algorithmDetails: {
      formula: 'Scaling Factor S = 3600 / TrackedSeconds',
      subformula: 'ADI = 0.30×Postural + 0.25×Repetition + 0.20×Duration + 0.15×Load + 0.10×ArmStrain',
      semanticScoreFormula: 'Trunk Flexion Angle θ_trunk >= 45° -> Severe Stooping | Knee Angle θ_knee < 120° -> Squatting',
      filterScoreFormula: 'NIOSH RWL = LC × HM × VM × DM × AM × FM × CM | L5/S1 Compression Force (N)',
      penalties: [
        { condition: 'Standing Upright', penalty: 'θ_knee >= 160° and θ_hip >= 150°' },
        { condition: 'Bending / Stooping', penalty: 'θ_trunk >= 45° with extended knees θ_knee >= 130°' },
        { condition: 'Squatting / Kneeling', penalty: 'θ_knee < 120° and θ_hip < 120°' },
        { condition: 'Overhead Arm Strain', penalty: 'Shoulder Elevation Angle > 45° and > 90°' },
      ],
      aiFallback: 'Sequential stream grab sampling (cap.grab()) prevents HEVC (H.265), MPEG-TS, and 4K bitstream seek corruption (PPS/POC errors), maintaining real-time throughput on long field recordings.',
    },
    architectureDiagram: `+-----------------------------------------------------------------------------------+
|                                1. PERCEPTION LAYER                                |
|    - VideoProcessor (Sequential Stream Sampling, HEVC/MPEG-TS Handler)            |
|    - PoseEstimator (YOLOv8-Pose: 17 Keypoints @ Confidence > 0.3)                 |
|    - ObjectDetector (YOLOv8: Tools, Loads, Crates, Equipment)                     |
|    - ByteTrack / BoT-SORT & TrackletStitcher (Spatial-Temporal Hungarian Match)   |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                               2. INTERPRETATION LAYER                             |
|    - JointAngles (Trunk Flexion, Knee, Hip, Shoulder & Elbow Vectors)             |
|    - PostureClassifier (7 Geometric Postures + Temporal Smoothing)                |
|    - RepetitionDetector (SciPy FFT Peak Detection, CPM & Frequency)               |
|    - ActivitySegmenter (Work Bouts vs. Rest & Recovery Segmentation)              |
|    - TripCounter (Field Transit Bouts & Cumulative Pixel Distance)                |
+------------------------------------------+----------------------------------------+
                                           |
                                           v
+-----------------------------------------------------------------------------------+
|                           3. ANALYTICS & REPORTING LAYER                          |
|    - HourlyStandardiser (Mathematical Normalization to 1-Hour Baseline)           |
|    - DrudgeryCalculator (5-Pillar ADI 0-100 Continuous Score & Fatigue)           |
|    - ErgonomicScorer (REBA + RULA + ISO 11226 + NIOSH L5/S1 Compression Force)    |
|    - PDFGenerator & ReportGenerator (JSON, CSV, & Publication-Ready PDF Export)   |
+-----------------------------------------------------------------------------------+`,
    features: [
      { title: '1-Hour Activity Standardisation Engine', desc: 'Normalizes tracked durations and counts to a 3600s baseline for hourly posture durations, cycle counts, and work-to-rest ratios.' },
      { title: '7 Geometric Action Classifiers', desc: 'Classifies standing, sitting, bending/stooping, squatting, walking, load carrying, and work/rest bouts via trigonometric joint vectors.' },
      { title: 'Arm Postural Hazard Study', desc: 'Calculates upper limb shoulder elevation (>45° and >90°) with color-coded skeleton HUD overlays on processed video.' },
      { title: '5-Pillar Agricultural Drudgery Index', desc: 'Composite fatigue score (0-100) combining postural, repetition, continuous work duration, load, and arm elevation burdens.' },
      { title: 'Ergonomic Standards & NIOSH Engine', desc: 'Calculates REBA, RULA, ISO 11226 violations, Recommended Weight Limit (RWL), and L5/S1 spinal disc compression force in Newtons.' },
    ],
    outcomes: [
      { metric: 'Motion Capture Requirement', traditional: 'Expensive wearable sensor suits', matchmind: 'Monocular video (Zero wearable sensors)' },
      { metric: 'Assessment Turnaround', traditional: 'Hours of manual video tagging', matchmind: 'Real-time automated CV inference' },
      { metric: 'Standardization', traditional: 'Raw uncalibrated observation', matchmind: '1-Hour Mathematical Normalization' },
      { metric: 'MSD Risk Quantifier', traditional: 'Subjective visual estimates', matchmind: 'REBA / RULA / NIOSH L5/S1 Compression' },
      { metric: 'Test Suite Reliability', traditional: 'Untested ad-hoc scripts', matchmind: '29/29 Pytest Passed Suite' },
    ],
  },
  {
    id: 'summer70',
    name: 'Summer70',
    headline: 'Solo-Architected EdTech Learning & Assessment Platform',
    label: 'Solo EdTech Platform',
    category: 'Full-Stack Web',
    badge: 'Production',
    href: 'https://summer70.com',
    github: 'https://github.com/babludangi6266',
    visual: 'learning',
    image: '/images/summer70_preview.jpg',
    imageAlt: 'Summer70 student learning dashboard with live tests and video lessons',
    stack: ['MERN', 'Redux', 'Material UI', 'VPS', 'Nginx', 'Razorpay', 'Bunny.net CDN', 'PM2'],
    impact: 'End-to-end learning platform with paid course access gates, HD video streaming delivery, live exam assessments with negative marking, and production deployment serving hundreds of students.',
    points: [
      'Architected and deployed a scalable MERN platform on Hostinger VPS with Nginx reverse proxy and PM2 process management for zero-downtime operation.',
      'Integrated Bunny.net CDN for low-latency HD lecture delivery with secure upload pipelines, CORS handling, and adaptive streaming for 3G+ connections.',
      'Built OTP authentication, Razorpay payment gateway, course access gates, timed assessments with negative marking, and real-time analytics dashboard.',
    ],
    metrics: { users: '500+', apis: '120+', uptime: '99.8%', latency: '<180ms' },
    problemStatement: 'EdTech platforms struggle with high video delivery latency over low-bandwidth mobile connections, unsecure video direct links, complex payment verification, and server crashes during concurrent online exam events.',
    algorithmDetails: {
      formula: 'AssessmentScore = (CorrectAnswers × Weight_c) - (IncorrectAnswers × Penalty_p)',
      subformula: 'CDN Edge Routing: Client Geo-IP -> Lowest Latency Bunny.net Edge Node',
      semanticScoreFormula: 'Payment Signature HMAC SHA-256 Verification: crypto.createHmac(secret).update(orderId + "|" + paymentId)',
      filterScoreFormula: 'Zero-Downtime Rolling Restarts via PM2 Cluster instances across CPU cores',
      penalties: [
        { condition: 'Incorrect MCQ Submission', penalty: '-0.25x or -0.33x negative marking' },
        { condition: 'Expired Assessment Timer', penalty: 'Auto-commit with timestamp lock' },
        { condition: 'Unauthorized Stream Access', penalty: 'Encrypted tokenized video playback URLs' },
      ],
      aiFallback: 'Adaptive bitrate fallback adjusts stream quality smoothly between 1080p, 720p, 480p, and 360p based on client network bandwidth fluctuations.',
    },
    architectureDiagram: `[React + Redux SPA] ---> [Nginx Reverse Proxy & SSL] ---> [Node/Express Cluster (PM2)]
         |                                                                |
         +--> [Bunny.net Global CDN (HLS Video)]                          +--> [MongoDB Replica]
         +--> [Razorpay Gateway API]                                      +--> [Redis Session Cache]`,
    features: [
      { title: 'Bunny.net Video CDN Pipeline', desc: 'Secure tokenized video streaming with adaptive bitrate transcoding for smooth playback on 3G+ mobile connections.' },
      { title: 'Timed Exam Assessment Engine', desc: 'Real-time examination countdown timers, question palette navigation, negative marking rules, and instant scorecard generation.' },
      { title: 'Razorpay Payment Gateway', desc: 'Secure course enrollment with automated webhook signature verification and instant access provisioning.' },
      { title: 'Hostinger VPS Production Infrastructure', desc: 'Custom configured Nginx reverse proxy with SSL termination, Gzip compression, and PM2 cluster management.' },
    ],
    outcomes: [
      { metric: 'Active Students Enrolled', traditional: 'Manual offline management', matchmind: '500+ Active Students' },
      { metric: 'Video Latency', traditional: 'High buffering on local storage', matchmind: '<150ms Low-Latency Bunny CDN' },
      { metric: 'Uptime SLA', traditional: 'Frequent downtimes on basic shared host', matchmind: '99.8% Uptime on VPS' },
    ],
  },
  {
    id: 'icar-ciwa-niswa',
    name: 'ICAR-CIWA NISWA',
    headline: 'National Agricultural Research, Gender Intelligence & 10L+ Farmers Database Platform',
    label: 'National Government Agricultural Intelligence',
    category: 'AI & Enterprise',
    badge: 'Govt. of India / ICAR',
    href: 'https://icar-ciwa-niswa.in',
    github: 'https://github.com/babludangi6266',
    visual: 'ai-search',
    image: '/images/niswa_preview.jpg',
    imageAlt: 'NISWA Agricultural research and AI intelligence dashboard',
    stack: ['React 18', 'Node.js', 'Express.js', 'MySQL Enterprise', 'Agentic AI', 'RAG Architecture', 'Vector DB', 'Firebase Auth', 'AWS S3', 'Redis', 'Docker', 'Linux VPS'],
    impact: 'National-scale agricultural intelligence portal under ICAR-CIWA housing 10 Lakh+ (1,000,000+) demographic and occupational records of farmers across all 36 Indian States and Union Territories. Powered by 500+ approved REST APIs, multilingual Agentic RAG search, and role-based governance for agricultural scientists and policymakers.',
    points: [
      'Architected a nationwide relational and document data lake handling 10 Lakh+ (1M+) gender-disaggregated demographic records of Indian farmers, women agricultural workers, and self-help groups across all 36 States & UTs.',
      'Engineered and secured 500+ approved production REST API endpoints managing multi-tiered role-based access control (RBAC) across national ICAR institutes, state agricultural universities, and field scientists.',
      'Designed an Agentic AI & RAG semantic search engine querying unstructured agricultural whitepapers, government schemes, crop health indices, and ergonomic survey findings with source citations.',
      'Implemented high-throughput MySQL indexing with Redis caching, reducing query latency across million-row demographic datasets from 3.8s down to <95ms.',
      'Constructed automated data export, state-wise comparative benchmarking dashboards, and AWS S3 secure image/document vaults with zero data-loss records.',
    ],
    metrics: { nationalRecords: '10 Lakh+ (1M+)', approvedApis: '500+ Endpoints', coverage: 'All 36 States/UTs', scientistsServed: '2,500+ Researchers', uptime: '99.9%' },
    problemStatement: 'India\'s 10 Lakh+ women and smallholder farmers lacked a unified, standardized digital data platform. Agricultural researchers and policymakers at ICAR and government bodies struggled with fragmented, manual Excel records scattered across hundreds of district institutes, severely delaying policy interventions, farm equipment customization, micro-credit access, and state-level welfare rollouts.',
    algorithmDetails: {
      formula: 'Demographic Index = Sum(StateWeight_i × (ParticipationRate_i × 0.45 + LandHolding_i × 0.35 + CreditAccess_i × 0.20))',
      subformula: 'Agentic RAG Pipeline: Query -> 768-dim Embeddings -> Nearest Neighbor Cosine Search (Threshold >= 0.82) -> LLM Answer',
      semanticScoreFormula: 'B-Tree Partitioned Indexes on [state_id, district_id, crop_category, demographic_tier] + Redis Cache',
      filterScoreFormula: 'Multi-Tiered RBAC Gates (SuperAdmin, National Coordinator, State Scientist, Field Officer, Public Guest)',
      penalties: [
        { condition: 'Unverified District Submission', penalty: 'Flagged for Institutional State Coordinator Audit' },
        { condition: 'Duplicate Demographic Entry', penalty: 'Deduplicated via Farmer-ID / Hashing' },
      ],
      aiFallback: 'Automatic fallback from Vector Semantic Engine to Full-Text MySQL Boolean Search when external vector API quotas are saturated.',
    },
    architectureDiagram: `+-----------------------------------------------------------------------------------+
|                        1. CLIENT & SCIENTIST PORTAL LAYER                         |
|   - React 18 SPA + Responsive Dashboard (36 States/UTs Map Analytics)             |
|   - Multilingual AI Search Query Bar (Natural Language Voice/Text Search)         |
|   - Multi-Tier RBAC Access Portal (Researchers, Field Officers, ICAR Admins)      |
+------------------------------------------+----------------------------------------+
                                           | HTTPS / JWT Bearer Tokens
                                           v
+-----------------------------------------------------------------------------------+
|                     2. API GATEWAY & SECURITY (500+ APPROVED APIS)                |
|   - Express.js Enterprise Gateway (500+ Modular REST Endpoints)                   |
|   - Rate Limiting, CORS, Audit Logging, & Request Validation Filters              |
|   - Firebase Auth + Government Institutional Single Sign-On (SSO)                 |
+---------------------+--------------------+--------------------+-------------------+
                      |                    |                    |
                      v                    v                    v
+-----------------------------+ +---------------------+ +---------------------------+
| 3. AGENTIC RAG SEARCH ENGINE| | 4. DEMOGRAPHIC DATA | | 5. CLOUD STORAGE VAULT    |
| - 768-dim Vector Embeddings | | - MySQL Enterprise  | | - AWS S3 Document Vault   |
| - Vector DB (KNN Cosine)    | | - 10 Lakh+ Records  | | - Research Whitepapers    |
| - Policy Context Synthesis  | | - Partitioned Index | | - Survey Photographs     |
| - Source-Attributed Answers | | - Redis Cache Layer | | - PDF Publication Exports |
+-----------------------------+ +---------------------+ +---------------------------+`,
    features: [
      { title: '10 Lakh+ National Farmer Database Lake', desc: 'Centralized repository standardizing over 1,000,000 farmer demographic and agricultural records across 28 states and 8 union territories.' },
      { title: '500+ Approved Production REST APIs', desc: 'Secure modular API surface powering analytics, district-level data ingestion, multi-level verification workflows, and automated reporting.' },
      { title: 'Agentic RAG Natural-Language AI Search', desc: 'Allows policy scientists to ask questions in plain language and immediately receive synthesized data backed by official government research citations.' },
      { title: 'National & State Comparative Dashboards', desc: 'Interactive geographic heatmaps, crop participation ratios, drudgery analysis, and demographic progression tracking.' },
      { title: 'AWS S3 Document & Evidence Vault', desc: 'High-availability storage for verified field survey documents, photographic evidence, and peer-reviewed ICAR publications.' },
    ],
    outcomes: [
      { metric: 'National Data Scale', traditional: 'Fragmented offline district spreadsheets', matchmind: '10 Lakh+ (1M+) Centralized Live Records' },
      { metric: 'Approved REST APIs', traditional: 'Zero unified API infrastructure', matchmind: '500+ Production Approved Endpoints' },
      { metric: 'Policy Query Latency', traditional: 'Weeks of manual cross-state compilation', matchmind: '<95ms Database Query & Instant AI Search' },
      { metric: 'Geographic Coverage', traditional: 'Limited regional data silos', matchmind: 'All 36 Indian States & Union Territories' },
      { metric: 'Institutional Scientists', traditional: 'Isolated academic papers', matchmind: '2,500+ Active Agricultural Researchers' },
    ],
  },
  {
    id: 'erp-excel',
    name: 'ERP Excel',
    headline: 'Manufacturing Enterprise Operations ERP System',
    label: 'Manufacturing ERP',
    category: 'Enterprise',
    badge: 'Production',
    href: 'https://erp-excel.tech',
    github: 'https://github.com/babludangi6266',
    visual: 'erp',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Manufacturing factory automated ERP tracking',
    stack: ['MERN', 'MySQL', 'RBAC', 'WhatsApp API', 'VPS', 'Chart.js'],
    impact: 'Custom enterprise ERP system for manufacturing operations — inventory management, production tracking, real-time dispatch alerts, and multi-role organizational workflows.',
    points: [
      'Translated complex manufacturing requirements into structured digital workflows covering raw materials, production batches, quality checks, and shipping.',
      'Implemented secure role-based access control (RBAC) for multi-user organizational hierarchies — from factory floor operators to management dashboards.',
      'Engineered relational schemas for interconnected enterprise data and built real-time reporting with WhatsApp notification integration for critical alerts.',
    ],
    metrics: { users: '200+', apis: '150+', uptime: '99.9%', modules: '8' },
    problemStatement: 'Manufacturing plants struggle with disjointed paper logs, inventory stockouts, delayed dispatch notifications, and lack of granular role permissions between shop floor workers and executive management.',
    algorithmDetails: {
      formula: 'Reorder Point ROP = (Daily Usage Rate × Lead Time) + Safety Stock',
      subformula: 'Production Yield = (Finished Quality Units / Raw Material Inflow Units) × 100',
      semanticScoreFormula: 'Bitmask RBAC Authorization: (UserRole & RequiredPermission) === RequiredPermission',
      filterScoreFormula: 'Automated WhatsApp Webhook Trigger upon Batch Stage Completion',
      penalties: [],
      aiFallback: 'Automatic alert escalation if batch quality inspection fails threshold criteria.',
    },
    architectureDiagram: `[Factory Terminal UI] ---> [Express Backend Router] ---> [MySQL Relational DB]
                                    |
                                    +---> [WhatsApp Webhook Notification API]
                                    +---> [Live Production Telemetry & Analytics]`,
    features: [
      { title: 'Automated Inventory & ROP Triggers', desc: 'Real-time stock level monitoring with automatic purchase order alerts when raw materials hit reorder thresholds.' },
      { title: 'Role-Based Access Hierarchy', desc: 'Granular permissions differentiating plant operators, inventory managers, quality inspectors, and executive directors.' },
      { title: 'WhatsApp Dispatch Bot Integration', desc: 'Sends instant WhatsApp dispatch alerts and delivery tracking links to logistics managers and clients.' },
    ],
    outcomes: [
      { metric: 'Stockout Reduction', traditional: 'Frequent material shortages', matchmind: 'Zero stockout incidents' },
      { metric: 'Dispatch Communication', traditional: 'Manual phone calls & emails', matchmind: 'Instant automated WhatsApp alerts' },
      { metric: 'Uptime Reliability', traditional: 'Unstable local server', matchmind: '99.9% Production Uptime' },
    ],
  },
  {
    id: 'akg-properties',
    name: 'AKG Properties',
    headline: 'Real Estate & Multi-Division Corporate Platform',
    label: 'Real Estate Platform',
    category: 'Client Delivery',
    badge: 'Client',
    href: 'https://akg-property.vercel.app/',
    github: 'https://github.com/babludangi6266',
    visual: 'property',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Luxury real estate architectural development',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Responsive Design', 'SEO', 'Vercel'],
    impact: 'Corporate real estate web platform for the Aadish Kamakshi Group — supporting buy, sell, rent services with 5-step property verification and corporate gold-accent design.',
    points: [
      'Built a premium corporate-grade landing platform with gold-accent dark theme, grid-based service layouts, and modular card components for property listings.',
      'Engineered multi-division service architecture (Property, Finance, Import/Export) with dynamic "Coming Soon" and "Active" module states and CTA routing.',
      'Implemented testimonials carousel, trust verification checklist, responsive property category sections, and SEO-optimized meta structure for organic discovery.',
    ],
    metrics: { views: '2K+', sections: '12+', score: '95 SEO', responsive: '100%' },
    problemStatement: 'Real estate clients required a prestigious corporate web presence to highlight property acquisitions, multi-division services (finance, import/export), and build buyer trust.',
    algorithmDetails: {
      formula: 'Property Matching Score based on Location + Budget + BHK + Verification Tier',
      subformula: 'SEO Schema.org Structured RealEstateAgent & Product markup',
      semanticScoreFormula: 'Optimized Critical Rendering Path for fast LCP under 1.2s',
      filterScoreFormula: 'Responsive breakpoint grids with fluid CSS clamp() typography',
      penalties: [],
      aiFallback: 'Dynamic fallback cards for unlisted or pending verification properties.',
    },
    architectureDiagram: `[React + Vite Frontend] ---> [Vercel Edge Global Network] ---> [Client Inquiry Routing API]`,
    features: [
      { title: 'Gold-Accent Luxury UI', desc: 'Custom dark-mode design system with metallic gold accents, glassmorphic listing cards, and fluid animations.' },
      { title: '5-Step Trust Verification', desc: 'Clear step-by-step verification badges assuring property authenticity and legal compliance for prospective buyers.' },
      { title: 'Multi-Division Architecture', desc: 'Integrated portals for Real Estate, Finance Advisory, and Import/Export corporate branches.' },
    ],
    outcomes: [
      { metric: 'Lighthouse SEO Score', traditional: 'Low organic ranking', matchmind: '95+ SEO Lighthouse Score' },
      { metric: 'Client Inquiries', traditional: 'Scattered unverified leads', matchmind: 'Structured direct inquiry funnel' },
    ],
  },
  {
    id: 'travel-culture',
    name: 'Travel Culture',
    headline: 'Immersive Travel & Tourism Booking Portal',
    label: 'Travel & Tourism Platform',
    category: 'Client Delivery',
    badge: 'Client',
    href: 'https://trave-culture.vercel.app/',
    github: 'https://github.com/babludangi6266',
    visual: 'travel',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Scenic travel destination and vacation itinerary planner',
    stack: ['React', 'Vite', 'Dark/Light Theme', 'Carousel UI', 'WhatsApp API', 'Vercel'],
    impact: 'Full-featured travel agency platform with immersive hero carousels, tour packages with pricing, destination search, and WhatsApp-integrated booking.',
    points: [
      'Developed immersive multi-slide hero carousel with thumbnail navigation, destination search filters, and category-based tour discovery for 50+ destinations.',
      'Built featured tour package listings with discount badges, pricing breakdowns, IATA accreditation badges, and traveler review dashboards with ratings.',
      'Integrated WhatsApp floating action for instant itinerary planning, implemented light/dark theme toggle with smooth CSS transitions, and mobile-first design.',
    ],
    metrics: { destinations: '50+', packages: '30+', theme: '2 modes', bookings: '100% Mobile Ready' },
    problemStatement: 'Travelers get overwhelmed by complicated booking checkouts. The agency needed a visually arresting showcase with 1-click WhatsApp itinerary creation.',
    algorithmDetails: {
      formula: 'Package Pricing = BasePrice × (1 - DiscountPercentage) + SeasonalTaxes',
      subformula: 'Destination Search: Substring Fuzzy Match over Name, Country, and Category',
      semanticScoreFormula: 'CSS Custom Property Theme Tokens with Zero-FOUC (Flash of Unstyled Content)',
      filterScoreFormula: 'Dynamic WhatsApp URL string generation with pre-populated package metadata',
      penalties: [],
      aiFallback: 'Default destination fallback recommendations when search query matches 0 records.',
    },
    architectureDiagram: `[React UI Carousel] ---> [Destination Search Filter] ---> [WhatsApp Direct Booking Bot]`,
    features: [
      { title: 'Multi-Slide Thumbnail Carousel', desc: 'Hero slider with interactive thumbnail preview switching and ambient background transitions.' },
      { title: '1-Click WhatsApp Booking', desc: 'Floating action trigger that pre-populates trip details directly into WhatsApp chats for instant booking.' },
      { title: 'IATA Accredited Tour Cards', desc: 'Structured pricing, discount percentage badges, duration tags, and verified traveler review ratings.' },
    ],
    outcomes: [
      { metric: 'Destination Discovery', traditional: 'Static text brochure', matchmind: '50+ Interactive Tour Destinations' },
      { metric: 'Booking Conversion', traditional: 'High drop-off on long forms', matchmind: 'Direct WhatsApp instant checkout' },
    ],
  },
  {
    id: 'aurea-living',
    name: 'AURÉA Living',
    headline: 'Luxury Minimalist Home Décor E-Commerce Storefront',
    label: 'E-Commerce / Home Décor',
    category: 'Client Delivery',
    badge: 'Client',
    href: 'https://homedecor-pi.vercel.app/',
    github: 'https://github.com/babludangi6266',
    visual: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern minimalist luxury furniture and interior styling',
    stack: ['React', 'Vite', 'Product Catalog', 'Snap Scroll', 'Cart System', 'Vercel'],
    impact: 'Luxury e-commerce storefront for handcrafted home furnishings — editorial-grade minimalist design, horizontal snap-scroll catalogs, and social-proof gallery.',
    points: [
      'Crafted luxury editorial-grade storefront with monochromatic dark theme, elegant serif typography, spacious whitespace-driven layouts, and premium micro-animations.',
      'Built horizontal snap-scroll product catalogs with zoom-on-hover effects, quick-add cart triggers, structured pricing cards with star ratings and material tags.',
      'Implemented social proof gallery (#AUREALiving), community favorites slider, multi-column footer with Shop/Brand/Support categorization, and newsletter capture.',
    ],
    metrics: { products: '80+', categories: '8+', design: 'Editorial', cartSpeed: 'Instant UI' },
    problemStatement: 'High-end home décor brands require an aesthetic editorial experience that highlights artisanal craftsmanship rather than generic cluttered marketplace layouts.',
    algorithmDetails: {
      formula: 'Cart Total = Sum(ItemPrice × Quantity) + ShippingTier',
      subformula: 'CSS Scroll Snap Points: scroll-snap-type: x mandatory for smooth horizontal catalog browsing',
      semanticScoreFormula: 'Optimistic UI state transitions for sub-millisecond cart item quantity updates',
      filterScoreFormula: 'Category filtering with smooth CSS cross-fade layout transitions',
      penalties: [],
      aiFallback: 'Fallback placeholder artwork with elegant typography if high-res image is delayed.',
    },
    architectureDiagram: `[Editorial React Storefront] ---> [Snap-Scroll Product Catalog] ---> [Optimistic Cart State]`,
    features: [
      { title: 'Editorial Minimalist Aesthetic', desc: 'Monochromatic palette, generous whitespace, refined typography, and subtle micro-interactions.' },
      { title: 'Horizontal Snap-Scroll Catalog', desc: 'Smooth momentum-based product browsing with quick-view zoom and 1-tap cart additions.' },
      { title: 'Social Proof Showcase', desc: 'Curated #AUREALiving community gallery showcasing real customer interior setups.' },
    ],
    outcomes: [
      { metric: 'Visual Appeal', traditional: 'Cluttered generic store', matchmind: 'Editorial-grade luxury aesthetic' },
      { metric: 'Product Catalog', traditional: 'Rigid grid listing', matchmind: 'Fluid horizontal snap-scroll browsing' },
    ],
  },
];
