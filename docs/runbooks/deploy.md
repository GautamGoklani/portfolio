# Deploy — gautamgoklani.com

Settled 2026-10-15: production runs on **Vercel**. Git-driven deploys are the standard Vercel
setup for a linked GitHub repo. TODO(owner): confirm the production branch is `main` and that
preview deployments are on for other branches.

## Environments
| Env | URL | Host | Branch |
|---|---|---|---|
| Local | http://localhost:3000 | `npm run dev` | any |
| Preview | `*.vercel.app` per deployment | Vercel | non-production branches |
| Production | https://www.gautamgoklani.com (the apex 308s to www) | Vercel CDN (static) | `main` (TODO(owner): confirm) |

Env vars are set per environment in the Vercel project settings (Production / Preview /
Development). The names are in `.env.example`; all are optional.

**One-time cleanup after the first developer-portfolio deploy (owner):** remove `MONGODB_URI`,
`MONGODB_DB`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `ADMIN_USER`,
`ADMIN_PASS` and `ADMIN_SESSION_SECRET` from every Vercel environment, then pause or delete the
Atlas cluster and revoke the Resend key. Nothing reads them since M3·13. There were no enquiries
to export (owner, 2026-10-29). Update `docs/credentials.md`.

## Node version
Vercel builds with the Node version in `package.json` `engines.node` (22.x, settled 2026-10-29).
That field takes precedence over the Node version in the Vercel project settings, so change it
in `package.json` and `.nvmrc` together, never only in the dashboard.

## Who deploys
Only the owner. Agents never push, so they never deploy.

## Deploy steps
1. Run the checks: `npm run lint`, `npm run typecheck`, `npm run build`.
2. Go through `docs/checklists/release.md` (pre-release).
3. The owner commits and pushes to the production branch. Vercel builds (`next build`, which
   includes lint) and promotes the deployment if the build passes.
4. Run the smoke suite (`docs/testing/regression-suite.md`) against production.

## Env var changes
1. Add the name to `.env.example` and the README env table, with what happens when it's unset.
2. Set the value in Vercel for each environment that needs it.
3. **Redeploy.** Vercel applies env changes only to new deployments.
4. Record where the secret lives in `docs/credentials.md`.

## Domain and redirects
- Vercel's domain layer redirects `gautamgoklani.com` → `www.gautamgoklani.com`. The same rule
  exists in `next.config.ts` on purpose. Both must point the same way, or the site loops
  (commit `c701ba4`). To move the canonical host, follow the comment on `SITE.url` in
  `src/lib/site.ts`.
- Old-site URLs are 308s in `next.config.ts`. Never move a redirect into the dashboard only.

## Smoke test after deploy
Run the smoke set in `docs/testing/regression-suite.md`: the apex redirect, `/` with every
section, the contact and project links, one old URL redirect, `/sitemap.xml` and `/robots.txt`,
and the 404.

## Rollback
1. In the Vercel dashboard → Deployments, choose the last good production deployment →
   **Promote to Production** (instant rollback). This needs no code change.
2. Then fix forward on a branch. The owner reverts the bad commit if needed.
3. There's no data layer, so nothing else to roll back.
4. Log what happened (`runbooks/incident.md`).
