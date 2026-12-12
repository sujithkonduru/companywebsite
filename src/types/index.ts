export type WingKey = 'executive' | 'it-services' | 'edtech' | 'rnd';

export interface NavItem {
  label: string;
  path: string;
}

export interface OrgNode {
  id: string;
  name: string;
  designation: string;
  shortLine: string;
  wing: WingKey;
  bio: string;
  responsibilities: string[];
  skills: string[];
  image?: string;
  isConfirmed?: boolean;
  linkedin?: string;
  github?: string;
  children?: OrgNode[];
}

export type ProjectCategory = 'Web' | 'Mobile' | 'Software' | 'AI' | 'Robotics' | 'IoT';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  department: 'IT Services' | 'EdTech' | 'R&D';
  category: ProjectCategory;
  clientOrIndustry: string;
  shortDescription: string;
  problem: string;
  solution: string;
  result: string;
  technologies: string[];
  image: string;
  isPlaceholder?: boolean;
}

export interface ITServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface RnDCaseItem {
  id: string;
  title: string;
  domain: string;
  problem: string;
  approach: string;
  impact: string;
  isPlaceholder?: boolean;
}

export interface RnDProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  image: string;
  demoVideo?: string;
  screenshots: string[];
  isPlaceholder?: boolean;
}

export interface WorkshopItem {
  id: string;
  title: string;
  domain: string;
  duration: string;
  mode: string;
  outcomes: string[];
}

export interface InternshipDomain {
  id: string;
  title: string;
  duration: string;
  skills: string[];
  certificate: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
}
