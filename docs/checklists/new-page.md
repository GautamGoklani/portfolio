# New or Changed Page / Section Checklist

Rewritten 2026-10-29 for the developer portfolio.

- [ ] Server component by default. Client code only behind a small `'use client'` boundary
      (theme toggle, mobile menu).
- [ ] Content comes from typed constants in `src/lib/`, not inline literals spread across
      components, and every fact is in "Publishable facts".
- [ ] Metadata via `buildMetadata` (`src/lib/seo.ts`), with a canonical. A new route appears in
      `src/app/sitemap.ts` (and needs the owner's OK: the default is one page).
- [ ] Page enhancement techniques 1–15 in `docs/ui-standards.md` are met.
- [ ] Shared patterns from the `ui-standards.md` table reused. Only design tokens in the CSS
      Module. No hardcoded colours.
- [ ] Long text and extra entries (a fourth job, a third project) don't break the layout.
- [ ] Checked at **320px**, tablet and desktop. No horizontal scroll.
- [ ] Checked in **light and dark** themes.
- [ ] Keyboard only: skip link, tab order, visible focus. Icon buttons labelled.
- [ ] `prefers-reduced-motion` respected. Content visible with JavaScript off.
- [ ] Section anchors match the nav and `ui-standards.md` "Page structure".
- [ ] Any route that replaces an old URL has a 308 in `next.config.ts`.
- [ ] `TC-` cases added to `docs/testing/test-cases.md`. `user-flow.md` and the
      `architecture.md` / `README.md` routes tables are updated.
- [ ] The owner approved the wording.
