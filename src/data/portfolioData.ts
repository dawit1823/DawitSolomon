export type ProjectCategory =
  | 'all'
  | 'web'
  | 'mobile'
  | 'automation'
  | 'games-security';

export interface SnapshotSlide {
  src: string;
  caption: string;
  fit?: 'cover' | 'contain';
  bg?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  stack: string[];
  role: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  snapshots?: SnapshotSlide[];
  externalUrl?: string;
  externalLabel?: string;
  summary: string;
  commercialInsight: string;
  highlights: string[];
  accentTint: string;
}

export interface TimelineEntry {
  index: string;
  period: string;
  title: string;
  organization: string;
  track: 'engineering' | 'commercial' | 'hybrid';
  trackLabel: string;
  summary: string;
  deliverables: string[];
}

export interface AutomationStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  inputs: string;
  output: string;
}

export interface AutomationPipeline {
  id: 'video' | 'research';
  name: string;
  year: string;
  summary: string;
  platforms: string;
  stages: AutomationStage[];
}

export interface ExperienceEntry {
  index: string;
  period: string;
  title: string;
  organization: string;
  track: 'engineering' | 'commercial' | 'hybrid';
  trackLabel: string;
  bullets: string[];
  meta?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Dawit Solomon',
  role: 'Computer Engineer & Sales Specialist',
  location: 'Addis Ababa, Ethiopia',
  email: 'dawitsolomon1823@gmail.com',
  phone: '+251918230227',
  site: 'dawitsolomon.pages.dev',
  telegram: '@yabede_bingo_bot',
  languages: ['English (Fluent)', 'Amharic (Native)'],
  eyebrow: 'Addis Ababa, Ethiopia · Computer Engineer · Jotun Sales Specialist',
  headline: 'I turn real customer problems into fast, reliable software.',
  lead: 'Computer engineer and Jotun sales specialist with 3+ years on the front line of paint retail and project sales, backed by a software development and cyber security background. I know how customers choose, buy and complain — so the software I build fits real workflows, solves real problems, and sells.',
  about: [
    'Detail-oriented professional with 3+ years in a Jotun branch shop, specializing in Multicolor tinting machine operation, accurate colour matching, and sales — with strong ability to troubleshoot and resolve both hardware and software issues so operations run smoothly.',
    'Software side: BSc in Computer Engineering (Bahir Dar University), software developer at DAN Energy, participated in cyber security projects (system security, vulnerability analysis, protective measures), and I build web, Flutter mobile and local AI automation products.',
    'Committed to high HSEQ standards, consistent product quality and excellent customer service. Reliable, proactive, and focused on efficient operations and customer satisfaction.',
  ],
  heroImage: '/assets/aistudio/photo_2022-12-18_00-16-32_c5eb02ac.jpg',
  heroImageAlt: 'Portrait of Dawit Solomon, Computer Engineer and Sales Specialist',
  metrics: [
    { label: 'Jotun Retail & Project Sales', value: '3+', detail: 'Years on the front line of paint sales' },
    { label: 'Software, Security & AI', value: '2022–2026', detail: 'Active building & engineering span' },
    { label: 'Sold Directly to Clients', value: '~2 software · ~5 websites', detail: 'Commercial software & web deliveries' },
    { label: 'BSc Computer Engineering', value: '3.17 / 4.0', detail: 'GPA, Bahir Dar University' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'qelemat',
    title: 'Qelemat Color Suite',
    subtitle: 'Professional paint visualization and architectural color tools',
    date: '2025',
    category: 'web',
    categoryLabel: 'Web & SaaS',
    stack: ['Next.js', 'React', 'Color Science UI', 'Cloudflare Pages'],
    role: 'Founder & Full-Stack Engineer',
    featured: true,
    image: '/assets/aistudio/qelemat_4bbf1114.png',
    imageAlt: 'Qelemat — The Ultimate Color Toolkit web application screenshot',
    snapshots: [
      {
        src: '/assets/aistudio/qelemat_4bbf1114.png',
        caption: '01 / 05 · Qelemat — The Ultimate Color Toolkit Landing Interface',
        fit: 'contain',
        bg: '#09090B',
      },
      {
        src: '/assets/aistudio/qelemattt_57c096c7.PNG',
        caption: '02 / 05 · Color Library — Official Brand Collections & JOTUN Swatches',
        fit: 'contain',
        bg: '#09090B',
      },
      {
        src: '/assets/aistudio/qelematref_27a05cfa.PNG',
        caption: '03 / 05 · Color Visualizer — Kitchen Day & Night Paint Mode',
        fit: 'contain',
        bg: '#09090B',
      },
      {
        src: '/assets/aistudio/trends_213d0f30.PNG',
        caption: '04 / 05 · Jotun Color Trends — Curated 2026 Living Palettes',
        fit: 'contain',
        bg: '#09090B',
      },
      {
        src: '/assets/aistudio/menu_201ffd0c.PNG',
        caption: '05 / 05 · Gradient & Color Tools — Picker, Mixer & Contrast Checker',
        fit: 'contain',
        bg: '#09090B',
      },
    ],
    externalUrl: 'https://qelemat.pages.dev',
    externalLabel: 'Visit qelemat.pages.dev',
    summary:
      'Originally launched at Qelemat.com and updated at qelemat.pages.dev, Qelemat is a suite of colour visualization and matching tools built for homeowners, painters, contractors, architects, and interior designers.',
    commercialInsight:
      'Grew out of simple tools I built at the Jotun branch shop to help customers visualize paint colours and choose suitable Jotun products before tinting.',
    highlights: [
      'Interactive home paint preview and multi-swatch palette builder',
      'Curated workflows tailored for painters, homeowners, architects, and designers',
      'Fast responsive Next.js and React interface deployed on edge infrastructure',
    ],
    accentTint: 'bg-primary-soft',
  },
  {
    id: 'jstock',
    title: 'Jstock ERP',
    subtitle: 'End-to-end inventory, HR, and Sage 50-grade accounting for paint & construction',
    date: '2025',
    category: 'mobile',
    categoryLabel: 'Mobile ERP',
    stack: ['Flutter', 'Financial Ledger', 'Inventory Control'],
    role: 'Product Architect & Mobile Engineer',
    featured: true,
    image: '/assets/aistudio/js_7ad47191.PNG',
    imageAlt: 'Jstock ERP mobile application JS logo',
    snapshots: [
      {
        src: '/assets/aistudio/js_7ad47191.PNG',
        caption: '01 / 05 · Jstock Mobile Application Brand Identity',
        fit: 'contain',
        bg: '#0E4194',
      },
      {
        src: '/assets/aistudio/Screenshot_20261116_120122_81ae3241.png',
        caption: '02 / 05 · Welcome to JStock — Inventory Management Onboarding',
        fit: 'contain',
        bg: '#F4F4F5',
      },
      {
        src: '/assets/aistudio/Screenshot_20261116_120547_1a47ec14.png',
        caption: '03 / 05 · JStock Account Sign-In & Multi-Provider Authentication',
        fit: 'contain',
        bg: '#F4F4F5',
      },
      {
        src: '/assets/aistudio/Screenshot_20261116_120357_85c35f08.png',
        caption: '04 / 05 · Manage Shops, Products, Sales & Employees',
        fit: 'contain',
        bg: '#F4F4F5',
      },
      {
        src: '/assets/aistudio/Screenshot_20261116_121207_33bc53c5.png',
        caption: '05 / 05 · Navigation Menu — General Ledger, Inventory, Sales & Payroll',
        fit: 'contain',
        bg: '#F4F4F5',
      },
    ],
    summary:
      'A comprehensive Flutter mobile application engineered for paint and construction material store owners as well as paint manufacturing companies, monitoring every purchase, sale, employee record, and full financial workflow.',
    commercialInsight:
      'Designed with complete functional parity to Peachtree (Sage 50) accounting workflows so manufacturing and retail operators can manage ledgers without desktop lock-in.',
    highlights: [
      'Full purchase, sales, and raw-material batch tracking for paint manufacturers',
      'Complete Peachtree (Sage 50) financial accounting, receivables, payables, and reporting',
      'Employee attendance, payroll, and branch-level permission controls',
    ],
    accentTint: 'bg-accent-soft',
  },
  {
    id: 'company-monitor',
    title: 'Company Monitor',
    subtitle: 'Building operations, rent tracking, employee oversight, and payment ledger',
    date: 'June 2024',
    category: 'mobile',
    categoryLabel: 'Mobile App',
    stack: ['Flutter', 'Firebase', 'Cloud Firestore'],
    role: 'Lead Mobile Developer',
    image: '/assets/aistudio/r_e_61f4a8d1.png',
    imageAlt: 'Company Monitor Flutter mobile app Admin Dashboard showing Overdue Rents, Companies, Tenants, Properties, Rent, Employees, GL Accounts, and Payments',
    imageFit: 'contain',
    imageBg: '#0F172A',
    snapshots: [
      {
        src: '/assets/aistudio/r_e_61f4a8d1.png',
        caption: '01 / 02 · Flutter Admin Dashboard — Overdue Rents, Companies & GL',
        fit: 'contain',
        bg: '#0F172A',
      },
      {
        src: '/assets/aistudio/r_e1_b07d812a.png',
        caption: '02 / 02 · Main Dashboard Menu — Bilingual English & Amharic Navigation',
        fit: 'contain',
        bg: '#0F172A',
      },
    ],
    summary:
      'Cross-platform mobile application built with Flutter and Firebase enabling building owners and property managers to centralize rent collection, employee management, recurring payments, and operational tasks.',
    commercialInsight:
      'Replaced fragmented paper receipts and spreadsheets for multi-tenant property owners with real-time payment visibility.',
    highlights: [
      'Automated tenant rent tracking and overdue payment alerts',
      'Real-time Firebase synchronization across owner and staff devices',
      'Integrated employee work logs and building maintenance expense tracking',
    ],
    accentTint: 'bg-accent-soft',
  },
  {
    id: 'benaber',
    title: 'Benaber.com',
    subtitle: 'Digital export showcase for Ethiopian specialty coffee exporters',
    date: 'March 2024',
    category: 'web',
    categoryLabel: 'Client Web',
    stack: ['Web Engineering', 'Responsive UI', 'B2B Export Portal'],
    role: 'Web Engineer & Consultant',
    image: '/assets/aistudio/benaber_6c055f36.PNG',
    imageAlt: 'Benaber Blue Family Trading PLC coffee and export website screenshot',
    snapshots: [
      {
        src: '/assets/aistudio/benaber_6c055f36.PNG',
        caption: '01 / 03 · Benaber Blue Family Trading PLC Export Portal',
      },
      {
        src: '/assets/aistudio/benaberlll_1cdb649d.PNG',
        caption: '02 / 03 · Export Products — Ethiopian Coffee, Peanuts & Green Mung',
        fit: 'contain',
        bg: '#F4F4F5',
      },
      {
        src: '/assets/aistudio/benaberkdd_c437a4db.PNG',
        caption: '03 / 03 · Import Products — Construction Glasses & Paper Products',
        fit: 'contain',
        bg: '#F4F4F5',
      },
    ],
    externalUrl: 'https://benaber.com',
    externalLabel: 'Open Benaber.com',
    summary:
      'One of several custom client websites engineered in March 2024, Benaber.com positions coffee exporters for international buyers with structured origin profiles, export grade storytelling, and direct trade inquiry flows.',
    commercialInsight:
      'Applied B2B sales positioning principles so international roasters immediately verify traceability, crop grades, and contact logistics.',
    highlights: [
      'Origin and processing showcase built for international green-coffee buyers',
      'Streamlined export inquiry capture and fast global page loads',
      'Delivered alongside a broader suite of custom commercial client sites',
    ],
    accentTint: 'bg-primary-soft',
  },
  {
    id: 'local-ai-automation',
    title: 'Local AI Automation Systems',
    subtitle: 'On-premise Video Editing & Distribution + Iterative Research Writer',
    date: '2026',
    category: 'automation',
    categoryLabel: 'AI Automation',
    stack: ['Local AI Models', 'Video Pipeline', 'Multi-Platform APIs'],
    role: 'AI Systems Engineer',
    image: '/assets/aistudio/n8n_video_edit_template_ec27c6e7.PNG',
    imageAlt: 'n8n local video editing and multi-platform distribution automation workflow',
    imageFit: 'contain',
    imageBg: '#18181B',
    summary:
      'Built locally in 2026 to meet surging demand for automated media and knowledge workflows—combining a zero-touch short-form video pipeline with a prompt-driven research authoring engine.',
    commercialInsight:
      'Running automation pipelines locally eliminates recurring per-minute cloud rendering fees while giving businesses private control over media and proprietary research.',
    highlights: [
      'Video Automation: auto-edits clips, burns in styled captions, mixes background music, and publishes to TikTok, Instagram, and YouTube',
      'Research Automation: accepts a title and guiding prompts to draft, structure, and iteratively update full research documents',
      'Local-first execution designed for predictable cost and continuous throughput',
    ],
    accentTint: 'bg-success-soft',
  },
  {
    id: 'yabedebingo',
    title: '@yabede_bingo_bot',
    subtitle: 'Interactive Bingo Game Web App & Telegram Mini App',
    date: '2026',
    category: 'games-security',
    categoryLabel: 'Web & Telegram Mini App',
    stack: ['Web App', 'Telegram Mini Apps', 'Real-Time Game Logic'],
    role: 'Full-Stack Game Developer',
    image: '/assets/aistudio/bingo_6a209c7a.PNG',
    imageAlt: 'Yabede Bingo Telegram Mini App and web game interface showing 75-Ball Bingo rooms',
    imageFit: 'contain',
    imageBg: '#0B1120',
    snapshots: [
      {
        src: '/assets/aistudio/bingo_6a209c7a.PNG',
        caption: '01 / 05 · Yabede Bingo Telegram Mini App Room Lobby',
        fit: 'contain',
        bg: '#0B1120',
      },
      {
        src: '/assets/aistudio/yabe_a31d014f.PNG',
        caption: '02 / 05 · Navigation Menu — Telebirr/CBE Wallet, Leaderboard & History',
        fit: 'contain',
        bg: '#0B1120',
      },
      {
        src: '/assets/aistudio/yabede_bdc4dd46.PNG',
        caption: '03 / 05 · 10 Birr Room — 400 Bingo Card Picker & Countdown Timer',
        fit: 'contain',
        bg: '#0B1120',
      },
      {
        src: '/assets/aistudio/hh_cd0a9b56.PNG',
        caption: '04 / 05 · Live 75-Ball Draw — Auto-Daub & Multi-Card Tracking',
        fit: 'contain',
        bg: '#0B1120',
      },
      {
        src: '/assets/aistudio/win_1e7ca127.PNG',
        caption: '05 / 05 · Instant Win Celebration & Birr Prize Pool Payout',
        fit: 'contain',
        bg: '#0B1120',
      },
    ],
    externalUrl: 'https://t.me/yabede_bingo_bot',
    externalLabel: 'Open @yabede_bingo_bot',
    summary:
      'A responsive Bingo game engineered simultaneously as a standalone web application and a native-feeling Telegram Mini App (@yabede_bingo_bot), bringing instant multiplayer rounds directly into Telegram chats.',
    commercialInsight:
      'Meeting players inside Telegram removes app-store friction and maximizes organic community retention.',
    highlights: [
      'Unified codebase powering both browser sessions and Telegram Mini App viewports',
      'Instant card generation, live number calling, and automated win verification',
      'Touch-first layout tuned for mobile portrait play',
    ],
    accentTint: 'bg-warm-soft',
  },
  {
    id: 'dan-energy-ekub',
    title: 'Cyber Security & Digital Ekub App',
    subtitle: 'Security engineering projects and digitized community savings at DAN Energy',
    date: 'November 2022',
    category: 'games-security',
    categoryLabel: 'Security & FinTech',
    stack: ['Cyber Security', 'Application Engineering', 'Digital Ekub'],
    role: 'Software Developer at DAN Energy',
    snapshots: [
      {
        src: '/src/assets/images/snap_dan_security_1795636405996.jpg',
        caption: '01 / 04 · Network Vulnerability Scan & Firewall Operations View',
      },
      {
        src: '/src/assets/images/snap_dan_audit_1795636406947.jpg',
        caption: '02 / 04 · Security Audit & Traffic Inspection Workstation',
      },
      {
        src: '/src/assets/images/snap_ekub_circle_1795636525327.jpg',
        caption: '03 / 04 · Digital Ekub Rotating Savings Circle & Turn Order',
      },
      {
        src: '/src/assets/images/snap_ekub_ledger_1795636408177.jpg',
        caption: '04 / 04 · Verified Member Deposits & Payout Audit Trail',
      },
    ],
    summary:
      'As a Software Developer at DAN Energy (2022–2023), contributed to startup software development and cyber security projects—system security, vulnerability analysis, and protective measures—alongside the Digital Ekub application.',
    commercialInsight:
      'Paired security-first engineering with culturally grounded financial software for transparent group savings.',
    highlights: [
      'Coding, testing, and feature implementation for startup software solutions',
      'System security, vulnerability analysis, and protective measures to strengthen software safety',
      'Contributed to the Digital Ekub rotating savings application',
    ],
    accentTint: 'bg-warm-soft',
  },
  {
    id: 'college-management',
    title: 'College Management System',
    subtitle: 'Bahir Dar University graduation project built with PHP',
    date: 'July 2022',
    category: 'web',
    categoryLabel: 'Graduation System',
    stack: ['PHP', 'Relational Database', 'HTML/CSS'],
    role: 'BSc Computer Engineering Graduate',
    snapshots: [
      {
        src: '/src/assets/images/snap_college_dashboard_1795636525711.jpg',
        caption: '01 / 04 · PHP College Admin Dashboard & Department Enrollment',
      },
      {
        src: '/src/assets/images/snap_college_students_1795636526133.jpg',
        caption: '02 / 04 · Student Registration Directory & Verification Portal',
      },
      {
        src: '/src/assets/images/snap_college_courses_1795636507667.jpg',
        caption: '03 / 04 · Weekly Course Timetable & Classroom Allocation Matrix',
      },
      {
        src: '/src/assets/images/snap_college_transcript_1795636526208.jpg',
        caption: '04 / 04 · Student Grade Sheet, GPA Summary & Academic Transcript',
      },
    ],
    summary:
      'BSc Computer Engineering graduation project at Bahir Dar University (July 2022), built with PHP to unify student registration, course scheduling, grading, and institutional administration.',
    commercialInsight:
      'Established foundational backend architecture, relational schema design, and role-based institutional workflows.',
    highlights: [
      'Student enrollment, department records, and academic transcript generation',
      'Role-separated portals for administrators, instructors, and students',
      'Built cleanly in PHP as the launching pad for subsequent full-stack work',
    ],
    accentTint: 'bg-primary-soft',
  },
];

export const EXPERIENCE_EDUCATION: ExperienceEntry[] = [
  {
    index: '01.',
    period: '2023 – 2026',
    title: 'Tinting Machine Operator, Retail Sales Specialist & Project Sales',
    organization: 'Jotun Paints Branch Shop',
    track: 'hybrid',
    trackLabel: 'Retail, Project Sales & Tooling',
    bullets: [
      'Operated and maintained Multicolor tinting machines, ensuring accurate colour matching and consistent paint quality to Jotun standards.',
      'Provided technical support by troubleshooting hardware and software issues, minimizing machine downtime.',
      'Helped customers choose suitable paint products and colours, delivering excellent service and increasing sales.',
      'Developed simple software tools that help customers visualize paint colours and choose suitable Jotun products (the seed of my Qelemat project).',
      'Built and maintained relationships with contractors, consultants, developers and key decision-makers.',
    ],
  },
  {
    index: '02.',
    period: '2022 – 2023',
    title: 'Software Developer',
    organization: 'DAN Energy',
    track: 'engineering',
    trackLabel: 'Engineering & Security',
    bullets: [
      'Contributed to the design and development of software solutions for startups: coding, testing and feature implementation.',
      'Participated in cyber security projects: system security, vulnerability analysis and protective measures to strengthen software safety.',
      'Contributed to the Digital Ekub application.',
    ],
  },
  {
    index: '03.',
    period: '2017 – 2022',
    title: 'Bachelor of Science in Computer Engineering',
    organization: 'Bahir-Dar University',
    track: 'engineering',
    trackLabel: 'Education · GPA 3.17 / 4.0',
    meta: 'GPA 3.17 / 4.0',
    bullets: [
      'Graduation project: College Management System in PHP (July 2022).',
    ],
  },
];

export const BUILDS_TIMELINE: TimelineEntry[] = [
  {
    index: '04.',
    period: 'March 2024',
    title: 'Client Web Platforms & Benaber.com',
    organization: 'Independent Client Engineering',
    track: 'hybrid',
    trackLabel: 'Web & Export Trade',
    summary:
      'Engineered multiple commercial websites for business clients, headlined by Benaber.com—a digital export platform crafted for Ethiopian coffee exporters.',
    deliverables: ['Benaber.com Coffee Exporters', 'Multi-Client Web Delivery', 'Conversion UI'],
  },
  {
    index: '05.',
    period: 'June 2024',
    title: 'Company Monitor Mobile App',
    organization: 'Property & Workforce Operations',
    track: 'engineering',
    trackLabel: 'Mobile Engineering',
    summary:
      'Built Company Monitor using Flutter and Firebase to give building owners unified mobile control over rent tracking, employee oversight, and payment records.',
    deliverables: ['Flutter Cross-Platform App', 'Firebase Backend', 'Rent & Payroll Workflows'],
  },
  {
    index: '06.',
    period: '2025',
    title: 'Qelemat Color Suite & Jstock Paint ERP',
    organization: 'Qelemat (qelemat.pages.dev) & Jstock',
    track: 'hybrid',
    trackLabel: 'Sales-Informed Products',
    summary:
      'Applied real-world lessons from selling paints at Jotun to independently build two software products: Qelemat (Next.js & React color tools for painters, homeowners, and architects) and Jstock (Flutter ERP for paint stores & manufacturers with full Sage 50 / Peachtree financial parity).',
    deliverables: ['Next.js / React Color Tools', 'Flutter Manufacturing & Retail ERP', 'Peachtree / Sage 50 Parity'],
  },
  {
    index: '07.',
    period: '2026',
    title: 'Local AI Automation & @yabede_bingo_bot Mini App',
    organization: 'AI Systems & Interactive Gaming',
    track: 'engineering',
    trackLabel: 'AI & Real-Time Apps',
    summary:
      'Engineered local Video and Research AI automation pipelines alongside @yabede_bingo_bot, a cross-surface Bingo game running on the web and inside Telegram Mini Apps.',
    deliverables: ['TikTok/IG/YT Video Pipeline', 'Prompt-Driven Research Engine', '@yabede_bingo_bot Telegram Mini App'],
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cyber-security',
    title: 'Cyber Security Training',
    issuer: 'Mastercard Foundation certified',
  },
  {
    id: 'jotun-sales',
    title: 'Diploma, Jotun Sales Specialist',
    issuer: 'Jotun certified',
  },
];

export const AUTOMATION_PIPELINES: AutomationPipeline[] = [
  {
    id: 'video',
    name: 'Local Video Automation',
    year: '2026',
    summary:
      'End-to-end local production pipeline that transforms raw footage into captioned, music-scored vertical videos and publishes them across short-form channels automatically.',
    platforms: 'TikTok · Instagram Reels · YouTube Shorts',
    stages: [
      {
        id: 'v-ingest',
        step: '01',
        title: 'Source Clip & Script Ingest',
        summary: 'Loads raw video assets locally and extracts timing cues for pacing and cuts.',
        inputs: 'Raw video footage, topic hook, target aspect ratio (9:16)',
        output: 'Trimmed base timeline with silence removal and scene markers',
      },
      {
        id: 'v-edit',
        step: '02',
        title: 'Automated Text & Music Layering',
        summary: 'Generates synchronized on-screen text overlays and mixes background audio levels.',
        inputs: 'Timed transcript cues, style rules, background music track',
        output: 'Rendered MP4 with kinetic captions and balanced audio mix',
      },
      {
        id: 'v-publish',
        step: '03',
        title: 'Multi-Platform Publishing',
        summary: 'Dispatches finished exports with tailored titles and descriptions across social endpoints.',
        inputs: 'Final rendered video, platform metadata, posting schedule',
        output: 'Published posts live on TikTok, Instagram, and YouTube',
      },
    ],
  },
  {
    id: 'research',
    name: 'Local Research Automation',
    year: '2026',
    summary:
      'Structured local research authoring system that accepts a title, follows user prompts, and performs iterative section updates to produce organized papers.',
    platforms: 'Local LLM Execution · Structured Markdown / Docs',
    stages: [
      {
        id: 'r-title',
        step: '01',
        title: 'Title & Scope Initialization',
        summary: 'Accepts the target research title and decomposes it into a coherent multi-section outline.',
        inputs: 'Research title, domain focus, target depth',
        output: 'Hierarchical section blueprint and key research questions',
      },
      {
        id: 'r-draft',
        step: '02',
        title: 'Prompt-Guided Section Authoring',
        summary: 'Accepts custom user prompts to synthesize well-organized prose, comparisons, and findings.',
        inputs: 'Section blueprint, steering prompt instructions',
        output: 'Structured multi-chapter research manuscript',
      },
      {
        id: 'r-update',
        step: '03',
        title: 'Iterative Update & Refinement',
        summary: 'Accepts follow-up prompts to expand, revise, or update existing sections without losing structure.',
        inputs: 'Existing manuscript + targeted update prompt',
        output: 'Updated, cohesive research document ready for review',
      },
    ],
  },
];

export interface SkillEntry {
  name: string;
  context: string;
}

export interface SkillGroup {
  id: 'flutter-mobile' | 'web' | 'ai-security' | 'color-hardware' | 'business';
  index: string;
  title: string;
  domain: 'technical' | 'business';
  domainLabel: string;
  summary: string;
  skills: SkillEntry[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'flutter-mobile',
    index: '01.',
    title: 'Flutter & Mobile Systems',
    domain: 'technical',
    domainLabel: 'Technical Stack',
    summary:
      'Cross-platform mobile apps and mini-app experiences for inventory, accounting, and real-time workflows.',
    skills: [
      { name: 'Flutter & Dart', context: 'Jstock ERP, Company Monitor' },
      { name: 'Firebase & Cloud Firestore', context: 'Real-time sync, rent ledgers' },
      { name: 'Financial & Inventory Logic', context: 'Sage 50 / Peachtree parity' },
      { name: 'Telegram Mini Apps', context: '@yabede_bingo_bot' },
    ],
  },
  {
    id: 'web',
    index: '02.',
    title: 'Web Engineering',
    domain: 'technical',
    domainLabel: 'Technical Stack',
    summary:
      'Full-stack web applications, colour visualization tools, and fast-loading client platforms.',
    skills: [
      { name: 'Next.js & React', context: 'Qelemat' },
      { name: 'PHP & relational databases', context: 'College Management System' },
      { name: 'Responsive UI & Tailwind CSS', context: 'Benaber.com' },
      { name: 'Edge deployment', context: 'Cloudflare Pages' },
    ],
  },
  {
    id: 'ai-security',
    index: '03.',
    title: 'Local AI Automation & Cyber Security',
    domain: 'technical',
    domainLabel: 'Technical Stack',
    summary:
      'On-premise AI pipelines paired with foundational system security and vulnerability analysis.',
    skills: [
      { name: 'Local video automation', context: 'Auto-captions, audio mixing & editing' },
      { name: 'Multi-platform publishing', context: 'TikTok / Reels / Shorts' },
      { name: 'Research automation', context: 'Title & prompt-driven drafting' },
      { name: 'Cyber security', context: 'Vulnerability analysis & system hardening (DAN Energy, Mastercard Foundation training)' },
    ],
  },
  {
    id: 'color-hardware',
    index: '04.',
    title: 'Colour Technology & Hardware',
    domain: 'business',
    domainLabel: 'Colour & Hardware',
    summary:
      'Hands-on Multicolor tinting machine operation, colour matching, troubleshooting, and HSEQ quality execution.',
    skills: [
      { name: 'Multicolor tinting machine operation', context: 'Jotun Paints branch shop' },
      { name: 'Accurate colour matching', context: 'Consistent paint quality to Jotun standards' },
      { name: 'Hardware & software troubleshooting', context: 'Minimizing machine downtime' },
      { name: 'HSEQ standards & consistent product quality', context: 'Safe, reliable branch operations' },
    ],
  },
  {
    id: 'business',
    index: '05.',
    title: 'Sales & Customer Success',
    domain: 'business',
    domainLabel: 'Sales & Customer',
    summary:
      'Front-line retail and project sales discipline focused on customer service, upselling, and lasting relationships.',
    skills: [
      { name: 'Sales & product consultation', context: 'Guiding paint retail & project buyers' },
      { name: 'Sales support & upselling strategies', context: 'Increasing branch & project revenue' },
      { name: 'Customer service support', context: 'Consistent satisfaction & issue resolution' },
      { name: 'Relationship building', context: 'Contractors, consultants & developers' },
      { name: 'Teamwork, time management & multitasking', context: 'Fast-paced shop & project coordination' },
      { name: 'Problem-solving', context: 'Resolving technical & customer bottlenecks' },
    ],
  },
];

