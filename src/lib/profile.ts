/**
 * Who this site is about, and how to reach them.
 *
 * Every fact in this file and its siblings (experience, skills,
 * education) comes from "Publishable facts" in docs/sources/SOURCES-OVERVIEW.md.
 * That table is the gate: the full resume context also holds things that must
 * not be published (anything confidential to an employer or client), so a fact goes into the table first and into these files second.
 */

export const PROFILE = {
  name: 'Gautam Goklani',
  role: 'Full-stack software engineer',
  location: 'Gujarat, India',
  /** The short form for tight spaces such as the hero's first line. */
  locationShort: 'Gujarat, India',
  availability: 'Open to relocation and remote work.',
  /** One line under the name in the hero. */
  headline:
    'I build websites and web apps that make everyday work easier.',
  /**
   * The about section, one paragraph per entry. First person, plain words.
   *
   * It names no employer, client or platform (owner, 2026-10-29). Company names
   * appear only in the experience section, where each one sits next to its
   * dates and role; everywhere else the site describes the work itself.
   */
  about: [
    'I’m a full-stack engineer. I work mostly with React, TypeScript and Node.js, on both the interface and the API behind it.',
    'I like owning a project end to end: talking through the requirements, building the frontend and the backend, and deploying it.',
    'I’m comfortable across the stack, including access control, real-time features and automated testing.',
  ],
} as const;

/**
 * How I work, shown as three numbered points under the about text.
 *
 * Added at the owner's request (2026-10-29: "product thinking, user workflows
 * and related things"). They describe how I approach work in general and never
 * point at an employer's product (owner, 2026-12-17).
 */
export const PRINCIPLES = [
  {
    title: 'Product thinking',
    text: 'I start from who uses the product and what they need to get done. That decides what I build first and what I leave out.',
  },
  {
    title: 'User workflows',
    text: 'I map the workflow before the screens: who does what, in which order, and where it gets in their way.',
  },
  {
    title: 'Reliability',
    text: 'I plan for slow connections and errors, and write end-to-end tests to catch problems before users do.',
  },
] as const;

/**
 * Published figures about engineering work.
 *
 * Only my own years of experience. Figures about an employer's product, even
 * rounded ones, stay off the site (owner, 2026-12-17).
 * `label` is the small caption above the figure.
 */
export const HIGHLIGHTS = [
  { label: 'Experience', value: '2+', text: 'years building production web apps' },
] as const;

export const OPEN_TO = 'Permanent roles and freelance projects';

/**
 * Contact links. All four are published on purpose (owner, 2026-10-29); there
 * is no form. `tel` is the dialable form, `phone` is how it's displayed.
 *
 * LinkedIn and GitHub also feed `sameAs` in the Person schema (task M3·15), so
 * a change here changes both.
 */
export const CONTACT = {
  email: 'gautamgoklani136@gmail.com',
  phone: '+91 63553 03062',
  tel: '+916355303062',
  linkedin: {
    url: 'https://www.linkedin.com/in/gautam-goklani-929346204/',
    label: 'linkedin.com/in/gautam-goklani-929346204',
  },
  github: {
    url: 'https://github.com/GautamGoklani',
    label: 'github.com/GautamGoklani',
  },
} as const;
