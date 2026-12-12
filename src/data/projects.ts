import type { ProjectCaseStudy } from '../types';

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  // IT SERVICES PROJECTS
  {
    id: 'ircsattendance-app',
    title: 'IRCSAttendance App',
    department: 'IT Services',
    category: 'Mobile',
    clientOrIndustry: 'Workforce & Attendance',
    shortDescription:
      'Mobile and web employee attendance tracking application built for streamlined check-ins, shift logs, and administrative reporting.',
    problem:
      'Manual attendance registers caused delays in payroll reconciliation and lacked real-time workforce visibility.',
    solution:
      'Built a cross-platform attendance app with role-based dashboards, automated logs, and exportable reports.',
    result:
      'Simplified daily attendance tracking and improved administrative accuracy.',
    technologies: ['React Native', 'React', 'Node.js', 'PostgreSQL'],
    image: '/images/projects/ircsch.webp',
  },
  {
    id: 'car24travels',
    title: 'Car24Travels',
    department: 'IT Services',
    category: 'Web',
    clientOrIndustry: 'Mobility & Travel Booking',
    shortDescription:
      'Digital vehicle booking and travel management platform engineered for seamless trip scheduling, fleet coordination, and customer bookings.',
    problem:
      'Customers and fleet operators needed a unified, responsive booking system for vehicle availability and trip scheduling.',
    solution:
      'Developed an intuitive booking web and mobile experience backed by real-time fleet and schedule APIs.',
    result:
      'Streamlined end-to-end travel reservations and operator dispatch.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Cloud APIs'],
    image: '/images/projects/car24.webp',
  },
  {
    id: 'hms-platform',
    title: 'HMS (Hospital Management System)',
    department: 'IT Services',
    category: 'Software',
    clientOrIndustry: 'Healthcare Operations',
    shortDescription:
      'Comprehensive Hospital Management System unifying patient registration, appointments, billing, and clinical records.',
    problem:
      'Disconnected paper records and separate billing tools slowed down patient intake and departmental coordination.',
    solution:
      'Engineered an integrated HMS platform with role-based access for reception, doctors, pharmacy, and administration.',
    result:
      'Centralized patient workflows and reduced administrative bottlenecks.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    image: '/images/services/software-engineering.webp',
  },
  {
    id: 'hrm-platform',
    title: 'HRM (Human Resource Management)',
    department: 'IT Services',
    category: 'Software',
    clientOrIndustry: 'Enterprise HR & Payroll',
    shortDescription:
      'End-to-end Human Resource Management suite covering employee onboarding, leave management, payroll, and performance tracking.',
    problem:
      'Growing teams needed a centralized system to manage employee records, leave approvals, and payroll cycles.',
    solution:
      'Built a modular HRM web application with automated leave workflows, employee self-service, and HR analytics.',
    result:
      'Standardized HR operations and improved employee record accessibility.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    image: '/images/services/corporate-workspace.webp',
  },
  {
    id: 'custom-websites-gsin',
    title: 'GSIN & Custom Corporate Websites',
    department: 'IT Services',
    category: 'Web',
    clientOrIndustry: 'Web & Digital Solutions',
    shortDescription:
      'High-performance corporate websites, digital marketing frameworks (including GSIN), and custom web portals for diverse businesses.',
    problem:
      'Businesses needed fast, SEO-ready, responsive websites tailored to their brand identity and lead-generation goals.',
    solution:
      'Designed and deployed modern React/TypeScript web platforms with clean UX, CMS/API integration, and analytics.',
    result:
      'Delivered responsive, conversion-focused web presence across multiple client engagements.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'SEO'],
    image: '/images/hero/hero-main.webp',
  },

  // R&D PROJECTS
  {
    id: 'skillengine',
    title: 'SkillEngine',
    department: 'R&D',
    category: 'AI',
    clientOrIndustry: 'R&D · AI Assessment & Skill Intelligence',
    shortDescription:
      'AI-powered assessment and skill development platform created in Stackenzo R&D to evaluate competency, identify skill gaps, and build personalized roadmaps.',
    problem:
      'Conventional static tests fail to measure real coding fluency or provide personalized career-readiness guidance.',
    solution:
      'Researched and built an adaptive AI evaluation engine with coding assessments, instant diagnostics, and ATS resume generation.',
    result:
      'Powers intelligent skill benchmarking and personalized learning pathways.',
    technologies: ['Python', 'AI / LLM', 'React', 'TypeScript', 'PostgreSQL'],
    image: '/images/projects/skillengine.webp',
  },
  {
    id: 'eyevision',
    title: 'EyeVision',
    department: 'R&D',
    category: 'AI',
    clientOrIndustry: 'R&D · Computer Vision System',
    shortDescription:
      'Computer vision and intelligent visual perception system developed in Stackenzo R&D for real-time detection, tracking, and automated visual analysis.',
    problem:
      'Manual visual inspection and monitoring are error-prone and difficult to scale across real-time environments.',
    solution:
      'Engineered optimized OpenCV and deep-learning vision pipelines for accurate, low-latency object and pattern recognition.',
    result:
      'Demonstrated practical real-time computer vision capabilities for lab and industrial automation.',
    technologies: ['Python', 'OpenCV', 'PyTorch', 'Computer Vision'],
    image: '/images/rnd/ai-research.webp',
  },

  // EDTECH PROGRAMS (Minimal Cards)
  {
    id: 'edtech-school-programs',
    title: 'School Programs',
    department: 'EdTech',
    category: 'Robotics',
    clientOrIndustry: 'K-12 STEM & Robotics',
    shortDescription:
      'Age-wise robotics and STEM programs introducing school students to circuits, Arduino, sensors, and hands-on robot building.',
    problem:
      'School students lacked practical exposure to electronics and coding beyond textbook theory.',
    solution:
      'Structured Beginner, Intermediate, and Advanced hands-on robotics tracks tailored for school learners.',
    result:
      'Empowered students to design and program working mini-robots.',
    technologies: ['Arduino', 'Sensors', 'Block & C++ Coding', 'STEM'],
    image: '/images/edtech/digital-learning.webp',
  },
  {
    id: 'edtech-college-programs',
    title: 'College Programs & Workshops',
    department: 'EdTech',
    category: 'IoT',
    clientOrIndustry: 'Higher Education & Bootcamps',
    shortDescription:
      'Hands-on college workshops and internships across IoT, AI, Robotics, Web Development, and Embedded Systems (including Sunday AI + Robotics).',
    problem:
      'Undergraduate students needed practical industry-aligned hardware and software project experience.',
    solution:
      'Delivered intensive multi-day campus bootcamps and mentored domain internships.',
    result:
      'Bridged classroom fundamentals with deployable engineering skills.',
    technologies: ['IoT / ESP32', 'AI / Python', 'Robotics', 'Full-Stack Web'],
    image: '/images/edtech/coding-workshop.webp',
  },
  {
    id: 'edtech-lab-setup',
    title: 'Robotic Lab Setup',
    department: 'EdTech',
    category: 'Robotics',
    clientOrIndustry: 'Turnkey Campus Infrastructure',
    shortDescription:
      'Complete school and college Robotic Lab Setup including consultation, hardware kits, curriculum, teacher training, and ongoing support.',
    problem:
      'Institutions needed a turnkey partner to plan, equip, and sustain dedicated robotics & innovation labs.',
    solution:
      'Provided end-to-end lab design, modular kits, structured manuals, and faculty training.',
    result:
      'Enabled campuses to run continuous practical STEM and robotics programs.',
    technologies: ['Robotics Kits', 'Arduino / ESP32', '3D Prototyping', 'Faculty Training'],
    image: '/images/about/innovation-studio.webp',
  },
];
