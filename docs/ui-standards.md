# UI Standards — gautamgoklani.com

Updated 2026-12-16 to match the current design.

## Visual system

- Nunito for display type and Inter for body text.
- Cream paper, deep green and orange in light mode, with dark green and pale gold in dark mode. The page, header and mobile menu share one paper texture.
- Heavy rounded headings (weight 950 for page titles), an orange stroke under each main section heading, simple rules, a sticky header and one monogram throughout the site and share graphics.
- The theme and sizing tokens live in `src/app/globals.css`. Section styles live with their components.
- Gallery visuals are fictional concept studies. The site identifies their AI-assisted imagery.
- Arrows: ↗ only for links that leave the site, → for links within it and ↓ for links down the same page.
- The hero pairs the introduction with two folders, one for hiring and one for projects. The hero, gallery and
  supporting collection assets stack on small screens. Motion respects the visitor’s reduced-motion setting.

## Page structure

| Section | Anchor | Content |
|---|---|---|
| Hero | `#top` | Name, role, what I build, availability and paths for both audiences |
| Software projects | `#projects` | Three sample projects with links to their pages and live sites |
| Experience | `#experience` | Role, dates, contributions and expandable technology lists |
| About | `#about` | First-person introduction and working principles |
| Skills | `#skills` | Plain-language summary and technology and process groups, always visible |
| Education | `#education` | Two qualifications |
| Graphic design | `#graphic-design` | Two featured briefs and a compact link to the full design library |
| Contact | `#contact` | Email, phone, LinkedIn and GitHub |

Collection pages show their artwork first, followed by the brief and design decisions. The full-size viewer supports keyboard arrows and Escape. The agent catalog lists the same assets in text form.

## Voice and wording
Settled 2026-10-29 (task M1·3, approved by the owner). This is the standard for every word
on the site, including titles, descriptions and alt text.

### The rules
1. **First person, plain words.** "I build…", not "Gautam is a passionate…". Write it the way
   you'd say it to a recruiter on a call.
2. **Short sentences.** One idea each. If a sentence needs a comma and a dash, split it.
3. **Specific over clever.** Name the thing: "responsive React interfaces", not "scalable
   solutions". For employer work, stop at the kind of work and the tools (NDA).
4. **Facts carry the weight.** Numbers only where the resume backs them. No adjectives doing
   the work numbers should do.
5. **Headings say what's there.** "Experience", "Projects". Not "Where I've made an impact".
6. **Sentence case** everywhere except names and product names.
7. **Links say where they go.** "Open live demo", "LinkedIn profile". Never "click here".

### Patterns to remove
| Pattern | Instead of | Write |
|---|---|---|
| Chained em dashes | "I build apps — fast, accessible — that scale" | "I build fast, accessible web apps." |
| "Not X, but Y" setups | "Not just code, but craft" | Say the thing directly, or cut it |
| Stacked adjectives | "robust, scalable, production-grade platform" | "a project management platform" |
| Rhetorical questions | "Looking for a developer who cares?" | "I'm looking for a full-stack role." |
| Resume buzzwords | "spearheaded", "leveraged", "synergy", "passionate", "seamless", "cutting-edge" | "led", "used", "built", or cut |
| Abstract nouns | "solutions", "artefacts", "experiences" | The actual thing: "a booking flow", "dashboards" |
| Third person about yourself | "Gautam specialises in…" | "I work mostly with…" |
| Headings that announce | "Let's build something together" | "Get in touch" |

### Search terms (draft, unverified; the owner is checking them)
Google autocomplete couldn't be reached from the cloud session (network policy), so these are
**unverified**. The owner checks each one in Google autocomplete or Search Console before
picking the final list. M3·15 uses only the picked ones.

1. Gautam Goklani
2. Gautam Goklani developer
3. full stack developer Rajkot
4. React developer Rajkot
5. full stack developer Gujarat
6. full stack software engineer India
7. React Node.js developer India
8. MERN stack developer India
9. PERN stack developer
10. React TypeScript developer
11. Next.js developer India
12. frontend engineer React India
13. full stack developer open to relocation
14. remote full stack developer India

## Shared patterns

| Pattern | File | Use |
|---|---|---|
| Theme tokens and page width | `globals.css` | Color, type, spacing and `.wrap` |
| Section headings | `src/components/ui/Section.tsx`, `.stroke` in `globals.css` | Anchor, heading with its orange stroke and optional introduction |
| Technology lists | `src/components/ui/TagList.tsx` | Technologies used in each role and project |
| Header and navigation | `SiteHeader.tsx`, `NavSpy.tsx`, `MobileMenu.tsx` | Section links, theme switch and mobile disclosure |
| Theme | `ThemeSwitch.tsx`, `ThemeScript.tsx` | System appearance and persisted visitor selection |

## Page enhancement techniques
An enhanced page meets all of these.

1. **Lead with the job.** The first screen says who this is, what they do, where, and how to
   reach them.
2. **Hierarchy.** One `<h1>` (the name or role). One primary action per section at most.
3. **Every state designed.** Long company names, long bullets and a growing number of jobs or
   projects must not break the layout. External links say they open a new tab.
4. **Cards are not buttons.** A project card's live link is a real link with a clear label, not a
   whole-card click that hides where it goes.
5. **Nothing relies on colour alone.** Labels such as "Familiar with" or "Current" are words.
6. **Readable dates.** `<time datetime>` with a human format ("Jul 2026 – Present").
7. **No action feedback patterns are needed.** There are no forms. If one is ever added (owner
   decision), results are inline `role="status"` / `role="alert"`, never toasts.
8. **Motion with purpose.** Small and quick, if any. Everything is neutralised under
   `prefers-reduced-motion`, and content is visible without JavaScript. In use (2026-12-18):
   hero draw-in and folder settle, `<details>` unfold, page view transitions, hover lifts and
   zooms, the mobile menu drop-in, and a CSS scroll-linked rise for section headings and project
   rows (`animation-timeline: view()` behind `@supports`, so older browsers show it static).
9. **Layout that fits.** Settled 2026-10-15: works at **320px** with no horizontal scroll or
   clipping, then at tablet and desktop widths.
10. **Accessibility (WCAG 2.2 AA).** Semantic landmarks and headings, a skip link, visible
    focus, logical tab order, labelled icon buttons (theme toggle, menu), AA contrast in **both**
    themes, focus handled when the mobile menu opens and closes.
11. **Performance.** Server components by default; client code only for the theme toggle and
    menu. Every image has explicit width and height. Budget: LCP < 2.5s, CLS < 0.1 (M4·19).
12. **Copy.** Plain, first person, specific, approved by the owner. Facts only from
    "Publishable facts".
13. **Don'ts** (settled 2026-10-29):
    - no testimonials, client logos or ratings; no figures about an employer's product,
      and no counters;
    - no skill bars, percentages or "level" meters;
    - no stock photos or illustrations standing in for real work;
    - include a way to discuss freelance projects. Pricing and packages stay outside the portfolio.
    - no animated tickers or marquees;
    - no named NDA vendors or unconfirmed facts.
14. **SEO.** Metadata via `buildMetadata` in `src/lib/seo.ts`, a canonical, and the OG image.
15. **Say what was left out** when handing back, and log real leftover work as a gap.
