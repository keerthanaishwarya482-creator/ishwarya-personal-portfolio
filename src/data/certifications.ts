import graphicDesign from '@/assets/certifications/ishu_cert_1.jpeg';
import officeAutomation from '@/assets/certifications/ishu_cert_2.jpeg';
import hindiPrathamic from '@/assets/certifications/ishu_cert_3.jpeg';
import aiSoftwareDevelopment from '@/assets/certifications/Ishu_cert_5.jpeg';

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  verifyUrl?: string;
  skills: string[];
};

export const certifications: Certification[] = [
  {
    id: 'graphic-design',
    title: 'Certificate in Graphic Design',
    issuer: 'Bharathidasan University · IIECD',
    date: 'February 2020 · First Class with Distinction',
    image: graphicDesign,
    skills: ['Graphic Design', 'Visual Communication', 'Design Tools'],
  },
  {
    id: 'office-automation',
    title: 'Certificate in Office Automation',
    issuer: 'Bharathidasan University · IIECD',
    date: 'February 2019 · First Class with Exemplary',
    image: officeAutomation,
    skills: ['Office Automation', 'Productivity Tools', 'Computer Skills'],
  },
  {
    id: 'hindi-prathamic',
    title: 'Prathamic Examination Certificate',
    issuer: 'Dakshina Bharat Hindi Prachar Sabha, Madras',
    date: 'February 2019 · First Class',
    image: hindiPrathamic,
    skills: ['Hindi Language', 'Prathamic Examination'],
  },
  {
    id: 'ai-software-development',
    title: 'AI Driven Software Development',
    issuer: 'CareerCraft Academy · HCLTech · Bon Secours College for Women',
    date: '30 September 2026 · 30-hour certification program',
    image: aiSoftwareDevelopment,
    skills: ['Artificial Intelligence', 'Software Development', 'AI for All'],
  },
];
