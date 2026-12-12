import type { InternshipDomain, WorkshopItem } from '../types';

export const KIDS_ROBOTICS_PROGRAMS = [
  {
    level: 'Beginner (Ages 8–10)',
    title: 'Young Makers & STEM Foundations',
    topics: ['Basic electronics & circuits', 'Snap-fit robot assembly', 'Block-based logic & sensors', 'Fun STEM challenges'],
    outcome: 'Builds curiosity, mechanical intuition, and foundational problem-solving confidence.',
  },
  {
    level: 'Intermediate (Ages 11–13)',
    title: 'Arduino & Sensor Engineering',
    topics: ['Arduino programming', 'Ultrasonic, IR & motor drivers', 'Line-following & obstacle bots', 'Structured coding'],
    outcome: 'Learners design, wire, and program autonomous mini-robots from scratch.',
  },
  {
    level: 'Advanced (Ages 14–17)',
    title: 'Autonomous Robotics & IoT',
    topics: ['Embedded C++ / Python', 'Bluetooth & Wi-Fi telemetry', 'Smart automation projects', 'Competition readiness'],
    outcome: 'Prepares students for national STEM hackathons and real-world engineering tracks.',
  },
];

export const COLLEGE_WORKSHOPS: WorkshopItem[] = [
  {
    id: 'ws-iot',
    title: 'Internet of Things (IoT) & Cloud Telemetry',
    domain: 'IoT',
    duration: '2 Days / 16 Hours',
    mode: 'Offline / On-Campus',
    outcomes: ['Build live ESP32/NodeMCU sensor nodes', 'Stream data to cloud dashboards', 'Real-time alert triggers'],
  },
  {
    id: 'ws-ai',
    title: 'Applied Artificial Intelligence & GenAI',
    domain: 'AI',
    duration: '2 Days / 16 Hours',
    mode: 'Offline / Hybrid',
    outcomes: ['Hands-on Python ML pipelines', 'Prompt & RAG workflow basics', 'Deploy a mini AI assistant'],
  },
  {
    id: 'ws-robotics',
    title: 'Autonomous Robotics & Sensor Fusion',
    domain: 'Robotics',
    duration: '3 Days / 24 Hours',
    mode: 'On-Campus Lab',
    outcomes: ['Chassis & actuator integration', 'PID / obstacle avoidance logic', 'Live robot showcase'],
  },
  {
    id: 'ws-web',
    title: 'Modern Full-Stack Web Development',
    domain: 'Web Development',
    duration: '2–3 Days',
    mode: 'Offline / Online',
    outcomes: ['React + TypeScript fundamentals', 'REST API integration', 'Deploy a live portfolio app'],
  },
  {
    id: 'ws-embedded',
    title: 'Embedded Systems & Firmware Design',
    domain: 'Embedded Systems',
    duration: '2 Days / 16 Hours',
    mode: 'On-Campus Lab',
    outcomes: ['Microcontroller interfacing', 'PWM, ADC & UART protocols', 'Hardware debugging practices'],
  },
];

export const UPCOMING_WORKSHOPS = [
  { date: 'Weekly Track', title: 'Sunday AI + Robotics Community Track', venue: 'Nellore / Hybrid' },
  { date: 'Bootcamp Series', title: 'Arduino, Python & IoT Hardware Bootcamp', venue: 'Partner Campus / Lab' },
  { date: 'Campus Program', title: 'AI & SkillEngine Career Readiness Day', venue: 'Partner Campus' },
];

export const INTERNSHIP_DOMAINS: InternshipDomain[] = [
  {
    id: 'int-web',
    title: 'Full-Stack Web Development',
    duration: '4 – 12 Weeks',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Git'],
    certificate: 'Verified Completion & Project Certificate',
  },
  {
    id: 'int-ai',
    title: 'AI & Machine Learning',
    duration: '6 – 12 Weeks',
    skills: ['Python', 'Data Pipelines', 'Model Training', 'LLM APIs'],
    certificate: 'Verified Completion & Project Certificate',
  },
  {
    id: 'int-iot',
    title: 'Robotics & Embedded IoT',
    duration: '4 – 8 Weeks',
    skills: ['Arduino / ESP32', 'Sensors', 'C++', 'Hardware Prototyping'],
    certificate: 'Verified Completion & Lab Certificate',
  },
  {
    id: 'int-uiux',
    title: 'UI/UX & Product Design',
    duration: '4 – 8 Weeks',
    skills: ['Figma', 'Design Systems', 'Wireframing', 'User Research'],
    certificate: 'Verified Completion & Portfolio Certificate',
  },
];

export const ROBOTIC_LAB_STEPS = [
  { step: '01', title: 'Consultation', detail: 'Assess campus space, student strength, and curriculum goals.' },
  { step: '02', title: 'Infrastructure', detail: 'Plan workbenches, power safety, storage, and display zones.' },
  { step: '03', title: 'Robotics Kits', detail: 'Supply modular Arduino, IoT, sensor, and mechanical kits.' },
  { step: '04', title: 'Curriculum', detail: 'Provide grade-wise and semester-wise hands-on lab manuals.' },
  { step: '05', title: 'Teacher Training', detail: 'Train faculty to confidently run practical robotics sessions.' },
  { step: '06', title: 'Ongoing Support', detail: 'Kit maintenance, competition prep, and annual upgrades.' },
];

export const LAB_KIT_ITEMS = [
  'Microcontroller Kits (Arduino Uno/Nano, ESP32, Raspberry Pi)',
  'Sensor Suites (Ultrasonic, IR, DHT, Gas, Accelerometer, LDR)',
  'Motor Drivers, Servo Motors, DC Geared Motors & Chassis Sets',
  'Soldering Stations, Multimeters & Breadboard Prototyping Kits',
  '3D Printing / Rapid Mechanical Fabrication Corner (Package Dependent)',
  'Structured Student Workbooks & Faculty Guidebooks',
];

export const LAB_PACKAGES = [
  {
    name: 'Starter STEM Lab',
    target: 'Primary & Middle Schools',
    capacity: '20–30 Students / Batch',
    features: [
      '10+ Beginner & Intermediate Robotics Kits',
      'Basic Electronics & Sensor Modules',
      '1-Year Curriculum & Lesson Plans',
      '2-Day Faculty Orientation Workshop',
    ],
  },
  {
    name: 'Advanced Innovation Lab',
    target: 'High Schools & Junior Colleges',
    capacity: '30–40 Students / Batch',
    features: [
      '20+ Arduino, IoT & Autonomous Bot Kits',
      'Workbench Tools, Soldering & Testing Gear',
      '3D Printer & Prototyping Accessories',
      'Faculty Training + Competition Mentorship',
    ],
  },
  {
    name: 'Center of Excellence (CoE)',
    target: 'Engineering & Degree Colleges',
    capacity: '40–60 Students / Batch',
    features: [
      'AI-Edge, Robotics, Embedded & IoT Workstations',
      'Industry-Grade Sensors & Actuators',
      'Capstone Project & R&D Mentorship',
      'Dedicated Annual Technical Support',
    ],
  },
];

export const LAB_FAQS = [
  {
    q: 'How much classroom space is needed to set up a Robotic Lab?',
    a: 'A standard 400–800 sq. ft. room with reliable power outlets and worktables is sufficient for most school and college setups.',
  },
  {
    q: 'Do you train existing school or college faculty?',
    a: 'Yes. Every Robotic Lab Setup includes hands-on faculty training so teachers can independently conduct weekly lab sessions.',
  },
  {
    q: 'Can the lab curriculum align with NEP / institutional schedules?',
    a: 'Yes, our lab manuals are structured by age group and semester so they integrate smoothly into existing timetables.',
  },
];

export const EDTECH_TESTIMONIALS = [
  {
    quote:
      'Placeholder testimonial: The hands-on robotics workshop sparked genuine excitement among our students and gave them practical confidence.',
    author: 'Faculty Coordinator (Placeholder)',
    role: 'Partner Institution',
  },
  {
    quote:
      'Placeholder testimonial: My child went from zero coding experience to building an obstacle-avoiding robot in just a few weeks.',
    author: 'Parent (Placeholder)',
    role: 'Robotics for Children Program',
  },
  {
    quote:
      'Placeholder testimonial: The internship and SkillEngine assessments helped me identify my gaps and prepare for technical interviews.',
    author: 'Engineering Student (Placeholder)',
    role: 'Stackenzo Internship Alumni',
  },
];
