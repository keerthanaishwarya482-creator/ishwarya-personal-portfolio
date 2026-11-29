import { Code2, Database, ShieldCheck, Sparkles } from 'lucide-react';

export const services = [
  {
    title: 'Backend Development',
    description: 'Build clear, dependable server-side systems, APIs and data workflows for your next idea.',
    icon: Code2,
    accent: 'violet',
  },
  {
    title: 'Website Development',
    description: 'Create responsive, polished websites that make your work, business or personal brand easier to discover.',
    icon: Sparkles,
    accent: 'cyan',
  },
  {
    title: 'Database & Automation',
    description: 'Organize information and simplify repetitive work with practical database and automation solutions.',
    icon: Database,
    accent: 'blue',
  },
  {
    title: 'Security-Minded Solutions',
    description: 'Develop with privacy, validation and safe data handling in mind from the start.',
    icon: ShieldCheck,
    accent: 'emerald',
  },
] as const;
