import type { RnDCaseItem, RnDProduct } from '../types';

export const RND_PROBLEMS_SOLVED: RnDCaseItem[] = [
  {
    id: 'case-skill-eval',
    title: 'Objective Technical Competency Assessment',
    domain: 'AI & EdTech Intelligence',
    problem:
      'Conventional multiple-choice tests fail to measure real coding fluency, problem decomposition, or personalized skill gaps.',
    approach:
      'Researched adaptive question calibration paired with automated code evaluation and rubric-based LLM feedback.',
    impact:
      'Powering intelligent evaluation workflows and personalized learning roadmaps inside SkillEngine.',
  },
  {
    id: 'case-vision-qc',
    title: 'Edge Computer Vision Inspection (Editable)',
    domain: 'Computer Vision & Embedded',
    problem:
      'Placeholder problem: High-compute vision models are too slow and expensive for compact, low-power lab and industrial hardware.',
    approach:
      'Model quantization, lightweight feature extraction, and optimized edge inference pipelines.',
    impact:
      'Placeholder impact: Demonstrated real-time prototype inference on compact edge hardware.',
    isPlaceholder: true,
  },
  {
    id: 'case-iot-auto',
    title: 'Automated Campus & Facility Telemetry (Editable)',
    domain: 'IoT & Automation',
    problem:
      'Placeholder problem: Manual monitoring of lab equipment and environmental sensors led to delayed maintenance.',
    approach:
      'Designed low-power sensor nodes streaming telemetry to a unified anomaly-detection dashboard.',
    impact:
      'Placeholder impact: Enabled proactive monitoring and automated threshold alerts.',
    isPlaceholder: true,
  },
];

export const RND_PRODUCTS: RnDProduct[] = [
  {
    id: 'prod-skillengine',
    name: 'SkillEngine AI',
    tagline: 'Intelligent Assessment & Skill Gap Intelligence Platform',
    description:
      'An AI-powered evaluation and career-readiness platform built from Stackenzo R&D to assess technical skills, generate personalized roadmaps, and deliver institutional analytics.',
    features: [
      'AI-generated & role-based assessments',
      'Automated coding evaluation & instant reports',
      'Skill-gap diagnostics & weekly practice',
      'ATS-friendly resume builder & campus analytics',
    ],
    specs: [
      { label: 'Architecture', value: 'React + TypeScript + Python AI' },
      { label: 'Deployment', value: 'Cloud SaaS / Institutional' },
      { label: 'Evaluations', value: 'Coding, MCQ, Role-Based' },
      { label: 'Status', value: 'Active Product' },
    ],
    image: '/images/projects/skillengine.webp',
    demoVideo: '/videos/rnd/rnd-laboratory.mp4',
    screenshots: ['/images/projects/skillengine.webp', '/images/edtech/digital-learning.webp'],
  },
  {
    id: 'prod-vision-kit',
    name: 'Stackenzo VisionBot Kit (Editable)',
    tagline: 'Modular Edge AI & Robotics Prototyping Platform',
    description:
      'Editable R&D product slot for a compact robotics and computer-vision development kit designed for labs and applied automation experiments.',
    features: [
      'Compact camera + edge compute module',
      'Pre-configured OpenCV & Python SDK',
      'Motor & sensor expansion headers',
      'Browser-based live telemetry viewer',
    ],
    specs: [
      { label: 'Compute', value: 'Edge AI / Embedded Linux' },
      { label: 'Interfaces', value: 'Wi-Fi, UART, I2C, PWM' },
      { label: 'Software', value: 'Python, OpenCV, WebSocket' },
      { label: 'Status', value: 'Lab Prototype (Editable)' },
    ],
    image: '/images/rnd/ai-research.webp',
    demoVideo: '/videos/rnd/rnd-laboratory.mp4',
    screenshots: ['/images/rnd/ai-research.webp', '/images/edtech/coding-workshop.webp'],
    isPlaceholder: true,
  },
];

export const RND_RESEARCH_AREAS = [
  { name: 'Artificial Intelligence', detail: 'LLM workflows, adaptive evaluation & reasoning.' },
  { name: 'IoT & Telemetry', detail: 'Connected sensor networks & cloud dashboards.' },
  { name: 'Robotics', detail: 'Autonomous navigation, kinematics & actuator control.' },
  { name: 'Embedded Systems', detail: 'Firmware, RTOS, and low-power edge hardware.' },
  { name: 'Automation', detail: 'Intelligent digital & physical workflow automation.' },
];

export const RND_PUBLICATIONS = [
  {
    title: 'Applied Research Note 01 (Editable Placeholder)',
    venue: 'Internal R&D Whitepaper',
    summary: 'Replace with confirmed patent filings, journal papers, or technical publications as they are released.',
  },
  {
    title: 'Applied Research Note 02 (Editable Placeholder)',
    venue: 'Hardware & EdTech Prototype Brief',
    summary: 'Replace with confirmed conference presentations or intellectual property disclosures.',
  },
];
