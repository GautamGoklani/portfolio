# Rules — gautamgoklani.com

Read this file before any code, git, task-list or docs work. It overrides default behaviour.
Generated 2026-10-15 from `DOCS-REFERENCE.md`, regenerated 2026-10-29 for the pivot to a
developer portfolio. Every "Settled" date is when the owner decided it.

## Where the project is
Settled 2026-10-29: the site was turned from a freelancer services site into a developer
portfolio, redesigned from scratch (`docs/tasks.md`). The freelancer site's code (contact form,
MongoDB, Resend, `/admin`, case studies, demos) was removed on 2026-10-29 in M3·13–14. The site is
now a static homepage with sample project pages and graphic design collection pages.

## Docs map
| Job | File |
|---|---|
| Task status / what's next | `docs/tasks.md` |
| Known gaps, open decisions | `docs/PROJECT-GAPS.md` |
| What the owner decided, which facts the site may publish | `docs/sources/SOURCES-OVERVIEW.md` |
| Full resume context (private, never copy out) | `docs/sources/resume-context.md` (git-ignored) |
| How the system fits together | `docs/architecture.md` |
| Visitor journeys | `docs/user-flow.md` |
| Page and UI rules | `docs/ui-standards.md` |
| Tests: strategy, cases, regression | `docs/testing/*.md` |
| Review / new page / release | `docs/checklists/*.md` |
| Run locally / deploy / incident | `docs/runbooks/*.md` |
| Accounts and where secrets live (never copy out) | `docs/credentials.md` (git-ignored) |
| Product rationale ("why it is like this") | `README.md` and the comments in the code |

## Source priority
There is no external client. Decisions come from the owner (Gautam).
1. The owner's latest instruction in chat.
2. This rulebook and `docs/sources/SOURCES-OVERVIEW.md` → "Final agreed position".
3. `docs/sources/resume-context.md` for facts (only the "Publishable facts" subset reaches the site).
4. `README.md` and the "why" comments in the code.
5. Git history.

When two disagree, the higher one wins. Log the conflict in `PROJECT-GAPS.md` and don't quietly
"fix" the lower one.

## People
- Settled 2026-10-15: one owner (Gautam), working with AI agents. Nobody else reviews or approves
  anything, and nobody receives progress reports. No message formats exist.
- Settled 2026-12-15: the site speaks to recruiters, hiring managers and potential freelance clients.

## Git safety rules
- Settled 2026-10-15, reconfirmed 2026-10-29: **the owner reviews and commits.** Agents never run
  `git commit`, `git push`, `git merge`, `git rebase`, `git reset`, `git stash` or branch
  create/switch/delete, unless the owner asks for that specific command in that session.
- Agents leave their work as uncommitted changes in the working tree and end with a summary:
  files changed, what was read and verified, check results, anything left undone. In a temporary
  cloud session, say plainly that uncommitted work is lost when the session ends.
- Settled 2026-10-15: the commit message format is the owner's choice. Agents don't pick
  one, and don't write commit messages unless asked.
- Never stage or commit `.env*`, `docs/credentials.md`, `docs/sources/resume-context.md`,
  `.claude/`, `.vercel/`, or scratch notes.
- Before any change, run `git status` and say if the tree already has changes that are not
  yours. Never overwrite or revert someone else's uncommitted work.
- `main` deploys to production on Vercel (see `runbooks/deploy.md`). Treat anything that
  reaches `main` as live.

## Checks
- Commands (from `package.json`): `npm run lint`, `npm run typecheck`, `npm run build`.
  `next build` also runs ESLint. That's deliberate, see the comment at the end of `next.config.ts`.
- Settled 2026-10-15, built in M1·1, changed 2026-11-12: a **pre-commit hook** (husky,
  `.husky/pre-commit`) runs `eslint .` then `tsc --noEmit` (the same commands as `npm run lint`
  and `npm run typecheck`) and refuses the commit if either fails. It calls them directly, not
  through `npm run`, because the npm launcher on Windows needs bash and GitHub Desktop's bundled
  Git has none. Keep the hook in step with those two scripts. `.gitattributes` keeps `.husky/*`
  at LF line endings, which `sh` needs. `npm install`
  installs it through the `prepare` script (it sets `core.hooksPath` to `.husky/_`). Without a
  `.git` folder, as on Vercel, `prepare` skips quietly. The hook doesn't run `build`, so run
  `npm run build` by hand before handing work back.
- `npm run test:e2e` runs the Playwright smoke suite (`e2e/smoke.spec.ts`, M4·17) and the axe
  accessibility scans (`e2e/a11y.spec.ts`, M4·18; any WCAG A/AA violation fails) against a
  production build it starts itself. It's too slow for the pre-commit hook, so run it
  by hand before handing back any change to the page, its links, redirects or SEO. There is no
  CI; don't write docs or messages that assume it exists.
- A failing check blocks handing the work back. Never bypass a hook with `--no-verify`.

## Verification rule: code first, tests second
- Read the code that implements a change (component, lib function, config) and confirm it does
  what the task says. Then run the checks and tests.
- Green checks don't prove a feature works. If code and test disagree, find which one is wrong
  and fix it in the same piece of work.
- Report what you read and what passed, separately.

## Definition of done
Settled 2026-10-15, updated 2026-10-29. A change is done when all of these hold:
- [ ] `npm run lint`, `npm run typecheck` and `npm run build` pass.
- [ ] The code path the change touches has been read, not just the diff.
- [ ] Every doc the change affects is updated (see "Keeping the docs true").
- [ ] The matching `TC-` cases in `testing/test-cases.md` are added or updated, and automated in
      `e2e/` where they can be. `npm run test:e2e` passes.
- [ ] Visitor-facing wording is approved by the owner.
- [ ] The change is left uncommitted with a summary for the owner.

## Task tracking rules
- `docs/tasks.md` wording is agreed scope. Change **only** the status marker, the trailing
  `- blocked (<reason>)` marker, the current-task pointer and the count table.
- Never reword, renumber, split, merge or add entries. Work that maps to no entry gets flagged
  to the owner and logged as a gap in `PROJECT-GAPS.md`. Never add a task for it yourself.
  (Settled 2026-10-29: the owner replaced the whole list for the pivot. Only the owner does that.)
- The current-task pointer only moves forward. Reviewing or fixing older tasks never moves it back.
  "Start M<x> task <y>" moves it there directly.
- Update the status as soon as the work is done, and recount the table in the same edit.
- No `- reported` marker is used: there's no one to report to.

## Scope and content rules
Settled 2026-10-29 unless stated.
- **The site is a personal portfolio for permanent hiring and freelance enquiries**, as requested
  on 2026-12-15. The homepage uses plain language and keeps each role's technology list expandable. Skills are always visible (2026-12-16).
- **Facts come only from `docs/sources/SOURCES-OVERVIEW.md` → "Publishable facts".** If a fact
  isn't there, it doesn't go on the site until the owner adds it.
- **Never publish** anything confidential to an employer or client, the employment gap, CGPA, or
  anything marked private in the resume context. This repository is public, so the same goes for
  docs, tests and code comments: describe what is withheld by category, never by name.
- **No invented proof** (settled 2026-10-15, still holds): no testimonials, logos, ratings or
  skill bars.
- **Employer work stays general** (settled 2026-12-17). Every job is covered by an NDA. The
  experience section gives the role, dates, kind of work and common tools. It never describes a
  product, its features, architecture, hosting, vendors, clients, users, past problems or figures,
  even rounded or indirectly. The only published figure is the owner's own "2+ years". Details
  belong in the resume. Replaces the 2026-10-29 rule that allowed rounded figures.
- **Name organizations only in the experience section** (settled 2026-10-29). The hero, about,
  project, contact and SEO text describe the work, not who it was for: no employer, client or
  platform names there.
- **No stock imagery.** The graphic design section uses original AI-assisted artwork for
  fictional briefs, as requested by the owner on 2026-12-15.
- **Contact is links only:** email, phone, LinkedIn, GitHub. No contact form. No resume PDF.
- **Social links:** LinkedIn and GitHub are the URLs in "Publishable facts" (the owner supplied
  them 2026-10-29). Replaces the 2026-10-15 rule "no social links until confirmed". Each link is
  opened once before launch (M4·20). The same URLs go into `sameAs`.
- The personal app listings and their live URLs were removed at the owner’s request on
  2026-12-15.
- Content lives in typed constants in `src/lib/*.ts`, not JSON, MDX or a CMS.
- `SITE.updated` (YYYY-MM-DD) changes only when the copy or the content changes meaningfully. It
  feeds the sitemap `lastmod`.
- Settled 2026-10-15, still holds: **plain, human wording everywhere.** Copy follows the "Voice
  and wording" section of `docs/ui-standards.md` (written in task M1·3). Titles, descriptions and
  keywords use only the owner-approved search terms. Any new visitor-facing text, including SEO
  text, needs the owner's approval of its wording before the task is done.
- Settled 2026-10-15, still holds: one site and one set of facts. No audience-switching env
  flags. `FOR_RECRUITERS` doesn't come back.

## Domain model rules
- **Profile**: identity, headline, location, contact links, summary.
- **Experience**: one job (company, title, dates, location, bullets, tech). Newest first.
- **Sample project**: name, type, summary, problem, engineering decision, tech and an optional live link.
- **Design concept**: title, medium, description, image and alternative text.
- **Skill group**: a category and its skills; "Familiar with" is a group and is labelled so.
- **Education**: one qualification.
- The words "enquiry", "case study", "demo", "provenance", "samples", "developer page" and "work"
  belong to old sites. Their routes are 308 redirects in `next.config.ts`; don't reuse the names
  for new content.
- The games are not part of this site: no footer link, and `/arcade`, `/arcade/:slug` and
  `/library` are 404s. Recorded 2026-12-16 to match the code.

## Architecture rules
- One Next.js 15 App Router app at the repo root. TypeScript `strict`. Path alias `@/*` → `src/*`.
- Settled 2026-10-29: **the site is fully static.** Every route prerenders. No API
  routes, middleware, database or server-side secrets. Don't add a route handler, a server
  action or a database without the owner deciding it.
- `src/app/`: routes. `src/components/<area>/`: one component per file, with a sibling
  `*.module.css` (`site/` for the shell, `portfolio/` for sections, `ui/` for shared pieces).
  `src/lib/`: content constants and helpers.
- Pages are server components by default. Client components only where interaction needs it
  (theme switch, mobile menu, nav spy, local time), kept small.
- Redirects live in `next.config.ts`, never only in the Vercel dashboard. A redirect points at
  the final destination (one hop).
- **Canonical host is `https://www.gautamgoklani.com`** (`SITE.url`). The apex → www redirect in
  `next.config.ts` and the Vercel domain setting must point the same way. Changing one without
  the other caused a live redirect loop (commit `c701ba4`).
- Runtime images are unoptimised (`images.unoptimized: true`). Only `/public` images are used.
  Every image has explicit width and height.
- Settled 2026-10-15: production runs on **Vercel** (`vercel.json`, region `iad1`). Cloudflare
  Workers, edge isolates and a "10ms CPU budget" don't apply here, so don't justify code with them.

## Security rules
- Secrets only from env. `.env.example` lists names only. No hardcoded analytics IDs as fallbacks.
- Security headers are set in `vercel.json`. Don't remove them.
- External links open in a new tab with `rel="noopener noreferrer"`.
- The phone number and email are published on purpose (settled 2026-10-29). Nothing else from
  the private resume context is.

## Frontend rules
- Settled 2026-10-15, still holds: **the code is the design.** There's no Figma file.
- Settled 2026-12-15: the owner requested a redesign from scratch. The current portfolio uses
  the design and section order in `docs/ui-standards.md`.
- No component hardcodes a colour. (The OG image in `src/app/opengraph-image.tsx` is the one
  exception: its renderer can't read CSS variables, so it mirrors four token values.)
- Light and dark themes: both must work. The theme script stays a blocking inline script.
- Settled 2026-10-15: smallest supported width **320px**, with no horizontal scroll.
- Accessibility target is WCAG 2.2 AA. Respect `prefers-reduced-motion`. Content is readable
  with JavaScript off.

## Markdown / docs rules
- Don't create new Markdown files unless asked. Put durable facts in the doc that owns them (the
  docs map above).
- Status lists hold status, not narrative.
- When a rule changes, edit it in place with the new settled date. Don't stack contradicting rules.
- Code comments in this repo explain *why*. Match that density when you edit nearby code.
- Never copy private content from `docs/sources/resume-context.md` into a tracked file.

## Keeping the docs true

### Update triggers: change X, update Y in the same change
| When you change… | Also update… |
|---|---|
| A task's state | `tasks.md` status marker + count table |
| A rule or decision from the owner | This rulebook as a dated settled rule; `sources/SOURCES-OVERVIEW.md` final position |
| A fact the site may publish | `sources/SOURCES-OVERVIEW.md` "Publishable facts" first, then the content constant |
| A section, route or flow | `user-flow.md`, `architecture.md` routes table, `README.md` routes table |
| A redirect | `next.config.ts` only, plus `test-cases.md` (TC-REDIR) |
| An env var, service or account | `.env.example`, `README.md` env table, `runbooks/local-setup.md` / `deploy.md`, `credentials.md` |
| A check, hook or CI step | "Checks" above, `runbooks/local-setup.md` |
| A new or changed page or section | `ui-standards.md` patterns reused, `test-cases.md`, `checklists/new-page.md` ticked |
| A bug fix | A regression test in `e2e/` + a `TC-` case; add it to the regression suite if P1 |
| A new shared UI pattern | `ui-standards.md` pattern table |
| A release | `testing/regression-suite.md` run log |
| Something found that doesn't match the plan | New `GAP-n` in `PROJECT-GAPS.md` (never a new task) |
| A gap closes | Delete the entry; move its substance into code comments or the owning doc |

### Session start checklist (for agents)
1. Read this file.
2. Read the current task in `tasks.md` and any blocked marker on it.
3. Skim the headline in `PROJECT-GAPS.md`.
4. Run `git status` and note any changes that are not yours before touching anything.

### Refresh audit (monthly or before a significant release)
- Re-run the verification pass in `DOCS-REFERENCE.md` §7.
- Compare each `[x]` task with the code (code first, tests second).
- Compare `architecture.md` (routes, rendering, integrations) with the code.
- Compare the runbooks with `package.json` and `.env.example`.
- Compare the site's text with "Publishable facts".
- Log every mismatch as a gap with kind `doc-overclaims` or `doc-understates`. Fix the ones
  the owner approves.
