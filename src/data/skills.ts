export type Skill = { name: string };
export type SkillCategory = { id: string; title: string; blurb: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
  { id: 'frontend', title: 'Frontend', blurb: 'Web technologies explored through projects and learning.', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Vite'].map(name => ({ name })) },
  { id: 'backend', title: 'Backend', blurb: 'Server-side tools and API technologies used in projects.', skills: ['Python', 'Flask', 'Node.js', 'Express.js', 'REST APIs'].map(name => ({ name })) },
  { id: 'database', title: 'Database', blurb: 'Database technologies used across academic and personal work.', skills: ['MySQL', 'MongoDB', 'Supabase'].map(name => ({ name })) },
  { id: 'tools', title: 'Tools', blurb: 'Tools used for development and collaboration.', skills: ['Git', 'GitHub', 'VS Code'].map(name => ({ name })) },
];
