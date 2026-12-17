## gautamgoklani.com

The developer portfolio of Gautam Goklani, a full-stack software engineer in Gujarat, India.
A static site built with Next.js 15, served from Vercel at
[www.gautamgoklani.com](https://www.gautamgoklani.com).

```
src/
├── app/
│   ├── page.tsx              the homepage: its sections, in a deliberate order
│   ├── layout.tsx            fonts, metadata, theme script, Person schema, analytics
│   ├── not-found.tsx         the 404
│   ├── opengraph-image.tsx   the share card, generated at build time
│   ├── sitemap.ts, robots.ts, manifest.ts, llms.txt/
│   └── globals.css           every design token and global class
├── components/
│   ├── site/                 header, footer, theme script and switch, mobile menu, nav spy, clock
│   ├── portfolio/            one file per section: Hero, Projects, Experience, About, Skills,
│   │                         Education, GraphicDesign, Contact
│   ├── ui/                   Section (heading + optional intro), TagList
│   └── analytics/            Google Tag Manager / GA4, only when the env IDs are set
└── lib/                      all content as typed constants, plus SEO helpers
```

## Getting started

```bash
npm install
```
```bash
npm run dev
```
Opens on http://localhost:3000. No env vars are needed; see "Environment" below for the optional
ones. Node 22 is pinned in `package.json` (`engines.node`) and `.nvmrc`.

| Script | Does |
|---|---|
| `npm run dev` | Dev server with Turbopack |
| `npm run build` | Production build (also runs ESLint) |
| `npm run build:turbo` | Production build with Turbopack |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run analyze` | Production build with the bundle analyzer; treemaps in `.next/analyze/` |
| `npm run icons` | Regenerate the browser favicon and PNG app icons from `public/favicon.svg` |
| `npm run test:e2e` | Playwright smoke tests and axe accessibility scans against a production build (first run: `npx playwright install chromium`) |

`npm install` also sets up a husky pre-commit hook (`.husky/pre-commit`) that runs lint and
typecheck and refuses the commit if either fails.

---

## Content

Everything a visitor reads lives in typed constants, not JSON, MDX or a CMS, so a missing field
is a build error and the text ships in the prerendered HTML.

| File | Holds |
|---|---|
| [`lib/profile.ts`](src/lib/profile.ts) | Name, role, location, about text, the three "how I work" principles, the published figures, contact links |
| [`lib/experience.ts`](src/lib/experience.ts) | The jobs, newest first |
| [`lib/projects.ts`](src/lib/projects.ts) | The three sample software projects and their tech |
| [`lib/design.ts`](src/lib/design.ts) | Graphic design concepts and artwork captions |
| [`lib/skills.ts`](src/lib/skills.ts) | Skill groups, including "Product and process" and "Familiar with" |
| [`lib/education.ts`](src/lib/education.ts) | Qualifications |
| [`lib/nav.ts`](src/lib/nav.ts) | The header nav, in page order |
| [`lib/site.ts`](src/lib/site.ts) | Canonical URL, search title and description, last-updated date |

Rules the content follows (the full set is in [`docs/CLAUDE.md`](docs/CLAUDE.md)):

- **Only publishable facts.** The owner's resume context holds private notes; the subset the site
  may use is listed in `docs/sources/SOURCES-OVERVIEW.md`.
- **Employer work stays general.** Role, dates, kind of work and common tools; no product details
  or figures, because each job is covered by an NDA.
- **Organizations are named only in the experience section.**
- **No invented proof:** no testimonials, logos, ratings or skill bars.

## Design

The homepage opens with an introduction and two folders, one for each kind of visitor.
People hiring for a permanent role can review experience and expand technical details. Freelance
visitors can discuss a project directly. The design uses cream paper, deep green and orange, with
Nunito for display type and Inter for body text.
Section layouts have local CSS modules and shared tokens in [globals.css](src/app/globals.css).

The theme follows the visitor’s system setting until they use the switch. The site supports
keyboard navigation, reduced motion and a 320px viewport. The artwork ships as local WebP files.

## Routes

| Route | Rendering | Notes |
|---|---|---|
| `/` | Static | The whole portfolio, including a graphic design gallery. WebSite schema here, Person schema in the layout |
| `/projects/[slug]` | Static | One page per sample project: the problem, engineering decisions and tech |
| `/design` | Static | Browse all design collections |
| `/design/[slug]` | Static | Individual collections with multiple assets and design notes |
| `/for-agents`, `/for-agents/design` | Static | Semantic HTML directory and text-only artwork catalog |
| `/portfolio.json` | Static | Structured public portfolio data with canonical URLs |
| `/opengraph-image` | Static | The share card |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Static | Derived from `SITE` |
| `/llms.txt` | Static | Plain-text summary for language models, generated from the same constants |
| Old URLs | 308 | `/work/*`, `/samples/*`, `/services/*`, `/developer` and three replaced sample projects from earlier versions and one renamed project, each redirected in one hop (`next.config.ts`) |
| `/arcade`, `/arcade/*` | 404 | Retired |

There are no API routes, no middleware and no database.

## Environment

All optional. The site renders with none of them set.

| Variable | Required | If unset |
|---|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | No Google Analytics tag |
| `NEXT_PUBLIC_GTM_ID` | No | No Google Tag Manager container |
| `GOOGLE_SITE_VERIFICATION` | No | No Search Console verification tag |

Vercel Analytics and Speed Insights need no setup. They're rendered only in builds on Vercel
(which sets `VERCEL=1`), because their scripts don't exist anywhere else.

## Hosting

Vercel, with security headers in [`vercel.json`](vercel.json). The canonical host is
`www.gautamgoklani.com`: Vercel's domain layer redirects the apex to `www`, and the same rule sits
in `next.config.ts` so the direction is visible in the repo. Both must point the same way, or the
site loops (see the comment on `SITE.url` in `src/lib/site.ts`).

## Project docs

Rules, tasks, gaps, runbooks and test cases live in [`docs/`](docs/). Start with
[`docs/CLAUDE.md`](docs/CLAUDE.md).
