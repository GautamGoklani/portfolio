# Task List — gautamgoklani.com

Legend: `[ ]` not started · `[partial]` started, not complete · `[x]` done ·
trailing `- blocked (<reason>)` = stuck on something outside the code.

Entry format: `[status] - **<n>\. <title>** - blocked (<reason>)`

**Current task:** [Milestone 4 · 20\. Launch the developer portfolio](#current-task)

The current task only moves forward. Reviewing or fixing older tasks never moves it back.
"Start Milestone X task Y" moves it there directly. Wording below is agreed scope (2026-10-29):
change only the status, the blocked marker, the pointer and the count table. Rules in
`docs/CLAUDE.md` → "Task tracking rules".

**The goal of this list** (owner, 2026-10-29): turn the site from a freelancer selling services
into a normal developer portfolio, built from the resume context, and redesign everything from
scratch. The facts the site may use are in `docs/sources/SOURCES-OVERVIEW.md` → "Publishable
facts". This list replaces the 2026-10-15 list, which was written for the freelancer site.

Applies to every task that changes what a visitor sees:
* The owner approves the final wording before the task is marked `[x]`. The copy is their voice.
* Only publishable facts. No invented numbers, testimonials, logos or outcomes.
* Checked at 320px, tablet and desktop, in light and dark, with reduced motion on.

# Milestone 1 — Groundwork
*Done when: checks run before every commit, the Node version is pinned, and the page structure,
voice and content are agreed and written as typed constants.*

---

[partial] - **1\. Add a pre-commit hook that runs lint and typecheck** - blocked (needs one test commit on the owner's Windows machine, TC-HYG-003)

Platform: tooling (`package.json`, hook config)

Details:
* A hook that runs `npm run lint` and `npm run typecheck` on every commit and blocks the commit
  on failure.
* Works on Windows (the owner's machine) as well as POSIX.
* The hook installs itself on `npm install`, so a fresh clone gets it.
* Update "Checks" in `docs/CLAUDE.md` and `docs/runbooks/local-setup.md`.

Deliverable: a commit with a lint error is refused locally; a clean commit goes through.

---

[x] - **2\. Pin the Node version**

Platform: `package.json`, `.nvmrc`, Vercel project settings

Details:
* The owner picks one Node version (the owner's machine runs 22.12.0).
* Add `engines.node` to `package.json` and a matching `.nvmrc`.
* The owner sets the same major version in the Vercel project settings.
* Update the prerequisites in `docs/runbooks/local-setup.md`.

Deliverable: `package.json` and `.nvmrc` name the same version; `npm install` and
`npm run build` pass on it.

---

[partial] - **3\. Agree the page structure, voice and search terms** - blocked (owner checking the draft search terms in Google)

Platform: `docs/ui-standards.md`, `docs/user-flow.md`

Details:
* Agree the sections and their order. Starting proposal: hero, about, experience, projects,
  skills, education, contact. Agree the header nav labels and whether anything lives on its own
  route (default: one page, plus the 404).
* Write a "Voice and wording" section in `docs/ui-standards.md`: plain words, short sentences,
  first person, specific over clever. Name the patterns to avoid: chained em dashes, "not X,
  but Y" setups, stacked adjectives, rhetorical questions, headings that announce instead of
  saying, resume buzzwords ("spearheaded", "leveraged").
* Draft 10–15 phrases a recruiter would type to find this person (e.g. "full stack developer
  Rajkot", "React Node.js developer India"). Check each with Google autocomplete or Search
  Console data, not guesses. The owner picks the final list.
* Write a low-detail wireframe of the page (text boxes, not pixels) into `docs/ui-standards.md`.

Deliverable: the section list, nav, wireframe and voice guide are in `docs/ui-standards.md`,
the flow in `docs/user-flow.md` matches, and the owner has approved them and the search-term
list.

---

[x] - **4\. Write the site content as typed constants**

Platform: `src/lib/` (new content files, e.g. `profile.ts`, `experience.ts`, `projects.ts`,
`skills.ts`, `education.ts`)

Details:
* Typed constants for identity and contact links, the summary, the three jobs, the two personal
  projects, the skills table and education, taken from "Publishable facts" only.
* Job bullets rewritten for a web page in the task 3 voice: shorter than the resume, first person.
* Each project has a `liveUrl` only after it has been opened and it resolves.
* New files only. The old content files stay until task 14 removes them, so the build passes.

Deliverable: the content files compile, nothing in them is outside "Publishable facts", and the
owner has approved the wording.

---

# Milestone 2 — Build the developer portfolio
*Done when: the new one-page portfolio renders from the task 4 content in a design built from
scratch, and works at every supported width, in both themes and with reduced motion.*

---

[x] - **5\. Build the new design system**

Platform: `src/app/globals.css`, `src/app/layout.tsx` (fonts), `src/components/ui/`

Details:
* Agree the visual direction with the owner first: type pairing, colour, spacing scale, how
  sections and cards look. Nothing of the old look is kept by default.
* Rewrite the tokens (colour, type scale, space, radius, motion) and the global classes from
  scratch, with light and dark themes.
* Build the shared primitives the sections need (section wrapper, heading, tag/chip, button or
  link styles, card), each with a sibling CSS Module.
* Write the new pattern table in `docs/ui-standards.md`.

Deliverable: the tokens, global classes and primitives exist and are documented in
`docs/ui-standards.md`; both themes pass AA contrast; lint, typecheck and build pass.

---

[x] - **6\. Build the site shell: header, footer, theme toggle and 404**

Platform: `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/layout/`,
`src/app/not-found.tsx`

Details:
* Header with the task 3 nav (in-page anchors) and a small-screen menu; skip link; theme toggle
  with the blocking theme script kept.
* Footer: name, contact links, a line on how the site is built. No repeated link lists.
* 404: one plain sentence and a link home.
* `page.tsx` switches to the new composition and renders only new sections from here on. The
  old section components stay in the tree, unused, until task 14 deletes them.

Deliverable: the shell renders in both themes at 320px and desktop, keyboard and screen-reader
usable; the owner has approved the wording.

---

[x] - **7\. Build the hero and about sections**

Platform: `src/components/home/` (new files), content from task 4

Details:
* Hero: name, role, location, a one-line summary, and the two main actions (see projects, get
  in touch).
* About: a short first-person paragraph about who you are and how you work.
* No counters, badges or animated tickers.

Deliverable: both sections render from the content constants and match the design system; the
owner has approved the wording.

---

[x] - **8\. Build the experience section**

Platform: `src/components/home/` (new files), content from task 4

Details:
* The three jobs, newest first: title, company, dates, location, a few bullets, the main tech.
* Dates are readable and machine-readable (`<time>`).
* The experience bullets never describe anything confidential to an employer.

Deliverable: the section renders all three jobs from the constants at every width; the owner
has approved the wording.

---

[x] - **9\. Build the projects section**

Platform: `src/components/home/` (new files), content from task 4

Details:
* One card per personal project: name, one-line description, stack, what to look at, a live
  link that opens in a new tab and says so.
* One card style. No stock images; a screenshot only if the owner provides one.
* What the visitor sees about the Render cold start follows the GAP-13 decision.

Deliverable: both projects render with working links; the owner has approved the wording.

---

[x] - **10\. Build the skills and education sections**

Platform: `src/components/home/` (new files), content from task 4

Details:
* Skills grouped as in the resume table. The "Familiar with" group is labelled as such.
* No skill bars, percentages or ratings.
* Education: both qualifications with institution and years.

Deliverable: both sections render from the constants; the owner has approved the wording.

---

[x] - **11\. Build the contact section**

Platform: `src/components/home/` (new file), content from task 4

Details:
* Links only: `mailto:` email, `tel:` phone, LinkedIn and GitHub (new tab, `rel="noopener"`).
* One plain line inviting contact, and the open-to-relocation/remote fact.
* No form.

Deliverable: every link opens the right target on desktop and mobile; the owner has approved
the wording.

---

[x] - **12\. Check the whole page across widths, themes and motion**

Platform: whole site

Details:
* Go through the page at 320px, 375px, tablet and desktop, in light and dark, with reduced
  motion on and with JavaScript off.
* Keyboard only: skip link, nav, every link reachable, visible focus.
* Fix what fails, or log it as a gap if it's outside the milestone.

Deliverable: the `TC-UI` and `TC-HOME` cases in `testing/test-cases.md` pass by hand, with the
results in the hand-back summary.

---

# Milestone 3 — Remove the freelancer site
*Done when: nothing from the freelancer site is left in the code, the old URLs redirect, the
backend services are gone, and the SEO and README describe the developer portfolio.*

---

[x] - **13\. Export old enquiries, then remove the contact form, admin and backend services**

Platform: `src/app/api/`, `src/app/admin/`, `src/middleware.ts`, `src/lib/` (mongodb, email,
validations, admin-auth, contact-options), `package.json`, `.env.example`, `next.config.ts`

Details:
* The owner exports the `contacts` collection from the production database first and keeps it
  outside the repo (`runbooks/database.md` → "Decommission").
* Delete the contact API, admin pages and API, middleware and their lib files. Remove the
  `mongodb` and `zod` dependencies if nothing else uses them.
* Remove the MongoDB, Resend and admin env vars from `.env.example`. The owner removes them from
  Vercel.
* Update the "Not a static export" comment in `next.config.ts`.
* Remove `/admin` and `/api` rules from `robots.ts` only if nothing remains under them.
* This removes the code behind GAP-2, 6, 7, 8 and 9: delete those gaps in the same change.
* Update the rulebook, `architecture.md`, runbooks and checklists for a site with no backend.

Deliverable: `grep -rn "mongodb\|resend\|admin_session" src` finds nothing; the export exists;
`/admin` and `/api/contact` return 404; lint, typecheck and build pass.

---

[x] - **14\. Remove the old content, demos and case studies, and redirect their URLs**

Platform: `src/components/home/` (old sections), `src/components/demos/`, `src/components/work/`,
`src/app/work/`, `src/lib/` (work, services, faq, brands, career, markets, keywords, site
leftovers), `next.config.ts`

Details:
* Delete the old sections (Intro, Work, Services, Engineering, Process, About, FAQ, Contact),
  the demos, the work pages and their lib files.
* 308 redirects: `/work` and `/work/:slug` → `/#projects`. Point the existing `/samples`,
  `/arcade`, `/services` and `/developer` redirects at the new sections, so no chain is longer
  than one hop.
* This removes the code behind GAP-11: delete it in the same change.

Deliverable: no freelancer copy remains (`grep -rni "freelance\|paypal\|brand design" src`
finds nothing intended for visitors); each old URL redirects in one hop; lint, typecheck and
build pass.

---

[partial] - **15\. Rewrite the SEO and the generated assets for the developer portfolio** - blocked (owner checking the draft search terms; Rich Results test needs the live URL)

Platform: `src/lib/site.ts`, `src/lib/seo.ts`, `src/lib/structured-data.ts`, `src/app/sitemap.ts`,
`src/app/robots.ts`, `src/app/llms.txt/route.ts`, `src/app/opengraph-image.tsx`,
`src/lib/og-card.tsx`, `src/app/manifest.ts`

Details:
* Title and description from the task 3 search terms; title under ~60 characters, description
  under ~160.
* Person JSON-LD with `jobTitle`, `address` (Rajkot), `sameAs` LinkedIn and GitHub, `knowsAbout`
  from the skills; no `ProfessionalService` or `FAQPage`.
* Sitemap lists `/` only; `/llms.txt` and the OG card describe the developer portfolio.
* Bump `SITE.updated`. `SITE.url` and the apex → www redirect don't change.

Deliverable: every title and description uses the agreed terms within the limits; the JSON-LD
passes Google's Rich Results test; `/sitemap.xml`, `/robots.txt`, `/llms.txt` and the OG image
build; lint, typecheck and build pass.

---

[x] - **16\. Rewrite the README for the developer portfolio**

Platform: `README.md`

Details:
* What the site is, how it's built, the content files, routes, scripts and env vars (only the
  ones left).
* Remove the freelancer rationale, the provenance rule and the contact/admin sections.

Deliverable: every command, path and env var in the README exists in the repo.

---

# Milestone 4 — Tests and launch
*Done when: the critical journeys and accessibility are checked automatically, the page meets
the performance budget, and the new site is live on www.gautamgoklani.com.*

---

[x] - **17\. Add Playwright smoke tests**

Platform: tooling + whole site

Details:
* Journeys: home renders every section, each nav anchor scrolls to its section, every external
  link has the right `href`, an old URL redirects in one hop, the 404 page renders.
* Runs at 320px and desktop width, in light and dark theme.
* Add `npm run test:e2e`.

Deliverable: the suite passes locally against `npm run build && npm start`;
`testing/regression-suite.md` smoke cases name their spec.

---

[x] - **18\. Add automated accessibility checks**

Platform: tooling (Playwright + axe)

Details:
* axe scan of `/` and the 404 page, in light and dark.
* Fails on any WCAG 2.2 A/AA violation.

Deliverable: the a11y spec passes; any remaining violation is fixed or logged as a gap.

---

[x] - **19\. Check the performance budget**

Platform: whole site

Details:
* Lighthouse (mobile) on a production build: LCP < 2.5s, CLS < 0.1, total blocking time low;
  Performance, Accessibility, Best Practices and SEO scores recorded.
* Fix regressions inside the code (fonts, images, client JavaScript), or log them as gaps.

Deliverable: the scores and Web Vitals are recorded in the hand-back summary and meet the
budget.

---

<a id="current-task"></a>
[ ] - **20\. Launch the developer portfolio**

Platform: Vercel, Google Search Console, the owner's resume and profiles

Details:
* Run `checklists/release.md`, including the full regression suite.
* Open every public link once (LinkedIn, GitHub, both project URLs) and confirm each resolves.
* After the owner deploys: smoke suite on production; resubmit the sitemap in Search Console.
* The owner decides GAP-12 (the resume's portfolio link and the old Render site).

Deliverable: www.gautamgoklani.com serves the developer portfolio, the smoke suite passes on
production, and the run is logged in `testing/regression-suite.md`.

---

## Task count by status
| Milestone | Not started | Partial | Blocked | Done | Total |
|---|---|---|---|---|---|
| 1 — Groundwork | 0 | 0 | 2 | 2 | 4 |
| 2 — Build the developer portfolio | 0 | 0 | 0 | 8 | 8 |
| 3 — Remove the freelancer site | 0 | 0 | 1 | 3 | 4 |
| 4 — Tests and launch | 1 | 0 | 0 | 3 | 4 |
| **All** | **1** | **0** | **3** | **16** | **20** |
