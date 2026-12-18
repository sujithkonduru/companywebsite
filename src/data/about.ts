export const MISSION_VISION = {
  mission:
    'To deliver innovative, scalable, and future-ready technology solutions that address real-world business challenges.',
  missionPoints: [
    'To deliver innovative, scalable, and future-ready technology solutions that address real-world business challenges.',
    'To drive digital transformation through advanced IT services, research-driven development, and emerging technologies.',
    'To bridge the gap between academic learning and industry requirements through practical innovation and implementation.',
    'To empower businesses, institutions, and startups with intelligent, secure, and efficient digital solutions.',
    'To foster a culture of continuous innovation, research excellence, and technological advancement.',
    'To promote skill development and future-focused learning to prepare individuals and organizations for a technology-driven world.',
    'To create sustainable value through quality, integrity, customer-centricity, and long-term partnerships.',
  ],
  vision:
    'To become a leading innovation-driven technology ecosystem where IT services, R&D and EdTech converge to create meaningful impact. We aim to advance applied research, transform breakthrough ideas into scalable digital solutions and deliver intelligent systems that empower businesses and learners alike. By integrating technological excellence with innovation and education, we strive to shape a smarter, more connected future.',
};

export const CORE_VALUES = [
  {
    title: 'Innovation',
    description: 'Continuously exploring new technologies and smarter ways to solve real-world problems.',
  },
  {
    title: 'Integrity',
    description: 'Transparent communication, honest engineering, and dependable commitments.',
  },
  {
    title: 'Collaboration',
    description: 'Working closely across clients, institutions, students, and multidisciplinary teams.',
  },
  {
    title: 'Excellence',
    description: 'High standards in code quality, educational delivery, and hardware reliability.',
  },
  {
    title: 'Learning',
    description: 'Curiosity as a daily habit—evolving alongside emerging tools and research.',
  },
];

export const JOURNEY_TIMELINE = [
  {
    phase: 'December 2025 — Incorporation',
    title: 'Stackenzo Private Limited Established',
    description:
      'Incorporated in India (ROC Vijayawada) with its registered office in Nellore, Andhra Pradesh—uniting IT Services, EdTech, and applied R&D in one innovation-driven ecosystem.',
  },
  {
    phase: 'Phase 02 — Expansion (Editable)',
    title: 'Three Business Wings Structured',
    description:
      'Placeholder milestone: Formalized dedicated teams across IT Services, EdTech (workshops, internships, robotic labs), and R&D.',
  },
  {
    phase: 'Phase 03 — Products & Labs (Editable)',
    title: 'Flagship Platforms & Lab Deployments',
    description:
      'Placeholder milestone: Launched SkillEngine, IRCSCH Attendance, Car24, and turnkey school/college robotics lab programs.',
  },
  {
    phase: 'Phase 04 — Future Horizon (Editable)',
    title: 'Scaling Ecosystem Impact',
    description:
      'Placeholder milestone: Expanding enterprise partnerships, R&D prototypes, and institutional robotics & AI labs.',
  },
];

export const STACKENZO_STRUCTURE = {
  governance: {
    badge: 'Executive Governance',
    title: 'Unified Leadership & Cross-Wing Alignment',
    description:
      'Led by the Managing Director and Additional CEO, Stackenzo operates as a single integrated ecosystem where strategic partnerships, quality standards, and talent pipelines flow seamlessly across all three operational wings.',
    pillars: [
      'Cross-wing resource & talent sharing',
      'Unified quality, SLA & security governance',
      'Direct industry–academia partnership alignment',
    ],
  },
  ecosystemLoop: [
    {
      step: 'R&D Invents',
      detail: 'Identifies real-world bottlenecks and builds validated AI, computer vision, and embedded prototypes.',
    },
    {
      step: 'IT Services Scales',
      detail: 'Hardens prototypes into production web, mobile, and cloud SaaS platforms for clients and internal products.',
    },
    {
      step: 'EdTech Empowers',
      detail: 'Translates live industry tech into robotics labs, workshops, and SkillEngine tracks that train future builders.',
    },
  ],
};

export const STACKENZO_METHODOLOGY = [
  {
    step: '01',
    phase: 'Discover & Diagnose',
    summary:
      'We begin by mapping the real operational, educational, or technical problem—benchmarking user needs, hardware constraints, and business goals before writing a single line of code.',
    deliverables: ['Problem & Feasibility Brief', 'Architecture & Lab Blueprint', 'Clear Success Metrics'],
  },
  {
    step: '02',
    phase: 'Research & Prototype',
    summary:
      'Our R&D and engineering leads run rapid experimental sprints—validating AI models, embedded sensors, or interactive UI flows early to eliminate technical risk.',
    deliverables: ['Working PoC / Hardware Rig', 'Model & Latency Benchmarks', 'UX Wireframe Validation'],
  },
  {
    step: '03',
    phase: 'Engineer & Validate',
    summary:
      'Production teams build modular, tested software or turnkey lab kits with automated QA, clean TypeScript/cloud architectures, and strict reliability checks.',
    deliverables: ['Production Web / Mobile / SaaS', 'Automated Testing & CI/CD', 'Security & Performance Audit'],
  },
  {
    step: '04',
    phase: 'Deploy, Train & Scale',
    summary:
      'We don’t just hand over a product—we deploy it into live environments, train faculty, teams, or operators, and provide continuous iteration and support.',
    deliverables: ['Live Rollout & Lab Commissioning', 'Hands-On Team / Faculty Training', 'Ongoing SLA & Iteration'],
  },
];

export const ECOSYSTEM_BENEFITS = [
  {
    id: 'students',
    audience: 'Students & Institutions',
    tagline: 'From classroom theory to hands-on industry readiness.',
    accent: 'edtech' as const,
    summary:
      'Stackenzo equips schools, colleges, and learners with real engineering exposure—replacing rote memorization with hardware labs, live software builds, and measurable skill intelligence.',
    benefits: [
      'Turnkey school & college Robotics, IoT, and AI Lab setups with curriculum',
      'Hands-on workshops, bootcamps, and mentored real-world project internships',
      'SkillEngine assessments that benchmark coding, logic, and career readiness',
      'Direct exposure to production tools used across IT Services and R&D labs',
    ],
    ctaLabel: 'Explore EdTech & Labs',
    ctaPath: '/edtech',
  },
  {
    id: 'industries',
    audience: 'Industries & Enterprises',
    tagline: 'Applied R&D, automation, and reliable enterprise engineering.',
    accent: 'rnd' as const,
    summary:
      'Industrial and enterprise partners gain a dedicated innovation arm capable of solving domain-specific automation, computer vision, and large-scale software challenges.',
    benefits: [
      'Custom R&D prototyping in Computer Vision (EyeVision), Edge AI, and IoT',
      'Scalable multi-tenant SaaS, ERP/operations platforms, and API integrations',
      'Dedicated software support and production hardening for experimental R&D',
      'Access to a vetted talent pipeline trained on modern engineering workflows',
    ],
    ctaLabel: 'Explore R&D Lab',
    ctaPath: '/rnd',
  },
  {
    id: 'businesses',
    audience: 'Businesses & Startups',
    tagline: 'Fast, cost-effective digital transformation built to scale.',
    accent: 'it' as const,
    summary:
      'Whether launching a new digital product or modernizing legacy operations, businesses get an end-to-end technology partner focused on speed, clarity, and measurable ROI.',
    benefits: [
      'High-converting websites, mobile apps, and custom cloud software delivery',
      'Rapid MVP validation so startups can launch and iterate without bloat',
      'Transparent milestone tracking, clean architecture, and long-term maintenance',
      'Single-partner convenience across branding, software, and AI automation',
    ],
    ctaLabel: 'Explore IT Services',
    ctaPath: '/services',
  },
];
