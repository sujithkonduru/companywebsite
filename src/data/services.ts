import type { ITServiceItem } from '../types';

export const IT_SERVICES_LIST: ITServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Website Design & Development',
    description: 'High-performance, responsive corporate websites and modern React/Next.js web experiences.',
    iconName: 'Globe',
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Cross-platform Android and iOS mobile apps with smooth UX, offline sync, and reliable APIs.',
    iconName: 'Smartphone',
  },
  {
    id: 'saas-apps',
    title: 'SaaS Applications',
    description: 'Multi-tenant cloud SaaS platforms with role-based access, billing-ready architecture, and dashboards.',
    iconName: 'Cloud',
  },
  {
    id: 'rnd-software-support',
    title: 'R&D Software Support',
    description: 'Dedicated software engineering, API backends, and deployment support for Stackenzo R&D applications.',
    iconName: 'Wrench',
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    description: 'Bespoke enterprise tools, HMS/HRM modules, and workflow automation tailored to your operations.',
    iconName: 'Code2',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Clean design systems, interactive prototypes, and accessible interfaces crafted for user clarity.',
    iconName: 'Palette',
  },
  {
    id: 'ai-ml',
    title: 'AI/ML Integration',
    description: 'Productionizing LLM pipelines, predictive analytics, and computer vision models into live apps.',
    iconName: 'Brain',
  },
  {
    id: 'iot-solutions',
    title: 'IoT & Server Management',
    description: 'Connected embedded telemetry dashboards, CI/CD pipelines, and reliable cloud server operations.',
    iconName: 'Cpu',
  },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Discover', description: 'Understand goals, users, and technical constraints.' },
  { step: '02', title: 'Design', description: 'Craft wireframes, UI systems, and clean architecture.' },
  { step: '03', title: 'Develop', description: 'Build modular, tested frontend, backend, and AI/IoT layers.' },
  { step: '04', title: 'Deploy', description: 'Launch smoothly with CI/CD, security checks, and monitoring.' },
  { step: '05', title: 'Support', description: 'Iterate, optimize, and scale alongside your business.' },
];

export const TECH_STACK = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Python',
  'React Native',
  'PostgreSQL',
  'MongoDB',
  'Tailwind CSS',
  'Docker',
  'AWS / Cloud',
  'PyTorch / TensorFlow',
];
