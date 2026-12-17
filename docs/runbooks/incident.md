# Incident Response — gautamgoklani.com

One owner, so there's no call rota: the owner is first responder and decision-maker.
Agents can diagnose and propose, but never deploy or roll back.

The site is static (no database, no server functions, no forms), so most incidents are a bad
deploy or a domain/redirect problem.

## Severity
| Level | Meaning | Examples |
|---|---|---|
| SEV1 | Site unreachable or leaking something | Redirect loop, every page 5xx, a secret committed, private resume details published |
| SEV2 | The page works but misleads or blocks contact | Wrong or broken contact links, a section missing, wrong facts |
| SEV3 | Degraded, with a workaround | A project link down, the OG image broken, analytics missing |

## First 15 minutes
1. **Confirm.** Reproduce it from a private window and from the `.vercel.app` URL. If
   `.vercel.app` works and the domain doesn't, suspect the domain, DNS or redirects.
2. **Contain.**
   - Bad deploy → Vercel → Deployments → promote the last good one (`runbooks/deploy.md`).
   - Private or wrong facts published → roll back first, then fix the content constant and
     `docs/sources/SOURCES-OVERVIEW.md`.
   - Leaked secret in git → rotate it at the provider first, then remove it from the repo.
     Rotation matters more than history rewriting.
3. **Look.** Vercel → the deployment → build logs.

## Known failure modes
| Symptom | Where to look |
|---|---|
| `ERR_TOO_MANY_REDIRECTS` on the domain | The Vercel domain redirect vs the apex → www rule in `next.config.ts` (commit `c701ba4`) |
| A project link shows a blank page for a while | The project is on Render; check whether its plan sleeps when idle |
| Build fails on Vercel only | Node version (`engines.node`), or a font download failing during `next build` |

## Afterwards
Write a short blameless note: what happened, when, impact, cause, what fixed it. Log each
follow-up as a `GAP-n` in `docs/PROJECT-GAPS.md`. If the incident came from a doc being wrong,
fix the doc in the same change.
