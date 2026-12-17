/**
 * Skills, grouped as on the resume.
 *
 * `familiar` marks working knowledge that wasn't used in a job or a listed
 * project. The page labels that group in words and shows it more quietly, so
 * nobody reads it as a core skill.
 *
 * No levels, bars or percentages: there is no honest scale behind them.
 */

export interface SkillGroup {
  name: string;
  skills: readonly string[];
  familiar?: true;
}

export const SKILLS: readonly SkillGroup[] = [
  {
    name: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Tailwind CSS', 'Material UI'],
  },
  // Added by the owner, 2026-12-16, to back the app development offer.
  {
    name: 'Mobile',
    skills: ['React Native', 'Flutter', 'Android (Kotlin)', 'Android (Java)', 'Progressive web apps'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express', 'C#', 'ASP.NET Core', 'REST APIs', 'JWT authentication', 'Role-based access control'],
  },
  {
    name: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Drizzle ORM', 'Prisma', 'IndexedDB'],
  },
  {
    name: 'Real-time',
    skills: ['WebSockets', 'Socket.IO'],
  },
  {
    name: 'Testing',
    skills: ['Playwright', 'Jest', 'End-to-end testing', 'Cross-browser testing', 'Regression testing'],
  },
  {
    name: 'Cloud and DevOps',
    skills: ['AWS', 'Docker', 'Vercel', 'Render', 'CI/CD'],
  },
  {
    name: 'Tools',
    skills: ['Git', 'GitHub', 'Vite', 'Webpack', 'Postman', 'ESLint', 'Prettier', 'Figma'],
  },
  /*
   * Added at the owner's request (2026-10-29). Each item is backed by the
   * resume.
   */
  {
    name: 'Product and process',
    skills: [
      'Product thinking',
      'User workflow design',
      'Requirement gathering',
      'Client communication',
      'End-to-end ownership',
      'Agile / Scrum',
    ],
  },
  {
    name: 'Familiar with',
    skills: ['Java', 'Spring Boot', 'Python', 'Django', 'FastAPI', 'Flask', 'Angular'],
    familiar: true,
  },
];
