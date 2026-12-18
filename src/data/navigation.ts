import type { NavItem } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Our Wings', path: '/#wings' },
  { label: 'Our Work', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

/**
 * Dedicated wing website destinations.
 * Currently routed to internal wing pages; replace with external subdomains
 * (e.g., https://edtech.stackenzo.com) when confirmed.
 */
export const WING_DESTINATIONS = {
  edtech: {
    label: 'Stackenzo EdTech',
    url: 'https://edtech-website-three.vercel.app/',
    external: true,
  },
  rnd: {
    label: 'Stackenzo R&D',
    url: 'https://rn-d-website.vercel.app/',
    external: true,
  },
  it: {
    label: 'Stackenzo IT Solutions',
    url: '/services',
    external: false,
  },
};

export const COMPANY_INFO = {
  name: 'STACKENZO',
  legalName: 'Stackenzo Private Limited',
  tagline: 'Learn • Build • Inspire',
  email: 'hello@stackenzo.com',
  phone: '+91 9247577906',
  address: 'No. 5, 16-13-228, 5th Line, Harinathpuram, Nellore, Andhra Pradesh - 524003, India',
  mapDirectionsUrl:
    'https://www.google.com/maps?rlz=1C1GCEA_enIN1180IN1180&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KXURIA3vjUw6MWv8NKYZUlCC&daddr=no+5,+16-13-228,+1st+St,+Harinathpuram,+Nellore,+Andhra+Pradesh+524003',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=no+5,+16-13-228,+1st+St,+Harinathpuram,+Nellore,+Andhra+Pradesh+524003&t=&z=16&ie=UTF8&iwloc=&output=embed',
  socials: {
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
    github: 'https://github.com',
    youtube: 'https://www.youtube.com',
  },
};
