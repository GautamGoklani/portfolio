# Test Cases — gautamgoklani.com

Rewritten 2026-10-29 for the developer portfolio. Each case names its task.

ID format: `TC-<AREA>-<nnn>` (never reused). Priority: P1 must pass to release · P2 should
pass · P3 nice to have. Type: Functional · Negative · Boundary · UI · A11y · Responsive ·
Security · Performance · Content. Automated: test file path, or `manual`.

The old freelancer cases (contact validation, admin auth, contact API, admin list) were
dropped: that code is being deleted in M3·13 and gets no new tests.

## Tooling and groundwork — tasks M1·1, M1·2

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-HYG-001 | A commit with a lint error is refused | Fresh clone, `npm install` | 1. Add an unused variable 2. `git commit` | Commit refused; lint output shown | P1 | Negative | manual |
| TC-HYG-002 | A clean commit goes through | As above | Commit a valid change | Commit succeeds after lint + typecheck | P1 | Functional | manual |
| TC-HYG-003 | The hook works on Windows | Owner's Windows machine | Repeat TC-HYG-001 | Same result as on POSIX | P2 | Functional | manual |
| TC-HYG-004 | The pinned Node version builds | Node at the pinned version | `npm install`, `npm run build` | Both pass; `package.json` `engines.node` and `.nvmrc` match | P2 | Functional | manual |

## Structure and content — tasks M1·3, M1·4

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-CONTENT-001 | Every published fact is in "Publishable facts" | M1·4 done | Compare each content constant with `sources/SOURCES-OVERVIEW.md` | No fact outside the table | P1 | Content | manual |
| TC-CONTENT-002 | Never-publish items are absent | — | Compare the site text with the "Never publish" column in `sources/SOURCES-OVERVIEW.md` | No match | P1 | Security | manual |
| TC-CONTENT-006 | Confidential work details are absent | — | Read the experience text on `/`, `/for-agents`, `/llms.txt` and `/portfolio.json` | Only general work and common tools; no figures or product details | P1 | Security | `e2e/smoke.spec.ts` |
| TC-CONTENT-003 | No employer product figures | — | Read the site text | The only published work figure is "2+ years" | P1 | Content | `e2e/smoke.spec.ts` |
| TC-CONTENT-005 | Organizations are named only in experience | M1·4 done | `grep -rniE "encircle|vagaro|aliteprojects" src/lib src/components` outside `experience.ts` | No visitor-facing match outside the experience section | P1 | Content | manual |
| TC-CONTENT-004 | Section order matches the agreed structure | M1·3 done | Compare `src/app/page.tsx` order with `ui-standards.md` "Page structure" | Same order and anchors | P2 | Content | manual |

## Design system and shell — tasks M2·5, M2·6

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-UI-001 | Both themes meet AA contrast | M2·5 done | Check text/background token pairs in light and dark | Every pair ≥ 4.5:1 (≥ 3:1 for large text and UI) | P1 | A11y | `e2e/a11y.spec.ts` (M4·18) |
| TC-UI-002 | Theme persists without a flash | Dark chosen | Reload `/` | First paint is dark, no light flash | P1 | UI | `e2e/smoke.spec.ts` |
| TC-UI-003 | No hardcoded colours in components | M2·5 done | `grep -rnE "#[0-9a-fA-F]{3,6}\|rgb\(" src/components` | No match | P2 | UI | manual |
| TC-UI-004 | Skip link reaches the main content | — | Tab once on `/`, press Enter | Focus moves to `<main>` | P1 | A11y | `e2e/smoke.spec.ts` |
| TC-UI-005 | Mobile menu opens, traps nothing, closes | 320px | Open the menu, tab through, press Escape | All links reachable; Escape closes; focus returns to the menu button | P1 | A11y | `e2e/smoke.spec.ts` |
| TC-UI-006 | 404 page | — | Open `/does-not-exist` | Status 404; one plain sentence; a link home | P1 | Functional | `e2e/smoke.spec.ts` |

## Homepage sections — tasks M2·7–M2·12

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-HOME-001 | Every section renders | — | Open `/` | Hero, projects, experience, about, skills, education, graphic design, contact headings visible in order | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-HOME-002 | Nav anchors scroll to sections | — | Click each nav link | URL hash changes; the section heading is in view | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-HOME-003 | Experience lists three jobs, newest first | — | Read the experience section | Encircle, AliteProjects, Vagaro, with dates in `<time>` | P1 | Content | `e2e/smoke.spec.ts` |
| TC-DESIGN-001 | Design collections | — | Open each collection from the gallery | Every labeled asset loads, the keyboard viewer works, and the gallery link returns to the library | P1 | Functional / accessibility | `e2e/smoke.spec.ts`, `e2e/a11y.spec.ts` |
| TC-HOME-012 | Technical skills are visible | — | Read the skills section | Every skill group shows without a click | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-HOME-013 | Hero says what I build and where I can work | — | Read the hero | The headline and "Open to relocation and remote work" are visible | P1 | Content | `e2e/smoke.spec.ts` |
| TC-HOME-014 | Projects link their live sites | — | Open each project from its card, then check "Visit site" on the card and the page | Both links go to that project's live URL in a new tab | P1 | Functional | `e2e/interactions.spec.ts` |
| TC-HOME-004 | Graphic design gallery | — | Open the graphic design section | Both pieces are named, their images load, and the concept label is visible | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-HOME-005 | "Familiar with" is labelled | — | Read the skills section | The group is labelled in words | P2 | Content | manual |
| TC-HOME-006 | Contact links | — | Inspect contact links | `mailto:gautamgoklani136@gmail.com`, `tel:+916355303062`, LinkedIn and GitHub URLs from "Publishable facts" | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-HOME-007 | No horizontal scroll at 320px | 320px viewport | Scroll the whole page | `document.documentElement.scrollWidth` ≤ 320 | P1 | Responsive | `e2e/smoke.spec.ts` |
| TC-HOME-008 | Tablet and desktop layouts | 768px, 1280px | Look at each section | No clipping or overlap | P2 | Responsive | manual |
| TC-HOME-009 | Reduced motion | `prefers-reduced-motion: reduce` | Load and scroll | No animation; all content visible | P1 | A11y | manual |
| TC-HOME-010 | JavaScript off | JS disabled | Load `/` | All content readable; links work | P2 | Functional | manual |
| TC-HOME-011 | Keyboard only | — | Tab through the whole page | Every link reachable in visual order with visible focus | P1 | A11y | manual |

## Removal and redirects — tasks M3·13, M3·14

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-REDIR-001 | Old work URLs redirect in one hop | M3·14 done | Request `/work` and `/work/analytics-dashboard` | One 308 to `/#experience` | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-REDIR-002 | Older site URLs redirect in one hop | M3·14 done | Request `/samples/vertex-saas`, `/services/uk`, `/developer`, `/projects/rove-shop`, `/projects/tallydesk`, `/projects/nook`, `/projects/aavara-retreat`, `/arcade`, `/arcade/x`, `/library` | One 308 each, to the final target; `/arcade`, `/arcade/x` and `/library` → 404 | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-REDIR-003 | Apex redirects to www without a loop | Production | Open `https://gautamgoklani.com` | One 308 to `https://www.gautamgoklani.com/` | P1 | Functional | manual |
| TC-REMOVE-001 | Admin and API are gone | M3·13 done | Request `/admin` and `POST /api/contact` | 404 for both | P1 | Security | `e2e/smoke.spec.ts` |
| TC-REMOVE-003 | No freelancer copy remains | M3·14 done | `grep -rni "freelance\|paypal\|brand design\|pricing" src` | No visitor-facing match | P1 | Content | manual |

## SEO and README — tasks M3·15, M3·16

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-SEO-001 | Title and description | M3·15 done | View source of `/` | Title < 60 chars, description < 160, both use the agreed terms | P1 | Content | `e2e/smoke.spec.ts` |
| TC-SEO-002 | Person JSON-LD is valid | M3·15 done | Run Google's Rich Results test on `/` | Person detected, no errors; `sameAs` holds LinkedIn and GitHub | P2 | Functional | manual |
| TC-SEO-005 | AI agent formats | — | Open the guide, text catalog and JSON endpoint | All formats expose the same public portfolio and artwork links | P1 | SEO / content | `e2e/smoke.spec.ts` |
| TC-SEO-003 | Generated files build | M3·15 done | Open `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/opengraph-image` | All 200; sitemap lists every public page; text describes the developer portfolio | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-SEO-004 | Canonical is www | — | View source of `/` | `<link rel="canonical" href="https://www.gautamgoklani.com">` | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-SEO-006 | Subpages have their own share card | — | View source of a project, design and agent page | `og:` and `twitter:` titles, URL and image belong to that page | P1 | Functional | `e2e/smoke.spec.ts` |
| TC-SEO-007 | One logo everywhere | — | Compare the header logo, the browser tab icon and `/favicon.ico` | Same rounded green GG mark; only two icon links, the first declared 48x48 | P2 | Functional | `e2e/smoke.spec.ts` |
| TC-DOC-001 | README matches the repo | M3·16 done | Check each command, path and env var in `README.md` | Each one exists | P2 | Content | manual |

## Accessibility, performance and launch — tasks M4·17–M4·20

| ID | Title | Preconditions | Steps | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|
| TC-A11Y-001 | axe: no A/AA violations on `/` | M4·18 done | Run the a11y spec, light and dark | Zero violations | P1 | A11y | `e2e/a11y.spec.ts` |
| TC-A11Y-002 | axe: no A/AA violations on the 404 | M4·18 done | As above, for the 404 | Zero violations | P2 | A11y | `e2e/a11y.spec.ts` |
| TC-PERF-001 | Mobile Lighthouse budget | Production build | Run Lighthouse (mobile) on `/` | LCP < 2.5s, CLS < 0.1; scores recorded | P1 | Performance | manual |
| TC-REL-001 | Every external link resolves | Before launch | Open LinkedIn and GitHub | Each loads the right page | P1 | Functional | manual |
| TC-REL-002 | Production smoke after deploy | After deploy | Run the smoke suite against production | All smoke cases pass | P1 | Functional | `e2e/smoke.spec.ts` |
