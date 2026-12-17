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
    highlight: 'I build full-stack web applications, from requirements to release.',
    location: 'Rajkot, Gujarat, India',
    employment: 'Full-time, on-site',
    start: '2026-07',
    end: null,
    bullets: [
      'I work across the frontend, backend and database.',
      'I help turn requirements into working features and see them through to release.',
      'My work includes API development, authentication and access control.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
  },
  {
    title: 'Software Developer',
    company: 'AliteProjects',
    highlight: 'I built responsive React interfaces and automated tests.',
    location: 'Gujarat, India',
    start: '2025-12',
    end: '2026-05',
    bullets: [
      'I turned designs into responsive interfaces and reusable components.',
      'I wrote and maintained end-to-end tests.',
      'I also worked on backend APIs.',
    ],
    tech: ['React', 'Node.js', 'Express', 'Playwright'],
  },
  {
    title: 'Junior Software Engineer',
    company: 'Vagaro Technologies',
    highlight: 'I developed and improved features for web applications.',
    location: 'Gujarat, India',
    start: '2024-05',
    end: '2025-11',
    bullets: [
      'I worked on features across the frontend and backend.',
      'I worked on making interfaces reliable and easy to use.',
    ],
    tech: ['React', 'TypeScript', 'C#', 'ASP.NET Core'],
  },
];
