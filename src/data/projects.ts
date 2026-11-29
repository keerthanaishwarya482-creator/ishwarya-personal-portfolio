export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'Full Stack';
  stack: string[];
  image?: string;
  repo?: string;
  demo?: string;
  year: string;
};

export const projects: Project[] = [
  {
    id: 'student-achievement-management-system',
    title: 'Student Achievement Management System',
    description:
      'A web-based system for organizing student academic and extracurricular achievements, with searchable records and MySQL-backed management.',
    longDescription:
      'This project helps manage student achievement records in one place. It supports organizing achievements by category and managing records through search and update workflows, with a Flask backend and MySQL database.',
    category: 'Full Stack',
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/keerthanaishwarya482-creator/Student-acheivement-management-system',
    year: '2026',
    image: '/images/student-achievement.jpg',
  },
  {
    id: 'metalwise',
    title: 'MetalWise – Precious Metals Learning Platform',
    description:
      'A learning platform about gold, silver and platinum, bringing metal information, learning resources and course experiences together.',
    longDescription:
      'MetalWise combines a React learning experience with an Express.js backend, MongoDB and JWT-based authentication. The platform includes precious-metal information and reference prices through GoldAPI, learning content and courses, learner progress and certificates, plus a protected administration area. Learner progress is currently stored in browser local storage.',
    category: 'Full Stack',
    stack: ['React', 'Vite', 'Express.js', 'MongoDB', 'JWT', 'GoldAPI'],
    repo: 'https://github.com/keerthanaishwarya482-creator/MetalWise',
    year: '2026',
    image: '/images/metalwise.jpg',
  },
  {
    id: 'micro-budgeting-tool',
    title: 'Micro-Budgeting Tool for Small Business',
    description:
      'A budgeting application for small businesses to record income and expenses, review transactions and monitor their balance.',
    longDescription:
      'Built with Python, Flask and MySQL, this application helps small-business users track daily income and expenses. It supports adding, viewing, searching, editing and deleting transactions, and provides transaction totals and balance information.',
    category: 'Full Stack',
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    repo: 'https://github.com/keerthanaishwarya482-creator/Micro-Budgeting-tool-for-Small-business-app',
    year: '2026',
    image: '/images/micro-budgeting.jpg',
  },
  {
    id: 'career-compass',
    title: 'Career Compass',
    description:
      'A career-guidance web application concept designed to help students explore career paths, assess skills and plan professional development.',
    longDescription:
      'Career Compass is structured around career exploration and student development. Its project specification describes ideas such as career recommendations, resume analysis, skill assessments, learning roadmaps, interview preparation and a career dashboard. These are presented as planned platform capabilities rather than a claim that every feature is already implemented.',
    category: 'Full Stack',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Drizzle'],
    repo: 'https://github.com/keerthanaishwarya482-creator/career-compass',
    year: '2026',
    image: '/images/career-compass.jpg',
  },
  {
    id: 'ishwarya-creative-portfolio',
    title: 'Ishwarya Creative Portfolio',
    description:
      'A creative personal portfolio website showcasing profile information, skills and projects, with backend integration.',
    longDescription:
      'A personal portfolio project built with a modern React and TypeScript stack. It brings together a creative presentation of profile details, skills and projects, and includes backend integration through Supabase.',
    category: 'Full Stack',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase'],
    repo: 'https://github.com/keerthanaishwarya482-creator/ishwarya-creative-portfolio',
    year: '2026',
    image: '/images/ishwarya-creative-portfolio.jpg',
  },
];

export const projectCategories = ['All Projects', ...Array.from(new Set(projects.map((project) => project.category))) ] as const;
