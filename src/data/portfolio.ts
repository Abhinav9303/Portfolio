export interface ProjectItem {
  id: string;
  number: string;
  category: 'AI & Systems' | 'Real-Time' | 'Enterprise';
  label: string;
  titleLight: string;
  titleBold: string;
  description: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
  github?: string;
  live?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  period: string;
  company: string;
  location: string;
  summary: string;
  bullets: { title: string; detail: string }[];
  tags: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface ApproachPillar {
  id: string;
  title: string;
  shortDesc: string;
  detail: string;
}

export const profile = {
  firstName: 'Abhinav',
  lastName: 'Sardana',
  fullName: 'Abhinav Sardana',
  roleLeft: ['Full Stack', 'Developer'],
  roleRight: ['Distributed', 'Systems'],
  taglinePrefix: 'Engineering',
  taglineHighlight: 'low-latency APIs',
  taglineSuffix: '& distributed systems built for production scale.',
  location: 'Bangalore, India',
  company: 'Freight Tiger',
  experienceYears: '2+ Years',
  githubUsername: 'Abhinav9303',
  contacts: {
    phone: '+91-9728543881',
    email: 'abhinavsrdn@gmail.com',
    linkedin: 'https://www.linkedin.com/in/abhinav-sardana-041a15221/',
    github: 'https://github.com/Abhinav9303/',
  },
  summaryMetrics: [
    { value: '70%', label: 'API Latency Cut (1.2s → 350ms)' },
    { value: '99.5%', label: 'Production Uptime SLA' },
    { value: '100+', label: 'Concurrent WebSockets' },
    { value: '150+', label: 'Daily Hub Operations' },
  ],
  marqueeItems: [
    'Distributed Systems',
    'API Optimization · 70% Faster',
    'Node.js & FastAPI',
    'React & TypeScript',
    'PostgreSQL & Redis',
    'OpenAI & Claude Agents',
    'Docker · AWS · Argo',
    'WebSockets & WebRTC',
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'freight-tiger-sde1',
    role: 'Software Engineer I',
    period: 'Sept 2024 – Present',
    company: 'Freight Tiger',
    location: 'Bangalore (Remote/Hybrid)',
    summary:
      'Leading performance-critical backend optimizations, third-party government API orchestration, and real-time logistics infrastructure.',
    bullets: [
      {
        title: 'API Performance Optimization',
        detail:
          'Reduced critical dashboard API from 1.2s to 350ms (70% improvement) by eliminating N+1 queries via SQL JOIN restructuring, adding PostgreSQL composite indexes (hub_id, status, created_at), and implementing Redis caching with TTL-based invalidation.',
      },
      {
        title: 'eWaybill Expiry Extension System',
        detail:
          'Architected Master India API integration for automated document renewal with fixed-interval retries (3 attempts, 2s timeout), customer failure alerts, Redis Hash metadata storage, Redis Set journey grouping, and scheduled pre-expiry renewals.',
      },
      {
        title: 'Yard Management System',
        detail:
          'Built and deployed real-time vehicle tracking across 3+ logistics hubs handling 150+ daily operations with JWT branch-level scoping, role-based UI controls, Socket.io + Redis pub/sub for 100+ concurrent connections, and 99.5% uptime SLA.',
      },
    ],
    tags: ['Node.js', 'PostgreSQL', 'Redis', 'Socket.io', 'React', 'System Reliability'],
  },
  {
    id: 'freight-tiger-intern',
    role: 'Software Engineer Intern',
    period: 'Feb 2024 – Aug 2024',
    company: 'Freight Tiger',
    location: 'Bangalore (Remote/Hybrid)',
    summary:
      'Built reusable UI foundations, real-time map telemetry, and refactored legacy REST APIs for measurable latency gains.',
    bullets: [
      {
        title: 'Reusable React Component Library',
        detail:
          'Developed a TypeScript & Storybook component library with strict prop validation and unit tests, reducing manual data entry errors by 15% across 100+ daily shipment workflows.',
      },
      {
        title: 'Real-Time Vehicle Telemetry',
        detail:
          'Integrated Deck.gl JS with a custom WebSocket layer for sub-second vehicle position updates across 100+ daily trips using event batching, throttling, and connection pool tuning.',
      },
      {
        title: 'Legacy API Refactoring',
        detail:
          'Restructured database queries, indexed (trip_id, status, timestamp), and added Redis query result caching, improving average API response time by 45%.',
      },
    ],
    tags: ['React', 'TypeScript', 'Storybook', 'Deck.gl', 'WebSockets', 'Redis'],
  },
];

export const education: EducationItem = {
  institution: 'Chitkara University',
  degree: 'Bachelor of Engineering in Computer Science',
  location: 'Rajpura, Punjab',
  period: '2020 – 2024',
};

export const approachPillars: ApproachPillar[] = [
  {
    id: 'latency-scale',
    title: 'Latency & query optimization',
    shortDesc: 'Measured in milliseconds, backed by indexes.',
    detail:
      'Eliminating N+1 bottlenecks with SQL JOIN restructuring, composite PostgreSQL indexing, and Redis TTL caching to turn 1.2s endpoints into 350ms responses.',
  },
  {
    id: 'distributed-reliability',
    title: 'Resilient distributed workflows',
    shortDesc: 'Built for retries, idempotency, and SLAs.',
    detail:
      'Designing third-party integrations and multi-step pipelines with bounded timeouts, exponential/fixed retries, checkpointing, and automated alerting.',
  },
  {
    id: 'realtime-infra',
    title: 'Real-time operational systems',
    shortDesc: 'Sub-second updates for 100+ concurrent clients.',
    detail:
      'Pairing WebSockets, Redis pub/sub, and batched event streams so logistics operators see live yard and vehicle state without lag.',
  },
  {
    id: 'safe-ai',
    title: 'Guardrailed LLM automation',
    shortDesc: 'Plans by LLMs, execution by deterministic services.',
    detail:
      'Separating LLM plan generation from credentialed Python execution inside explicit state machines for safe, auditable provisioning.',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'llm-provisioning-agent',
    number: '01',
    category: 'AI & Systems',
    label: 'Agentic infrastructure',
    titleLight: 'LLM Provisioning',
    titleBold: 'Agent',
    description:
      'Full-stack system converting natural language requirements into structured JSON provisioning plans and deterministic API execution with strict credential isolation.',
    highlights: [
      '5-phase state machine (ingest, normalize, review, execute, results) with persistent chat state in PostgreSQL JSONB',
      'YAML-driven API registry with $ref resolution, topological dependency sorting, 3x exponential backoff retries, and idempotent file-backed checkpointing',
      'Deployed via Docker ARM Alpine → AWS ECR (ap-south-1) → Argo with GitLab CI (Kaniko), SonarQube, Trivy, and dev/qa/prod approval gates',
    ],
    technologies: ['FastAPI', 'React', 'PostgreSQL', 'OpenAI/Claude', 'AWS', 'Docker', 'Argo'],
    featured: true,
    github: 'https://github.com/Abhinav9303/',
  },
  {
    id: 'yard-management-system',
    number: '02',
    category: 'Enterprise',
    label: 'Real-time yard ops',
    titleLight: 'Yard Management',
    titleBold: 'System',
    description:
      'Production-grade real-time vehicle tracking system operating across 3+ logistics hubs with a 99.5% uptime SLA and 150+ daily vehicle movements.',
    highlights: [
      'Normalized PostgreSQL schema with composite indexing on (hub_id, status, created_at, timestamp)',
      'Redis pub/sub broadcasting sub-second state updates across 100+ concurrent WebSocket connections',
      'Server-side JWT branch scoping, role-based UI controls, and automated bay assignment by vehicle type, priority, and dock availability',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Socket.io'],
    featured: true,
  },
  {
    id: 'am-i-audible',
    number: '03',
    category: 'Real-Time',
    label: 'Peer-to-peer media',
    titleLight: 'Am I',
    titleBold: 'Audible?',
    description:
      'A real-time video conferencing web application inspired by Zoom, built on WebRTC for low-latency peer-to-peer audio and video communication.',
    highlights: [
      'Direct WebRTC peer connections orchestrated via Socket.io room signaling',
      'Multi-participant media stream controls and connection state recovery',
      'Clean React interface focused on responsive real-time call workflows',
    ],
    technologies: ['React', 'WebRTC', 'Node.js', 'Socket.io'],
    featured: false,
    github: 'https://github.com/Abhinav9303/',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C++', 'SQL'],
  },
  {
    id: 'backend',
    label: 'Backend & Real-Time',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'RESTful APIs',
      'Microservices Architecture',
      'Socket.io',
      'WebRTC',
    ],
  },
  {
    id: 'llm',
    label: 'LLM Integration',
    items: ['OpenAI (gpt-4o)', 'Anthropic Claude', 'Prompt Engineering', 'Safety Patterns'],
  },
  {
    id: 'databases',
    label: 'Databases & Caching',
    items: [
      'PostgreSQL (JSONB, Indexing)',
      'MySQL',
      'Redis (Hash, Set, Pub/Sub)',
      'MongoDB',
      'Supabase',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['React.js', 'Vite', 'Redux Toolkit', 'Ant Design', 'Tailwind CSS', 'Storybook', 'Deck.gl'],
  },
  {
    id: 'cloud',
    label: 'Cloud, Containers & CI/CD',
    items: ['Docker', 'AWS (ECR)', 'Argo', 'GitLab CI', 'Git', 'SonarQube', 'Trivy'],
  },
];
