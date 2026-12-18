/**
 * Work history, newest first.
 *
 * Deliberately general (owner, 2026-12-17). Each job is covered by a
 * confidentiality agreement, and this page is public in a way a resume sent to
 * one employer isn't. An entry says what kind of work I did and the common
 * tools I used. It never describes the employer's or a client's product, its
 * features, architecture, hosting, vendors, users, figures or past problems.
 *
 * The same text feeds /for-agents, /llms.txt and /portfolio.json, so anything
 * added here is published in all four places.
 */

export interface Job {
  title: string;
  company: string;
  location: string;
  employment?: string;
  /** `YYYY-MM`, so it can go straight into `<time datetime>`. */
  start: string;
  /** `YYYY-MM`, or `null` for the current job. */
  end: string | null;
  highlight: string;
  bullets: readonly string[];
  tech: readonly string[];
}

export const EXPERIENCE: readonly Job[] = [
  {
    title: 'Software Engineer',
    company: 'Encircle Technologies Pvt. Ltd.',
    highlight: 'I own full-stack delivery of web applications, from gathering requirements to production release.',
    location: 'Rajkot, Gujarat, India',
    employment: 'Full-time, on-site',
    start: '2026-07',
    end: null,
    bullets: [
      'Gather requirements from stakeholders and help define clear, practical features.',
      'Develop React and TypeScript interfaces connected to Node.js and Express APIs.',
      'Design PostgreSQL data models and write queries to support application features.',
      'Set up authentication and role-based permissions to control access.',
      'Work on features through testing, deployment, and post-release support.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
  },
  {
    title: 'Software Developer',
    company: 'AliteProjects',
    highlight: 'I built responsive React interfaces, backend APIs and automated end-to-end tests.',
    location: 'Vadodara, Gujarat, India',
    employment: 'Full-time, on-site',
    start: '2025-12',
    end: '2026-05',
    bullets: [
      'Built and maintained Node.js and Express APIs, including integrations with third-party services.',
      'Created Playwright end-to-end tests and ran them in CI to catch issues before release.',
      'Built responsive interfaces from design files using reusable React components.',
      'Contributed to several projects and adapted to each codebase.',
    ],
    tech: ['React', 'Node.js', 'Express', 'Playwright'],
  },
  {
    title: 'Junior Software Engineer',
    company: 'Vagaro Technologies',
    highlight: 'I built and improved features across a React frontend and an ASP.NET Core backend.',
    location: 'Ahmedabad, Gujarat, India',
    employment: 'Full-time, on-site',
    start: '2024-05',
    end: '2025-11',
    bullets: [
      'Built a strong understanding of how users worked with the product, how its modules fit together, and the business rules behind key workflows.',
      'Used that product knowledge to add features and improve existing modules, building React and TypeScript interfaces and C# and ASP.NET Core APIs.',
      'Fixed issues in the production application by tracing how the interface and API behaved across different user actions.',
      'Worked with product, design, and QA teams to make sure updates supported users’ needs and fit existing workflows.',
    ],
    tech: ['React', 'TypeScript', 'C#', 'ASP.NET Core'],
  },
];
