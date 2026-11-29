export type ExperienceItem = {
  id: string;
  title: string;
  organization: string;
  period: string;
  type: 'Education' | 'Training';
  description: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: 'education-bsc',
    title: 'B.Sc. Computer Science',
    organization: 'Bon Secours College for Women, Autonomous, Thanjavur',
    period: 'Currently pursuing · 2nd year',
    type: 'Education',
    description: 'Currently pursuing undergraduate studies in Computer Science while building practical development skills through academic and personal projects.',
    highlights: ['Focus on computer science fundamentals and software development', 'Building practical experience through hands-on projects'],
  },
  {
    id: 'cert-graphic-design',
    title: 'Certificate in Graphic Design',
    organization: 'Bharathidasan University · IIECD',
    period: 'February 2020 · First Class with Distinction',
    type: 'Training',
    description: 'Completed a certificate program in graphic design.',
    highlights: ['Graphic design and visual communication'],
  },
  {
    id: 'cert-office-automation',
    title: 'Certificate in Office Automation',
    organization: 'Bharathidasan University · IIECD',
    period: 'February 2019 · First Class with Exemplary',
    type: 'Training',
    description: 'Completed a certificate program in office automation.',
    highlights: ['Office automation and productivity tools'],
  },
  {
    id: 'cert-prathamic',
    title: 'Prathamic Examination',
    organization: 'Dakshina Bharat Hindi Prachar Sabha, Madras',
    period: 'February 2019 · First Class',
    type: 'Training',
    description: 'Completed the Prathamic Hindi examination.',
    highlights: ['Prathamic examination certification'],
  },
  {
    id: 'cert-ai-development',
    title: 'AI Driven Software Development',
    organization: 'CareerCraft Academy · HCLTech · Bon Secours College for Women',
    period: '30 September 2026 · 30-hour program',
    type: 'Training',
    description: 'Completed a 30-hour AI-driven software development program.',
    highlights: ['AI-assisted software development concepts'],
  },
];
