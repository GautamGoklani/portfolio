# Local Setup — gautamgoklani.com

From zero to running locally. Every command comes from `package.json`.

## Prerequisites
| Tool | Version | Notes |
|---|---|---|
| Node.js | 22.x, at least 22.12 (settled 2026-10-29) | Pinned in `package.json` `engines.node` (`>=22.12 <23`) and `.nvmrc` (`22`). With nvm: `nvm use` |
| npm | Comes with Node (lockfile is `package-lock.json`) | Use npm, not yarn or pnpm |
| Git | any | |

Works on Windows and POSIX. `npm run analyze` is a Node wrapper precisely so it works on Windows.

## 1. Clone and install
```bash
git clone https://github.com/GautamGoklani/portfolio.git
```
```bash
npm install
```

## 2. Environment
Nothing is required: the site is static and renders with no env vars. To try analytics or the
Search Console tag locally:
```bash
cp .env.example .env.local
```
**Never commit it** (`.env*.local` is git-ignored).

| Variable | Needed locally? | Meaning |
|---|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID` | No, leave unset | Unset means no analytics, which is what local dev should get |
| `GOOGLE_SITE_VERIFICATION` | No | Search Console meta tag |

## 3. Run
```bash
npm run dev
```
Opens on http://localhost:3000 (Turbopack).

Production build locally:
```bash
npm run build
```
```bash
npm start
```

## 4. Checks (run before handing work back)
```bash
npm run lint
```
```bash
npm run typecheck
```
```bash
npm run build
```
Lint and typecheck also run on every `git commit` through the husky pre-commit hook
(`.husky/pre-commit`), which `npm install` sets up via the `prepare` script. A failing check
refuses the commit; fix it rather than using `--no-verify`. If commits aren't being checked,
run `npm install` again and confirm `git config core.hooksPath` prints `.husky/_`.
The hook calls `eslint` and `tsc` directly rather than `npm run`, so it works from Git Bash,
PowerShell and GitHub Desktop alike. If a commit fails with `WSL ... execvpe(/bin/bash) failed`,
something put `npm run` back in the hook: the npm launcher then finds the WSL `bash.exe`.

Smoke tests (Playwright). The first time on a machine, install the browser:
```bash
npx playwright install chromium
```
Then:
```bash
npm run test:e2e
```
It builds the site, serves it on port 3200 and runs every test at 1440px and 320px in light and
dark. If something is already listening on 3200 it reuses that, so stop any stale `npm start`
first. Failures leave a trace in `test-results/` (`npx playwright show-trace <path>`).

## 5. Other scripts
| Script | Does |
|---|---|
| `npm run build:turbo` | Production build with Turbopack |
| `npm run analyze` | Production build with the bundle analyzer; treemaps in `.next/analyze/` |
| `npm run icons` | Regenerates `favicon.ico` and the PNG icons in `public/` from `public/favicon.svg` (uses `sharp`) |

## Common failures
| Symptom | Cause | Fix |
|---|---|---|
| Odd build errors after switching between `dev` and `build` | Stale `.next/` | Delete `.next/` and rebuild |
