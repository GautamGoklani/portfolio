# Release Checklist

The owner releases by pushing to the production branch (`runbooks/deploy.md`). Rewritten
2026-10-29.

## Pre-release
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass locally.
- [ ] `npm run test:e2e` passes (once M4·17 lands).
- [ ] The full regression suite (`testing/regression-suite.md`) has been run if the release
      changes sections, layout, redirects or SEO.
- [ ] Every external link opened once and resolves (TC-REL-001).
- [ ] The site's text checked against "Publishable facts" (TC-CONTENT-001, 002).
- [ ] New or changed env vars set in Vercel for **Production** (and Preview), and listed in
      `.env.example` and the README.
- [ ] First developer-portfolio release only: afterwards, remove the old backend env vars and
      services (`runbooks/deploy.md` → "One-time cleanup").
- [ ] If content changed meaningfully, `SITE.updated` in `src/lib/site.ts` is bumped.
- [ ] Redirect or canonical changes: the `next.config.ts` rule, `SITE.url` and the Vercel domain
      setting all point the same way.
- [ ] Rollback plan known: promote the previous deployment in Vercel.

## Release
- [ ] Owner commits and pushes. Vercel build succeeds.
- [ ] Smoke suite run against production (`testing/regression-suite.md`).

## Post-release
- [ ] Vercel build and runtime logs checked for errors.
- [ ] After the first developer-portfolio release: sitemap resubmitted in Search Console.
- [ ] Run log row added to `testing/regression-suite.md`.
- [ ] `tasks.md` statuses updated for anything this release completed.
