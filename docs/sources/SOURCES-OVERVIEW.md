# Sources — Overview
Condensed record of the owner's decisions and source documents for the site. Rephrased for
brevity; no decision, fact or open item is changed or dropped. Where a decision was reversed,
both positions are kept with the reason.

Sources:
- `docs/sources/resume-context.md`: the owner's full resume context. **Git-ignored**: it holds
  the phone number and private notes. Never copy private notes from it into tracked files.
- The owner's chat decisions, dated below.

## Final agreed position
Settled 2026-10-29 unless stated.
- **The site addresses permanent hiring and freelance enquiries.** The owner updated the
  audience and positioning on 2026-12-15. Target role: full-stack software engineer (React + Node.js); alternates are
  frontend engineer, MERN/PERN developer, SDE-1/SDE-2.
- **Redesigned from scratch**: new structure, new visual system, new copy. Nothing of the old
  design is kept by default.
- **Stack stays**: Next.js 15 App Router, TypeScript, on Vercel, canonical
  `https://www.gautamgoklani.com`. The site becomes fully static. (Agent suggested; the owner chose
  it over Astro and a Vite SPA because Next.js is on the resume, so the site doubles as proof.)
- **Contact is links only**: email, phone, LinkedIn, GitHub. No contact form. MongoDB, Resend,
  `/admin` and every API route are removed (done 2026-10-29, M3·13). There were no enquiries to
  export (owner checked, 2026-10-29).
- **All freelancer-site code is removed**, not kept alongside (owner, 2026-10-29; done in
  M3·13–14).
- **Old freelancer content is removed**: the six concept case studies and four demos under
  `/work`, services, process, FAQ, pricing and payment terms, and the brand-design positioning.
  Their URLs get 308 redirects so links and search results don't 404.
- **No resume PDF download** on the site (the owner didn't pick it).
- **Organization names appear only in the experience section.** The hero, about and other
  narrative or SEO text name no employer, client or platform (owner, 2026-10-29, on the first
  about-section draft).
- **Remove the two personal app listings.** Settled 2026-12-15 at the owner's request.
- **Site content decisions** (owner, 2026-12-16): the location shown is "Gujarat, India"; mobile app development is offered
  and its skills are listed; three sample software projects are shown with their tech. Their live
  sites are linked since 2026-12-18, when they were hosted and the hotel project took its live
  site's name, Maison Solea. Their code isn't linked.
- **Add a graphic design gallery.** Settled 2026-12-15 at the owner's request. It shows
  fictional briefs with AI-assisted artwork and credits them as concepts.
- **Employer work is described only in general terms** (owner, 2026-12-17). Each job is covered
  by an NDA, so the site gives the role, dates, kind of work and common tools. Product details,
  features and figures belong in the resume, which goes to individual employers. Replaces the
  2026-10-29 rule that allowed rounded figures and indirect descriptions.
- **Design: a full redesign**, requested 2026-12-15. The site leads with the role, followed by graphic design, experience, about, skills and education.
- **"Open to: full-time roles"** appears beside the hero (approved with the design).
- **Task list started fresh** around the rebuild. The old Milestones 1–3 were dropped; the
  pending pre-commit hook and test work carry over as new entries.
- **The full resume context lives git-ignored** in `docs/sources/resume-context.md`.

## Publishable facts
The site may state only these. Everything comes from the "Next resume" columns of the resume
context. Final wording still needs the owner's approval (rulebook, content rules).

| Topic | Publish | Never publish |
|---|---|---|
| Identity | Gautam Goklani · Full-stack software engineer · Gujarat, India · open to relocation and remote | — |
| Contact | Email `gautamgoklani136@gmail.com`, phone `+91-6355303062`, LinkedIn `https://www.linkedin.com/in/gautam-goklani-929346204/`, GitHub `https://github.com/GautamGoklani` | The old LinkedIn display text `linkedin.com/in/gautamgoklani` (it isn't the real URL) |
| Summary | "2+ years" of production experience; general full-stack skills | Exact length of experience, gaps between jobs, anything about an employer's product |
| Figures | 2+ years | Any figure about an employer's product, even rounded |
| Encircle Technologies (Jul 2026 – present, Rajkot) | Full-stack web development from requirements to release; working with stakeholders on requirements; REST APIs, relational data modelling, authentication, role-based access control, testing and deployment in general terms; React, TypeScript, Node.js, Express, PostgreSQL | Anything about the product, its features, architecture, vendors, hosting, clients, users or figures |
| AliteProjects (Dec 2025 – May 2026, Gujarat) | Responsive React interfaces from designs, reusable components, Playwright end-to-end tests in CI, Node.js/Express REST APIs and third-party integrations (unnamed), work across several projects (no count); React, Node.js, Express, Playwright | Anything about the product, its features, architecture, vendors, hosting, clients, users or figures; the reason for leaving |
| Vagaro Technologies (May 2024 – Nov 2025, Gujarat) | End-to-end feature work across React/TypeScript and C#/ASP.NET Core; an established production codebase with product, design and QA teams; ownership of enhancements to existing modules; reliable, stateful interfaces — all in general terms; React, TypeScript, C#, ASP.NET Core | Anything about the product, its features, architecture, vendors, hosting, clients, users or figures |
| Skills | The "Next resume" skills table, including the "Familiar with" row (labelled as such), plus a "Mobile" group (React Native, Flutter, Android with Kotlin and Java, progressive web apps) confirmed by the owner 2026-12-16, plus a "Product and process" group (product thinking, user workflow design, requirement gathering, client communication, end-to-end ownership, Agile / Scrum), added by the owner 2026-10-29 and backed by the resume | Any vendor or SDK covered by an NDA |
| Software projects | Three sample projects for fictional businesses: Saffron Courtyard, Maison Solea and FORGE Athletics. Live at `https://saffron.gautamgoklani.com`, `https://maison-solea.gautamgoklani.com` and `https://forge.gautamgoklani.com`. Stack from their repos: React, TypeScript, Tailwind CSS, Hono, PostgreSQL, Drizzle ORM, Playwright | Client or live-usage claims |
| Graphic design | Eight fictional briefs with AI-assisted artwork across apparel, eyewear, packaging, editorial design, wayfinding, events, publication design and music. | Client, production or event claims |
| Education | B.Tech Computer Engineering, R.K. University, Rajkot, 2021–2024; Diploma in Computer Engineering, Government Polytechnic, Jamnagar, 2018–2021 | CGPA |

Defaults the agent picked (2026-10-29), the owner may change them:
- The two personal projects shown are 6.2 and 6.3. 6.1 (the Render portfolio) is left out
  because this site replaces it.
- No repository links on project cards, matching the resume ("Repo links: not adding for now").

## Timeline
### 1. Freelancer site rebuild — owner, before 2026-10
One site for hiring managers and business clients (the `FOR_RECRUITERS` flag removed), concept
case studies with `provenance`, contact form with MongoDB + Resend + admin inbox. Recorded in
`README.md` and code comments.

### 2. Docs generated — owner, 2026-10-15
Rulebook, task list (M1 Hygiene, M2 Test foundation, M3 Human touch and plain SEO), gaps,
runbooks. M1·1–3 done.

### 3. Pivot to a developer portfolio — owner, 2026-10-29
**Reversed:** "one site for both hiring managers and business clients" (2026-10-15). Reason: the
owner is now positioning as a full-time engineer, not a freelancer. Decisions as in "Final
agreed position" above. Superseded with it: the services/pricing/payment rules, the contact
form, the admin inbox, and Milestone 3's freelancer copy work.

**Changed:** "No social links until the URL is confirmed" (2026-10-15). The owner supplied the
LinkedIn and GitHub URLs in the resume context and chose to publish them, which counts as
confirmation. They're still opened once before launch (task M4·20).

## Open questions to the owner
- Should the resume's portfolio link move from `https://my-portfolio-1-ce14.onrender.com/` to
  `https://www.gautamgoklani.com`, and what happens to the Render site (GAP-12)?
- How does the finance app update in real time (GAP-14)?
