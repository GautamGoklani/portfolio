# Architecture — gautamgoklani.com

Written 2026-10-15, rewritten 2026-10-29 for the developer portfolio. Describes the code as it is.
The freelancer site it replaced (contact form, MongoDB, Resend, `/admin`, case studies) was removed
on 2026-10-29 in tasks M3·13–14; git history has it.

## System context
```
                     ┌──────────────── Vercel (static, CDN) ────────────────┐
 Visitor ──HTTPS──▶  │ gautamgoklani.com ──308──▶ www.gautamgoklani.com     │
 (recruiter,         │ prerendered HTML: /, 404, OG image, sitemap,         │
  hiring manager)    │ robots, manifest, llms.txt                           │
                     │ 308 redirects for every old freelancer URL           │
                     └──────────────────────────────────────────────────────┘
 Visitor clicks out ──▶ mailto: / tel: / LinkedIn / GitHub
 Browser ──▶ Vercel Analytics + Speed Insights; GTM/GA4 only when the env IDs are set
```
No database, no API routes, no middleware, no server-side secrets.

## The app
| Part | Stack | Responsibility |
|---|---|---|
| Site | Next.js 15 App Router, React 19, TypeScript strict, CSS Modules | One page plus generated assets, all prerendered |
| Content | Typed constants: `src/lib/profile.ts` (`PROFILE`, `PRINCIPLES`, `HIGHLIGHTS`, `OPEN_TO`, `CONTACT`), `experience.ts`, `projects.ts`, `design.ts`, `skills.ts`, `education.ts`, `nav.ts`; helper `dates.ts` | Profile, experience, graphic design, skills, education. Facts limited to `sources/SOURCES-OVERVIEW.md` → "Publishable facts" |
| Design | Tokens + global classes in `src/app/globals.css`, primitives in `src/components/ui/` | Visual system in `docs/ui-standards.md` |
| Page | `src/app/page.tsx` → `src/components/site/` (header, footer, theme script and switch, menu, nav spy, clock) and `src/components/portfolio/` (one file per section) | Built in M2·6–M2·11 |
| SEO | `src/lib/site.ts` (title, description, canonical origin), `seo.ts` (keywords, Search Console token, `buildMetadata` for every subpage's title and share card), `structured-data.ts` (Person, WebSite) | Rewritten in M3·15 |
| Hosting | Vercel (`vercel.json`: framework nextjs, region `iad1`, security headers) | Build, CDN |

## Routes
| Route | Rendering | Notes |
|---|---|---|
| `/` | Static | Hero, projects, experience, about, skills, education, graphic design, contact (`src/app/page.tsx`). WebSite JSON-LD here, Person JSON-LD in the layout |
| 404 | Static | `src/app/not-found.tsx`, new design |
| `/projects/[slug]` | Static | Sample project pages generated from `projects.ts` |
| `/design`, `/design/[slug]` | Static | Visual index and collection pages generated from the gallery data |
| `/for-agents`, `/for-agents/design`, `/portfolio.json` | Static | Public profile and design inventory in HTML and JSON |
| `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/llms.txt` | Static | Derived from the content constants and `SITE` |
| Old URLs | 308 | `/work`, `/work/*`, `/samples`, `/samples/*` → `/#experience`; `/services`, `/services/*` → `/`; `/developer` → `/#experience`; `/projects/rove-shop`, `/projects/tallydesk`, `/projects/nook` → `/#projects`; `/projects/aavara-retreat` → `/projects/maison-solea`. One hop each (`next.config.ts`) |
| `/arcade`, `/arcade/:slug` | 404 | Retired; the footer no longer links to the games |
| `/admin`, `/api/*` | 404 | Removed in M3·13; deliberately not redirected |

## Integrations
| Service | Used for | Env | Failure behaviour |
|---|---|---|---|
| Vercel Analytics, Speed Insights | Traffic + Web Vitals | `VERCEL` (set by Vercel at build) | Rendered only in Vercel builds; elsewhere their scripts would 404 |
| Google Tag Manager / GA4 | Analytics | `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Unset → no tags |
| Google Search Console | Ownership verification | `GOOGLE_SITE_VERIFICATION` | Unset → no meta tag |
| Fonts via `next/font` | Inter (body), Nunito (display) | — | Self-hosted at build; no runtime request. The share card uses `src/app/og-nunito-900.ttf`, a static subset, because its renderer can't read WOFF2 or variable fonts |

# Decisions
| Date | Decision | Rejected | Reason |
|---|---|---|---|
| Before 2026-10 (README) | Content in typed TS constants | JSON / MDX / CMS | A missing field is a build error; text ships in server HTML |
| Before 2026-10 (code) | `images.unoptimized: true` | Runtime image optimiser | Only `/public` images; served straight from the CDN |
| `c701ba4` | Canonical host is `www` | Apex canonical | The Vercel domain layer redirects apex → www; the opposite rule in code caused a redirect loop |
| 2026-10-15 | Production is Vercel | Cloudflare Workers (stale comments) | Owner confirmed |
| 2026-10-29 | Developer portfolio for recruiters | Freelancer services site for clients and recruiters | Owner's positioning changed to full-time engineer |
| 2026-10-29 | Keep Next.js 15 on Vercel, fully static | Astro; Vite + React SPA | Next.js is on the resume, so the site is proof of it; keeps the domain, redirects, sitemap and OG images; an SPA is worse for SEO |
| 2026-10-29 | Contact by links only | Keep form + admin; form that only emails | A portfolio needs no inbox; removes the database, email service, admin auth and their risks |
| 2026-10-29 | Remove old content and 308 its URLs | Keep the demos as experiments | One clear story; redirects keep old links and search results working |
| 2026-10-29 | Redesign from scratch, direction C "Swiss bold" | Editorial serif; dark "midnight engineer" | Owner picked it from three mockups |
| 2026-12-17 | Employer work described only in general terms | Rounded figures and indirect product descriptions (2026-10-29) | Every job is covered by an NDA and the site is public |
| 2026-10-29 | Keep the default Next.js output, not `output: 'export'` | Static export | Every route is static either way; the default keeps generated routes and redirects working on Vercel without a second hosting mode |
