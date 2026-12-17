# Test Strategy — gautamgoklani.com

Settled 2026-10-15: **plan first, tooling later.** Rewritten 2026-10-29 for a static developer
portfolio. No automated tests exist today. Setting them up is tasks M4·17–18. The tools
(Playwright, axe) are defaults; the owner may swap them before M4 starts.

## Layers
| Layer | Tool | Lives in | Runs where | What it proves | Status |
|---|---|---|---|---|---|
| E2E smoke | Playwright 1.63 (`playwright.config.ts`) | `e2e/smoke.spec.ts` | `npm run test:e2e` builds, starts on port 3200 and runs 4 projects (1440px and 320px × light and dark); before release | Every section renders, anchors and external links are right, menu and theme work, old URLs redirect in one hop, removed routes 404, SEO tags and generated files; at 320px and desktop, light and dark | Built (M4·17) |
| Accessibility | Playwright + `@axe-core/playwright` | `e2e/a11y.spec.ts` | Same as E2E (`npm run test:e2e` runs both) | WCAG 2.0–2.2 A/AA on `/`, `/` with the mobile menu open, a hovered (inverted) experience row, and the 404; every width and theme | Built (M4·18) |
| Performance | Lighthouse 12 (mobile, simulated throttling) | — | By hand before launch: `npx lighthouse <url> --chrome-flags="--headless=new"` | LCP < 2.5s, CLS < 0.1, TBT < 200ms | Baseline 2026-10-29 (M4·19), median of 5 runs on a local production build: Performance 97, Accessibility 100, Best Practices 100, SEO 100; LCP 2.16s, FCP 0.91s, TBT 140ms, CLS 0, 227 kB |
| Types | `tsc --noEmit` | — | `npm run typecheck`, pre-commit (M1·1) | Content constants have every required field | Now |
| Manual | Human, from `test-cases.md` | — | Before release | Everything not automated yet | Now |

Not planned: unit tests (no logic beyond content constants, which the type system checks), API
tests (there's no API), visual regression, load tests.

## Rules
- Code first, tests second (rulebook verification rule).
- Every bug fix ships with a test that fails without the fix (once M4·17 exists; until then,
  a `TC-` case).
- Every new section gets cases for widths, themes, keyboard and reduced motion.
- Tests are deterministic: no real network. External links are checked by `href`, not by
  visiting them. Live-link reachability is a manual pre-launch check (M4·20).
- Don't delete or weaken a failing test to get green. Find which side is wrong.

## Test data
None. The content constants are the data.

## Coverage
Target: every P1 case in `test-cases.md` automated by the end of M4, except those marked manual.
No percentage target.
