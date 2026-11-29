export const profile = {
  name: 'Ishwarya V',
  firstName: 'Ishwarya',
  logoInitials: 'IV',
  title: 'Computer Science Student',
  tagline: 'Computer Science student and aspiring web developer.',
  roles: [
    'Computer Science Student',
    'Aspiring Web Developer',
    'Interested in Freelance Services',
    'Technology Enthusiast',
  ],
  location: 'Thanjavur, Tamil Nadu, India',
  email: 'keerthanaishwarya482@gmail.com',
  resumeVersion: 'v1.0 — November 2026',
  resumeFileName: 'Ishwarya-V-Resume.pdf',
  socials: {
    github: 'https://github.com/keerthanaishwarya482-creator',
    linkedin: 'https://www.linkedin.com/in/ishwarya-venkatesh-708b7a392/',
  },
  photo: '/src/assets/final_ishu.png',
  about: {
    intro:
      'I am Ishwarya V, a motivated Computer Science student and aspiring web developer. I enjoy creating modern, user-friendly websites and applications, learning new technologies, and using AI-assisted tools to build and improve practical digital experiences.',
    education:
      'I am currently pursuing the second year of B.Sc. Computer Science at Bon Secours College for Women, Autonomous, Thanjavur, and building practical skills through hands-on projects and continuous learning.',
    interests:
      'I am interested in website development, frontend development, software development, freelancing and full-stack web development.',
    philosophy:
      'I believe good technology should be understandable, dependable and useful. I focus on learning the fundamentals, writing clear solutions and improving through consistent practice.',
    goals:
      'My goal is to develop practical web and software development skills, contribute to real-world projects, and grow as a professional developer.',
  },
  stats: [
    { label: 'Featured Projects', value: 5 },
    { label: 'Technologies', value: 18 },
    { label: 'Certifications', value: 4 },
    { label: 'Current Study Year', value: 2 },
  ],
};

export type Profile = typeof profile;
