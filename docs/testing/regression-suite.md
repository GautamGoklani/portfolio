# Regression Suite — gautamgoklani.com

Rewritten 2026-10-29 for the developer portfolio. Manual until M4·17 and M4·18 land; then the
automated specs replace the rows that name them.

## Smoke suite: after every production deploy (under 10 minutes)
Run against https://www.gautamgoklani.com.

Automated by `e2e/smoke.spec.ts` except where the Spec column says manual. After a deploy:
```bash
BASE_URL=https://www.gautamgoklani.com npm run test:e2e
```
Rows marked manual are checked by hand. Before a release, plain `npm run test:e2e` runs the same
suite against a local production build.

| Order | Case | What to do | Spec |
|---|---|---|---|
| 1 | TC-REDIR-003 | Apex redirects to www, no loop | manual (needs the real domain) |
| 2 | TC-HOME-001 | Homepage renders every section | `e2e/smoke.spec.ts` |
| 3 | TC-HOME-006 | Contact links are right | `e2e/smoke.spec.ts` |
| 4 | TC-HOME-004 | Graphic design artwork loads and is labeled as concept work | `e2e/smoke.spec.ts` |
| 5 | TC-REDIR-001 | One old URL redirects in one hop | `e2e/smoke.spec.ts` |
| 6 | TC-SEO-003 | `/sitemap.xml` and `/robots.txt` load | `e2e/smoke.spec.ts` |
| 7 | TC-UI-006 | The 404 page renders | `e2e/smoke.spec.ts` |
| 8 | TC-REMOVE-001 | `/admin` is a 404 | `e2e/smoke.spec.ts` |

## Full regression: before each release
Every P1 case in `test-cases.md`, plus the P2 cases for anything the release touched.

## Run log
| Release | Date | Tester | Result | Failures found |
|---|---|---|---|---|
