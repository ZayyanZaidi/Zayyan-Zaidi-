export interface CertificationItem {
  id: string;
  title: string;
  shortTitle: string;
  issuer: string;
  provider: 'Oracle Cloud' | 'Google Cloud';
  date: string;
  badgeId: string;
  level: string;
  tags: string[];
  summary: string;
  accent: 'oracle' | 'google';
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  roleSubtitle: string;
  tagline: string;
  problem: string;
  approach: string;
  bulletHighlights: string[];
  architectureNote: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  category: 'Full-Stack' | 'AI & Systems' | 'Software Design';
  status: 'Production' | 'Shipped' | 'Academic Lead';
  visualTone: 'blue' | 'amber' | 'teal' | 'slate';
}

export interface SkillEntry {
  name: string;
  tag: string;
  scope: string;
  usedIn: string;
}

export interface SkillCategoryDef {
  id: string;
  title: string;
  skills: SkillEntry[];
}

export interface RoleLens {
  id: 'fullstack' | 'pm' | 'cloud-ai';
  label: string;
  headline: string;
  summary: string;
  proofPoints: { label: string; value: string }[];
  topProjectId: string;
  topProjectTitle: string;
}

export const PROFILE = {
  name: 'Syed Zayyan Hussain Zaidi',
  shortName: 'Zayyan Zaidi',
  initials: 'ZZ',
  location: 'Karachi, Pakistan',
  university: 'NED University of Engineering & Technology',
  universityShort: 'NED UET',
  degree: 'B.E. Software Engineering',
  degreePeriod: 'Sep 2023 – Present',
  email: 'zayyanzaidi57@gmail.com',
  phone: '+92-318-7974475',
  whatsappUrl: 'https://wa.me/923187974475',
  githubUsername: 'ZayyanZaidi',
  githubUrl: 'https://github.com/ZayyanZaidi',
  githubReposUrl: 'https://github.com/ZayyanZaidi?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/zayyan-zaidi-a73210287/',
  linkedinDisplay: 'linkedin.com/in/zayyan-zaidi-a73210287',
  avatarFallback: 'https://github.com/ZayyanZaidi.png',
  bio: 'Software Engineering undergraduate at NED University who bridges full-stack development, cloud foundations, and clear project execution.',
};

export const ROLE_LENSES: RoleLens[] = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    headline: 'End-to-end MERN & TypeScript apps',
    summary: 'Comfortable from database schema and REST APIs through responsive React interfaces deployed on Vercel and Railway.',
    proofPoints: [
      { label: 'Core Stack', value: 'React • Node • MongoDB • SQL' },
      { label: 'Live Deploys', value: 'DashPro, Lucky Box, StudyDezk' },
      { label: 'Experience', value: 'Growth Intern @ Farokht Tech' },
    ],
    topProjectId: 'farokht',
    topProjectTitle: 'Farokht — Content Commerce',
  },
  {
    id: 'pm',
    label: 'Project Lead',
    headline: 'Structured specs & calm coordination',
    summary: 'Translates ambiguous goals into ER diagrams, clear sprint tasks, QA validation cycles, and on-time team delivery.',
    proofPoints: [
      { label: 'Methodology', value: 'SQA • ER Modeling • Formal Specs' },
      { label: 'Leadership', value: 'Intern workflow coordination' },
      { label: 'Degree', value: 'B.E. Software Eng @ NED UET' },
    ],
    topProjectId: 'budgetwise',
    topProjectTitle: 'BudgetWise — Finance Manager',
  },
  {
    id: 'cloud-ai',
    label: 'Cloud & AI',
    headline: 'Certified foundations & AI workflows',
    summary: 'Backed by Oracle Cloud Infrastructure and Google Cloud credentials, plus hands-on testing of conversational AI bots.',
    proofPoints: [
      { label: 'Oracle Cloud', value: 'OCI Foundations Associate' },
      { label: 'Google Cloud', value: 'AI Agents (ADK) & Cloud Run' },
      { label: 'AI Builds', value: 'Farokht CCAI Bot & Dodo' },
    ],
    topProjectId: 'dodo-chatbot',
    topProjectTitle: 'Dodo — Hybrid AI Chatbot',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-oci-foundations',
    title: 'Oracle Cloud Infrastructure Foundations Associate',
    shortTitle: 'OCI Foundations Associate',
    issuer: 'Oracle University',
    provider: 'Oracle Cloud',
    date: '2026',
    badgeId: 'OCI-FA-2026',
    level: 'Associate Certification',
    tags: ['OCI Core Services', 'IAM & Security', 'Networking', 'Cloud Economics'],
    summary:
      'Validated foundational mastery of Oracle Cloud Infrastructure architecture, compute/storage/networking primitives, IAM governance, security best practices, and cloud pricing models.',
    accent: 'oracle',
    featured: true,
  },
  {
    id: 'cert-gcp-adk',
    title: 'Engineer AI Agents with Agent Development Kit (ADK)',
    shortTitle: 'AI Agents with ADK',
    issuer: 'Google Cloud (GoogleAISeekho)',
    provider: 'Google Cloud',
    date: 'Sep 2026',
    badgeId: 'GCP-ADK-2026',
    level: 'Skill Badge',
    tags: ['Autonomous Agents', 'Multi-Agent ADK', 'LLM Validation'],
    summary:
      'Hands-on training designing tool-calling, multi-agent workflows and evaluation loops using Google Cloud Agent Development Kit.',
    accent: 'google',
  },
  {
    id: 'cert-gcp-web',
    title: 'Build a Website on Google Cloud Skill Badge',
    shortTitle: 'Web Hosting on GCP',
    issuer: 'Google Cloud (GoogleAISeekho)',
    provider: 'Google Cloud',
    date: 'Sep 2026',
    badgeId: 'GCP-WEB-2026',
    level: 'Skill Badge',
    tags: ['Cloud Run', 'Compute Engine', 'CI/CD Pipelines'],
    summary:
      'Practical deployment of containerized web applications across Cloud Run, Compute Engine, and automated cloud delivery pipelines.',
    accent: 'google',
  },
];

export const TIMELINE = [
  {
    id: 'farokht-intern',
    period: 'Apr 2026 – Jun 2026',
    kind: 'Experience' as const,
    title: 'Growth Intern',
    org: 'Farokht Tech · Karachi (On-site)',
    summary: 'Supported the Conversational Commerce AI (CCAI) Bot Beta, maintained the main web platform, and coordinated intern workflows.',
    details: [
      'Ran testing and reference-data validation workflows for the Farokht CCAI Bot Beta built for the Google AI Hackathon.',
      'Contributed structural maintenance, feature updates, and optimization on the production web platform.',
      'Provided internal coordination, sprint follow-ups, and operational support for fellow interns.',
    ],
    tags: ['Conversational AI', 'Google AI Hackathon', 'MERN', 'QA'],
  },
  {
    id: 'ned-uet',
    period: 'Sep 2023 – Present',
    kind: 'Education' as const,
    title: 'B.E. Software Engineering',
    org: 'NED University of Engineering & Technology',
    summary: 'Focusing on software architecture, quality assurance, algorithms, and formal engineering specifications.',
    details: [
      'Core coursework: Software Engineering Theory, Data Structures & Algorithms, Software Quality Assurance, Probability & Statistics, Formal Specifications.',
      'Led academic system-design projects from ER modeling through documented prototypes.',
    ],
    tags: ['DSA', 'SQA', 'Formal Specs', 'System Design'],
  },
  {
    id: 'usman-college',
    period: '2021 – 2023',
    kind: 'Education' as const,
    title: 'HSSC (Pre-Engineering)',
    org: 'Usman College · Karachi',
    summary: 'Strong analytical grounding in mathematics, physics, and structured problem solving.',
    details: ['Built core quantitative reasoning skills leading directly into Software Engineering.'],
    tags: ['Mathematics', 'Physics'],
  },
  {
    id: 'beaconhouse',
    period: '2019 – 2021',
    kind: 'Education' as const,
    title: 'GCE O-Levels',
    org: 'Beaconhouse School System · Karachi',
    summary: 'International science stream curriculum emphasizing clear writing and scientific inquiry.',
    details: ['Developed technical communication habits and foundational computing curiosity.'],
    tags: ['Science Stream'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'farokht',
    title: 'Farokht — Content Commerce',
    roleSubtitle: 'Full-Stack Engineer · MERN',
    tagline: 'Editorial product discovery and e-commerce platform for regional brands.',
    problem: 'Regional brands lacked a unified storefront combining rich editorial storytelling with manageable inventory.',
    approach: 'Engineered a MERN stack platform with JWT auth, an admin dashboard, REST APIs, and automated Vercel/Railway CI.',
    bulletHighlights: [
      'JWT-protected admin dashboard for managing product catalogs, blogs, and media.',
      'Automated CI deployments across Vercel (frontend) and Railway (backend).',
    ],
    architectureNote: 'React SPA → Express/Node REST API → MongoDB → Vercel / Railway CI',
    techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'Vercel', 'Railway'],
    githubUrl: 'https://github.com/ZayyanZaidi/farokht-bot',
    liveUrl: 'https://wa.me/923187974475?text=Hi%20Zayyan%2C%20I%20would%20love%20to%20learn%20more%20about%20Farokht.',
    liveLabel: 'Request Demo',
    category: 'Full-Stack',
    status: 'Production',
    visualTone: 'blue',
  },
  {
    id: 'dashpro',
    title: 'DashPro — Software Edition',
    roleSubtitle: 'Creator · TypeScript & React',
    tagline: 'Calm, focused productivity dashboard built for software engineering students.',
    problem: 'University coursework, labs, and side projects were scattered across tabs and sticky notes.',
    approach: 'Built a fast, mobile-ready TypeScript web app to unify milestones, coursework, and daily focus.',
    bulletHighlights: [
      'Clean responsive layout tailored for quick daily planning on phone or laptop.',
      'Deployed live on Vercel with zero-config instant load performance.',
    ],
    architectureNote: 'TypeScript + React → Client State Engine → Vercel Edge CDN',
    techStack: ['TypeScript', 'React', 'Vite', 'Vercel'],
    githubUrl: 'https://github.com/ZayyanZaidi/DashPro-Software-Edition',
    liveUrl: 'https://dashpro-software-edition-green.vercel.app',
    liveLabel: 'Visit Live Site',
    category: 'Full-Stack',
    status: 'Production',
    visualTone: 'teal',
  },
  {
    id: 'insurance-system',
    title: 'Insurance Data Manager',
    roleSubtitle: 'Independent Developer · Python & SQL',
    tagline: 'Role-gated desktop CRUD system for corporate insurance policies and analytics.',
    problem: 'Manual spreadsheets risked inconsistent policy records and lacked access controls.',
    approach: 'Designed normalized MS Access SQL schemas paired with a multi-window Tkinter/Treeview desktop interface.',
    bulletHighlights: [
      'Secure user registration/login with role-based separation and validation checks.',
      'Direct SQL CRUD operations powering dynamic client-side analytics grids.',
    ],
    architectureNote: 'Tkinter / Treeview GUI → Auth & Validation → SQL → MS Access DB',
    techStack: ['Python', 'Tkinter', 'SQL', 'MS Access', 'RBAC'],
    githubUrl: 'https://github.com/ZayyanZaidi/Insurance-Manangement-System',
    category: 'AI & Systems',
    status: 'Shipped',
    visualTone: 'slate',
  },
  {
    id: 'dodo-chatbot',
    title: 'Dodo — Hybrid AI Chatbot',
    roleSubtitle: 'Developer · Python & Gemini API',
    tagline: 'State-driven Pygame chat app blending instant regex logic with Gemini fallback.',
    problem: 'Pure LLM chat apps feel slow for simple prompts; pure rule bots break on open-ended questions.',
    approach: 'Combined a local emotional state machine (Talking, Listening, Annoying) with remote Gemini API fallback.',
    bulletHighlights: [
      'Zero-latency local replies with expressive state transitions and scrollable UI.',
      'Seamless remote fallback to Gemini API for open-ended conversation.',
    ],
    architectureNote: 'Pygame UI → Regex State Machine → Gemini API Fallback',
    techStack: ['Python', 'Pygame', 'Gemini API', 'Regex NLP'],
    githubUrl: 'https://github.com/ZayyanZaidi/Dodo-the-chatbot',
    category: 'AI & Systems',
    status: 'Shipped',
    visualTone: 'amber',
  },
  {
    id: 'budgetwise',
    title: 'BudgetWise — Finance Manager',
    roleSubtitle: 'Software Design & Project Lead',
    tagline: 'Personal finance system for income/expense tracking, alerts, and savings goals.',
    problem: 'Student finance trackers often skip architectural rigor, causing fragile syncing and unclear reporting.',
    approach: 'Led full system design with ER diagrams, formal documentation, and modular alert/goal engines.',
    bulletHighlights: [
      'Produced complete ER modeling and engineering specifications before implementation.',
      'Separated transaction ingestion from analytics and threshold-notification modules.',
    ],
    architectureNote: 'Client Ledger → Goal & Alert Engine → ER-modeled Cloud Store',
    techStack: ['System Design', 'ER Modeling', 'React', 'Node.js', 'Cloud DB'],
    githubUrl: 'https://github.com/ZayyanZaidi',
    liveUrl: 'https://wa.me/923187974475?text=Hi%20Zayyan%2C%20I%20would%20like%20to%20discuss%20BudgetWise.',
    liveLabel: 'Discuss Case',
    category: 'Software Design',
    status: 'Academic Lead',
    visualTone: 'teal',
  },
  {
    id: 'lucky-box',
    title: 'Lucky Box — E-Commerce',
    roleSubtitle: 'Full-Stack Developer',
    tagline: 'Mystery box storefront featuring auth, product management, cart, and orders.',
    problem: 'Needed a crisp retail flow demonstrating end-to-end state from browsing through order placement.',
    approach: 'Built authenticated user sessions, responsive catalog management, cart state, and order handling.',
    bulletHighlights: [
      'Complete shopping lifecycle with persistent cart and clean checkout UX.',
      'Live deployment showcasing responsive desktop and mobile product cards.',
    ],
    architectureNote: 'React Storefront → Auth & Cart Service → Order Pipeline',
    techStack: ['JavaScript', 'React', 'Node.js', 'Vercel'],
    githubUrl: 'https://github.com/ZayyanZaidi/lucky-box',
    liveUrl: 'https://lucky-box-jet.vercel.app',
    liveLabel: 'Visit Live Site',
    category: 'Full-Stack',
    status: 'Production',
    visualTone: 'blue',
  },
];

export const SKILL_CATEGORIES: SkillCategoryDef[] = [
  {
    id: 'languages',
    title: 'Languages',
    skills: [
      { name: 'Python', tag: 'Desktop & AI', scope: 'Built desktop CRUD systems, SQL integrations, voice utilities, and hybrid AI chatbots.', usedIn: 'Insurance Manager, Dodo, VoiceAssistant' },
      { name: 'TypeScript', tag: 'Full-Stack', scope: 'Type-safe React applications, clean state models, and student productivity tools.', usedIn: 'DashPro, StudyDezk, Portfolio' },
      { name: 'JavaScript', tag: 'Web', scope: 'Full-stack MERN development, REST integrations, and responsive UI logic.', usedIn: 'Farokht, Lucky Box, Quantum-Link' },
      { name: 'SQL', tag: 'Database', scope: 'Normalized relational schemas, complex queries, and data integrity constraints.', usedIn: 'Insurance Data Manager' },
      { name: 'C++', tag: 'Algorithms', scope: 'Data structures, deque simulations, and OOP systems coursework.', usedIn: 'Trash Sorting System, NED Labs' },
      { name: 'Java', tag: 'OOP', scope: 'Object-oriented architecture and formal software specification coursework.', usedIn: 'Academic Coursework' },
    ],
  },
  {
    id: 'web',
    title: 'Web & Stack',
    skills: [
      { name: 'React & Vite', tag: 'Frontend', scope: 'Responsive SPAs, component design systems, smooth motion transitions, and fast builds.', usedIn: 'Farokht, DashPro, Portfolio' },
      { name: 'Node.js & Express', tag: 'Backend', scope: 'RESTful routing, JWT authentication middleware, and modular API architecture.', usedIn: 'Farokht, Lucky Box' },
      { name: 'MongoDB', tag: 'NoSQL', scope: 'Document schema design for catalogs, content, and user records in MERN apps.', usedIn: 'Farokht Platform' },
      { name: 'Tailwind CSS', tag: 'UI', scope: 'Fluid, accessible design systems supporting clean light and dark modes.', usedIn: 'Portfolio, DashPro' },
      { name: 'Tkinter / CustomTkinter', tag: 'Desktop', scope: 'Multi-window CRUD forms, Treeview grids, and role-gated desktop tools.', usedIn: 'Insurance Manager, VoiceAssistant' },
    ],
  },
  {
    id: 'cloud-ai',
    title: 'Cloud & AI',
    skills: [
      { name: 'Oracle Cloud (OCI)', tag: 'Certified', scope: 'OCI Foundations Associate — compute, networking, storage, IAM, security, and cloud economics.', usedIn: 'Oracle University Certification' },
      { name: 'Google ADK', tag: 'Certified', scope: 'Designing tool-calling autonomous agents and multi-agent validation loops.', usedIn: 'Google Cloud Skill Badge' },
      { name: 'Cloud Run & Compute', tag: 'Certified', scope: 'Deploying containerized web applications and CI/CD pipelines on GCP.', usedIn: 'Google Cloud Skill Badge' },
      { name: 'Gemini API & NLP', tag: 'AI Systems', scope: 'Hybrid regex + LLM fallback architectures, prompt grounding, and bot QA.', usedIn: 'Dodo Chatbot, Farokht CCAI Bot' },
      { name: 'REST & Microservices', tag: 'Architecture', scope: 'Decoupled service endpoints with structured payload contracts and testing.', usedIn: 'Farokht, BudgetWise' },
    ],
  },
  {
    id: 'pm-qa',
    title: 'PM & QA',
    skills: [
      { name: 'Project Management', tag: 'Leadership', scope: 'Sprint coordination, task tracking, cross-team alignment, and milestone delivery.', usedIn: 'Farokht Internship, BudgetWise' },
      { name: 'Software Quality (SQA)', tag: 'Quality', scope: 'Test-driven validation cycles, edge-case coverage, and formal QA methodology.', usedIn: 'NED Coursework, CCAI Bot' },
      { name: 'ER Modeling & Docs', tag: 'Design', scope: 'Entity-Relationship diagrams, formal specifications, and clear technical docs.', usedIn: 'BudgetWise, Insurance Manager' },
      { name: 'Git & GitHub', tag: 'VCS', scope: 'Branching workflows, PR reviews, and automated Vercel/Railway deployments.', usedIn: '17+ Public Repositories' },
      { name: 'Postman', tag: 'API QA', scope: 'Automated endpoint verification, auth flow debugging, and payload assertions.', usedIn: 'MERN API Workflows' },
    ],
  },
];

export function generateResumeText(): string {
  const certsText = CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer} | ${c.date}`).join('\n');
  const projectsText = FEATURED_PROJECTS.slice(0, 4)
    .map((p, i) => `${i + 1}. ${p.title} | ${p.roleSubtitle}\n${p.bulletHighlights.map((b) => `   - ${b}`).join('\n')}`)
    .join('\n\n');

  return `${PROFILE.name.toUpperCase()}
${PROFILE.location} • ${PROFILE.phone} • ${PROFILE.email}
GitHub: ${PROFILE.githubUrl}
LinkedIn: ${PROFILE.linkedinUrl}

SUMMARY
${PROFILE.bio} Seeking Software Project Management or Full-Stack Development opportunities.

EXPERIENCE
Growth Intern | Farokht Tech, Karachi, Pakistan (On-site) | Apr 2026 – Jun 2026
- Supported development, testing, and reference-data validation for the Farokht CCAI Bot Beta (Google AI Hackathon).
- Contributed to structural maintenance, feature updates, and optimization of the main Farokht web platform.
- Coordinated internal workflows for fellow interns and supported strategic user-acquisition campaigns.

SELECTED PROJECTS
${projectsText}

EDUCATION
- ${PROFILE.university} — ${PROFILE.degree} | ${PROFILE.degreePeriod}
- Usman College, Karachi — HSSC (Pre-Engineering) | 2021 – 2023
- Beaconhouse School System, Karachi — GCE O-Levels | 2019 – 2021

CERTIFICATIONS
${certsText}

TECHNICAL SKILLS
- Languages: Python, TypeScript, JavaScript, SQL, C++, Java
- Web & Frameworks: React, Vite, Node.js, Express, MongoDB, Tailwind CSS, Tkinter
- Cloud & AI: Oracle Cloud Infrastructure (OCI), Google ADK, Cloud Run, Compute Engine, Gemini API, REST APIs
- PM & QA: Software Project Management, SQA, ER Modeling, Technical Documentation, Git/GitHub, Postman
`;
}
