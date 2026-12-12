export interface LogoItem {
  id: string;
  name: string;
  sector: string;
  type: 'client' | 'partner';
}

export const CLIENT_LOGOS: LogoItem[] = [
  {
    id: 'narayana-medical',
    name: 'Narayana Medical Hospital',
    sector: 'Healthcare & HMS',
    type: 'client',
  },
  {
    id: 'ircs-cancer',
    name: 'IRCS Cancer Hospital',
    sector: 'Healthcare & Attendance',
    type: 'client',
  },
  {
    id: 'car24travels',
    name: 'Car24Travels',
    sector: 'Mobility & Travel',
    type: 'client',
  },
];

export const DUMMY_PARTNER_LOGOS: LogoItem[] = [
  { id: 'technova', name: 'TechNova Systems', sector: 'Partner (Sample)', type: 'partner' },
  { id: 'edubridge', name: 'EduBridge Academy', sector: 'Partner (Sample)', type: 'partner' },
  { id: 'nexgen', name: 'NexGen Labs', sector: 'Partner (Sample)', type: 'partner' },
  { id: 'cloudpeak', name: 'CloudPeak Solutions', sector: 'Partner (Sample)', type: 'partner' },
  { id: 'apex-robotics', name: 'Apex Robotics', sector: 'Partner (Sample)', type: 'partner' },
];
