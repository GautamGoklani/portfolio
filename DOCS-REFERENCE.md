# Project Docs Generator

A portable instruction file for an AI coding agent (Claude Code or similar). Drop it in the root
of any project and say:

> **"Read DOCS-GENERATOR.md and run it."**

The agent then looks through the project, asks you questions that fit what kind of project it
is and what it does, and writes a `docs/` folder. That folder holds the rules, task tracking,
gap register, runbooks and message formats a team needs to keep the project running and
production-ready from start to finish.

It works for any stack. It also has three modes:

| Mode | Say | What happens |
|---|---|---|
| **Generate** | "run it" | No `docs/` yet. Full discovery, interview and generation. |
| **Adopt** | "run it in adopt mode" | `docs/` already exists. Audit it against this file, ask only about what is missing, add what's absent, and never rewrite what's there without asking. |
| **Refresh** | "refresh the docs" | Re-check the docs against the code (§8.3), report drift, and fix what you approve. |

---

## 0. Ground rules for the agent running this file

Read all of these before doing anything else. They override anything later in the file.

1. **Never overwrite an existing file without showing the plan first and getting a yes.** In
   Adopt mode, add sections; don't replace them.
2. **Never invent facts.** Every command, script name, path, URL, env var, port, role or price
   that appears in a doc must be checked against the repo or come from the user's answers. If
   you don't know it, write `TODO(owner): <what's missing>` and list it in the final report.
3. **Never copy secrets** into docs other than the git-ignored `docs/credentials.md`, or into
   chat, memory, commits or logs. If you find a committed secret, stop and tell the user.
4. **Ask, don't assume, about anything the user owns:** scope, business rules, who the client
   is, branch policy, deploy targets, what counts as done. Use defaults only for engineering
   conventions, and say which defaults you picked.
5. **Ask in rounds** (§3), at most 4 to 6 questions per round, each with a recommended answer
   based on what you found. Use the agent's question tool if it has one; otherwise post a
   numbered list and wait.
6. **Docs describe the code as it is.** Where the plan and the code disagree, the generated docs
   record the disagreement as a gap (§5.4). They never paper over it.
7. **Only the files in this plan.** Don't scatter extra Markdown across the repo. Put durable
   facts into the doc that owns that subject (§2).

---

## 1. Phase 1: Discover (read-only)

Do this before asking anything, so the questions come with sensible defaults already filled in.

### 1.1 Scan

| Look at | To learn |
|---|---|
| Root listing, workspaces, nested `package.json` / `pyproject.toml` / `go.mod` / `Cargo.toml` / `pom.xml` / `build.gradle` / `composer.json` / `Gemfile` / `pubspec.yaml` / `*.csproj` | Languages, frameworks, monorepo or polyrepo, how many apps |
| Manifest scripts (`scripts`, `Makefile`, `justfile`, `Taskfile`) | The real dev, build, test, lint, format, typecheck and migrate commands |
| Framework config (`next.config.*`, `vite.config.*`, `angular.json`, `nest-cli.json`, `manage.py`, `artisan`, `shopify.theme.toml`, `app.json`, `Dockerfile`, `serverless.yml`, `*.tf`) | Project type (§3.2) |
| ORM / migration folders (`prisma/`, `drizzle/`, `migrations/`, `alembic/`, `db/migrate/`) | Database, migration tool, how many migrations exist |
| Auth code (`auth`, `session`, `jwt`, `rbac`, `roles`, `permissions`, `policy`, RLS SQL) | Whether roles and permissions exist |
| Integrations (`stripe`, `paypal`, `s3`, `cloudinary`, `sendgrid`, `resend`, `nodemailer`, `twilio`, `firebase`, `supabase`, `openai`, `anthropic`, webhooks) | Feature modules (§3.3) |
| `.env.example`, `.env*` (names only, never values) | Config surface, missing example files |
| `.github/workflows`, `.gitlab-ci.yml`, `.husky/`, `lefthook.yml`, `.pre-commit-config.yaml` | Where checks run |
| Test config and test folders | Test runner, coverage, whether integration tests need a DB |
| `README*`, `docs/`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, ADRs, `CHANGELOG` | Existing docs and rules (Adopt mode) |
| `git log --oneline -30`, `git branch -a`, commit message style | Branch model, commit convention, activity |
| Design links (Figma URLs, `*.fig`, design token files, Storybook) | Whether a design source governs the UI |
| Any PDFs, `.docx` or exported chats the user has dropped in | Client source documents |

### 1.2 Summarise before asking

Post a short **Discovery summary** to the user:

```
Project type (best guess): <e.g. multi-app web platform: API + 2 SPAs>
Apps: <name — stack — path>, ...
Database / migrations: <...>
Checks: <lint/typecheck/test/format — where they run>
Detected features: <auth+roles, payments (Stripe), uploads (S3), email (none), ...>
Existing docs: <list, or "none">
Unknowns I'll ask about: <...>
```

---

## 2. The doc set this produces

The finished layout. Not every project gets every file: §3 decides which ones apply, and the
**When** column below says what includes each one.

```
<repo root>/
├── CLAUDE.md                      ← short pointer: "read docs/CLAUDE.md first" (also AGENTS.md if asked)
└── docs/
    ├── CLAUDE.md                  ← the rulebook (always)
    ├── tasks.md                   ← task list with status markers (always)
    ├── PROJECT-GAPS.md            ← open gaps register (always)
    ├── credentials.md             ← secrets, git-ignored (if any external accounts)
    ├── sources/                   ← client/stakeholder source docs (if there is a client or spec)
    │   ├── SOURCES-OVERVIEW.md    ← condensed decision history + "final agreed position"
    │   └── <original PDFs/docs>
    ├── architecture.md            ← system map, data flow, decisions (always)
    ├── user-flow.md               ← stage-by-stage journey + open questions (if there is a UI)
    ├── permission-matrix.md       ← roles × screens × permissions × data (if more than one role)
    ├── ui-standards.md            ← page enhancement standard + shared UI patterns (if there is a UI)
    ├── testing/
    │   ├── test-strategy.md       ← layers, tools, data, coverage rules (always)
    │   ├── test-cases.md          ← manual + automated cases per feature, traced to tasks (always)
    │   └── regression-suite.md    ← the smoke/regression set run before every release (if deployed)
    ├── checklists/
    │   ├── code-review.md         ← what a reviewer checks on every PR (always)
    │   ├── new-page.md            ← done-check for a new or changed page (if there is a UI)
    │   ├── new-endpoint.md        ← done-check for a new or changed API route (if there is an API)
    │   └── release.md             ← pre-release, release, post-release (if deployed)
    ├── runbooks/
    │   ├── local-setup.md         ← zero to running locally (always)
    │   ├── deploy.md              ← environments, deploy, rollback (if deployed)
    │   ├── database.md            ← connect, migrate, seed, reset, recover (if there is a DB)
    │   └── incident.md            ← outage / bad deploy / data issue response (if deployed)
    ├── formats/                   ← message formats (if anyone reports to a client or manager)
    │   ├── task-update-format.md  ← one-task update ("qa comment")
    │   ├── daily-update-process.md
    │   ├── message-format.md
    │   └── document-writing-rules.md
    ├── generated-docs/            ← client-facing documents agreed with the client (on request)
    └── design/                    ← design source index (if Figma or another design source governs UI)
        └── design-index.json
```

Why the root pointer: agents load `CLAUDE.md` from the directory the session starts in. A
rulebook that only lives in `docs/` gets skipped silently. The root file is a few lines that
send the agent to `docs/CLAUDE.md`. Keep the full rules in one place.

Rename files to suit the project's own words (`tasks.md` → `mvp-ready-tasks.md`,
`sources/` → `client-docs/`), but keep each file's job.

---

## 3. Phase 2: Interview

Ask in this order: **core**, then **project type**, then **feature**. Skip anything discovery
already answered, but show the answer you found so the user can correct it ("Detected: Drizzle
+ Postgres. Correct?"). Record every answer; they feed §4 and the rulebook's "Settled" lines.

### 3.1 Core questions (every project)

**Round A: identity and people**
1. Project name, and one sentence on what it does and for whom.
2. Is there an external client or stakeholder who agrees scope? If yes, where does agreed scope
   live (chat export, SoW PDF, tickets), and which source wins when they disagree?
3. Who works on it (solo, team, agency + client)? Who reviews code? Who approves releases?
4. Where are tasks tracked (this repo's `tasks.md`, Jira, Linear, Asana, GitHub Issues)? Do you
   report progress to someone (daily update, per-task comment)? In what format and tone?

**Round B: engineering policy**
5. Branch model: protected branches (`main`, `staging`, `develop`)? PR required? Who merges?
6. Commit convention (Conventional Commits, ticket prefix, free text)? Are any commit types
   final and not to be touched (e.g. `style:` commits from a designer)?
7. Where do checks run: pre-commit hook, pre-push, CI, or several? Which checks must block a
   commit or a merge?
8. Definition of done: tests green? Reviewed? Deployed to staging? Client sign-off? Docs updated?

**Round C: environments and data**
9. Environments (local, dev, staging, prod) and where each runs (Vercel, Render, AWS, Fly,
   Shopify, app stores, on-prem).
10. Is there a database? Can a deployed DB ever be reset, or is it append-only migrations?
11. Which external accounts exist (hosting, DB, payments, email, storage, analytics, design)?
    Do you want a git-ignored `docs/credentials.md` that names them?
12. Anything that is legally or contractually sensitive (PII, payments, health data,
    children's data, GDPR/CCPA, accessibility obligations, SLAs)?

### 3.2 Project-type modules

Pick every type that matches (a monorepo is usually several). Ask that module's questions.

**Web frontend (React, Next, Vue, Nuxt, Angular, Svelte)**
- Is a design file the source of truth? Which pages must match it exactly and which can be
  designed freely? Who approves UI changes on design-backed pages?
- Rendering model (SPA, SSR, SSG, ISR)? SEO needed?
- Design system or component library? Token file? Dark mode?
- Accessibility target (WCAG 2.2 AA is the default)? Browser and device support matrix?
- How should action results show (toasts, inline, banners)? Any agreed UI patterns to keep
  consistent?

**Backend / API (Express, Nest, Fastify, Django, FastAPI, Rails, Laravel, Spring, Go)**
- API style (REST, GraphQL, tRPC, gRPC)? Versioning? Is there an OpenAPI or schema file?
- Are request and response types shared between apps or declared per consumer?
- Auth (session, JWT, OAuth, SSO, magic link)? Where is authorisation enforced (middleware,
  service, DB row-level security)?
- Rate limits, idempotency keys, pagination convention, error envelope shape?
- Background jobs or queues? Cron? Webhooks in or out?

**Database**
- Engine and ORM / migration tool. One migration per change, or squash before release?
- Is row-level security or per-tenant isolation used?
- Seed data: what exists, is it safe to run on staging?
- Backups and restore: who owns them, how often, tested?

**Mobile (React Native, Expo, Flutter, native)**
- Store accounts, bundle IDs, signing: who holds them?
- OTA updates allowed? Minimum OS versions? Offline support?
- Push notifications provider? Deep links?

**CMS / commerce theme (Shopify, WordPress, Webflow, headless CMS)**
- Store or site URLs per environment? Theme sync or CLI workflow?
- Which content is editable by the client in the admin and must never be hardcoded?
- Apps or plugins the theme depends on?

**Library / SDK / CLI**
- Public API surface and semver policy? Supported runtime versions?
- Release process (changesets, tags, registry)? Changelog owner?

**Data / ML / AI**
- Data sources and their refresh cadence? Model or LLM provider and model IDs?
- Evaluation method and acceptance threshold? Cost limits?
- Prompt and dataset versioning? PII handling in prompts and logs?

**Infrastructure / DevOps (Terraform, Pulumi, k8s, serverless)**
- State backend and locking? Who may apply to prod?
- Secrets manager? Drift detection? Cost alerts?

### 3.3 Feature modules

Ask only when discovery found the feature or the user names it.

| Feature | Questions |
|---|---|
| **Roles and permissions** | List every role. Is there a super-admin? Are permissions editable at runtime or fixed in code? Any segregation-of-duties rules (the person who requests can't approve)? Is gating per page or per control? |
| **Payments** | Provider(s)? One-off, deposit + balance, subscription, metered? Offline/bank transfer? Who confirms manual payments? Refunds? Invoices and tax? Test vs live keys: do live credentials exist yet? |
| **Email / SMS / push** | Provider chosen yet? Which events send messages? Templates owned by whom? Unsubscribe and legal footer? |
| **File uploads / storage** | Provider? Max size and types? Public or signed URLs? Virus scanning? Retention? |
| **Multi-tenancy** | How are tenants isolated (schema, row, database)? Can a user belong to several? |
| **Real-time** | WebSockets, SSE or polling? Presence? Scale target? |
| **i18n / currency / time zones** | Languages, currencies, date formats; whose time zone are deadlines in? |
| **Search** | Engine? What's indexed? |
| **Analytics / tracking** | Tools, consent banner, events plan? |
| **Onboarding / tours** | Is there one, and what state is saved per user? |
| **AI features** | Provider, model, data sent, fallback when the model fails, cost cap? |
| **Third-party integrations** | Each one: owner of the account, sandbox available, failure behaviour. |

### 3.4 Testing questions (every project)

1. Which test layers exist now and which do you want: unit, integration (real DB),
   API/contract, component, E2E, visual regression, accessibility, load, security scan?
   (Recommend from what discovery found.)
2. Should integration tests run against a real disposable database, or mocks? Is every API
   route required to be tested for every role, including signed-out?
3. Who writes and runs manual QA cases? Do they need a written test-case list per task or
   per release? Which format (this repo's `test-cases.md`, TestRail, Xray, a spreadsheet)?
4. Coverage target, if any (a number, or "every route + every critical journey")?
5. Which journeys must never break (these become the smoke suite)?
6. Test data: seeded fixtures, factories, anonymised production copies (never real PII)?
7. Devices and browsers that QA must cover?

### 3.5 Page enhancement questions (if there's a UI)

1. Which pages have a design and must match it exactly, and which are free for the team to
   design? Is there a cached index of design frames?
2. Must new pages without a design ship polished (enhanced) from the start, or is a plain
   first version acceptable?
3. Which shared patterns already exist that every page must reuse (list card, table, drawer,
   modal, toast, skeleton, empty state, error screen, avatar, status badge, motion helpers)?
   Point to the files.
4. Motion: allowed at all? Standard durations? Respect reduced motion (default yes)?
5. Feedback for action results: toasts, inline, banners? One pattern or several?
6. Smallest screen width to support, and any layout rules (sticky columns, sidebars)?
7. Anything the user has rejected before (e.g. stat bands, cards inside cards, helper text
   lines, "preview as other user" copies)? These become "don't" rules.

### 3.6 Close the interview

Read back a **Decisions summary** (one line per answer, dated today) and ask for corrections.
These lines become the "Settled YYYY-MM-DD" entries in the rulebook.

---

## 4. Phase 3: Plan, confirm, generate

1. Show the final file tree (§2 trimmed to what applies) with one line per file saying what
   goes in it. Get a yes.
2. Generate files in this order: `docs/CLAUDE.md`, then runbooks, `architecture.md`,
   `tasks.md`, `PROJECT-GAPS.md`, `ui-standards.md`, `testing/`, `checklists/`, then the rest.
   The rulebook comes first because the others follow its rules. Write test cases after the
   task list so every case can name its task.
3. Add `docs/credentials.md` (and any token files) to `.gitignore` **before** creating them.
   Confirm with `git check-ignore`.
4. Create the root `CLAUDE.md` pointer (§5.12).
5. Run the verification pass (§7).
6. Report: files written, `TODO(owner)` items, gaps logged, defaults you chose.

---

## 5. Templates

Fill these in from discovery and the interview. Leave out any section that doesn't apply.
**Bold** is fixed structure; `<angle brackets>` are filled in.

### 5.1 `docs/CLAUDE.md`: the rulebook

The most important file. Every rule is **specific, checkable and dated**. Write "Settled
2026-10-13" when the user decided it, and the reason when it isn't obvious. If a rule replaces
an older one, say what it replaces. Sections, in this order:

```markdown
# Rules — <Project name>

Read this file before any code, git, task-list or docs work. It overrides default behaviour.

## Docs map
| Job | File |
|---|---|
| Task status / what's next | `docs/tasks.md` |
| Known gaps, open decisions | `docs/PROJECT-GAPS.md` |
| What the client agreed | `docs/sources/SOURCES-OVERVIEW.md` (wins over older sources) |
| Roles and access | `docs/permission-matrix.md` |
| Run locally / deploy / DB | `docs/runbooks/*.md` |
| "qa comment" / "daily update" | `docs/formats/...` |
| Secrets (never copy out) | `docs/credentials.md` |

## Source priority
<Ordered list: e.g. 1. latest client chat decisions, 2. SOURCES-OVERVIEW final position,
3. signed SoW, 4. older PDFs. When two disagree, the higher one wins; log the conflict in GAPS.>

## Git safety rules
- Never commit to <protected branches>. If on one, stop and ask.
- Before `git add`: exclude secrets, local agent/MCP config, scratch notes.
- Commit convention: <...>. <Final commit types, e.g. "`style:` commits are never reverted;
  check `git blame` before touching those lines; stop and ask if a task needs to change them.">

## Checks
- Where they run: <pre-commit hook / CI / both>. Required: lint, typecheck, format, tests<, build>.
- A failing check blocks the commit. Never bypass with `--no-verify`.
- <If no CI: say so, so nobody writes docs that assume it.>

## Verification rule — code first, tests second
- Read the code that implements a change (route, guard, service, DB policy, screen, control gate)
  and confirm it does what the task says. Then run tests.
- Green tests don't prove a feature works. If code and test disagree, find which is wrong and fix
  it in the same piece of work.
- Report what you read and what passed, separately.

## Definition of done
<The user's answer from Q8, as a checklist.>

## Task tracking rules
<See §5.2. Restate: status markers only, current-task pointer only moves forward, no new
entries, blocked marker format, count table recount.>

## Scope rules
<What's in and out of scope, settled dates. Business-model rules from the client sources:
pricing, flows, limits. Note any external credential not yet available and that work
depending on it can be written but never marked done on mocked tests. Never invent keys or IDs.>

## Domain model rules
<Entity names to use and to avoid ("there is no 'brief' entity; it's a field set on Project").
The client's words vs code words.>

## Architecture rules
<Per app: stack, folder layout, file naming, where business logic lives, what may import what.>

## API contract rules
<Style, versioning, error envelope, pagination, auth header, whether types are shared or
per-consumer, validation library, how a contract change is rolled out.>

## Data and migration rules
<Tool. Generated the default way. Append-only once deployed; never edit an applied migration.
Every migration safe to run on staging as it is (no data loss, enum changes in their own
transaction, backfills idempotent). Uncommitted local migrations may be merged before
deploy. A deployed DB is never reset. Rehearse against a copy of staging.>

## Limits live in every layer
A limit or format rule (max length, allowed values, file size) goes in the UI validation, the API
schema and the DB column or constraint together, in one change.

## Security rules
<Authorisation enforced on the server for every route; UI gating is convenience only. Where
the permission code is declared (all places it must appear). Input validation, output encoding,
CSRF/CORS, secrets from env only, rate limits, audit log for money and permission changes.>

## Frontend rules
<Design-source rule: which pages are strict to Figma, which are free; ask before CSS/markup
changes on strict pages; never call the design API without asking. Shared UI patterns (toasts,
drawers, motion timing, empty/loading/error states). Accessibility target. No copies of other
users' views.>

## Client-facing writing rules
<Tone, banned words/punctuation, product terms, see formats/document-writing-rules.md.>

## Markdown / docs rules
- Don't create new Markdown files unless asked. Put durable facts in the doc that owns them.
- Status lists hold status, not narrative.
- When a rule changes, edit it in place with the new settled date. Don't stack contradicting rules.
```

### 5.2 `docs/tasks.md`: task list

```markdown
# Task List — <Project>

Legend: `[ ]` not started · `[partial]` started, not complete · `[x]` done ·
trailing `- reported` = update sent to <client/tool> · trailing `- blocked (<reason>)` = stuck on
something outside the code.

Entry format: `[status] - **<n>\. <title>** - reported - blocked (<reason>)`

**Current task:** [Milestone 1 · 1\. <title>](#current-task)

The current task only moves forward. Reviewing or fixing older tasks never moves it back.
"Start Milestone X task Y" moves it there directly.

# Milestone 1 — <name>
*Done when: <one-sentence outcome>.*

---

<a id="current-task"></a>
[ ] - **1\. <title>**

Platform: <app / layer>

Details:
* <agreed scope bullet>

Deliverable: <what proves it's done — the thing a reviewer can see or run>.

---

## Task count by status
| Milestone | Not started | Partial | Blocked | Done | Total |
|---|---|---|---|---|---|
```

Rules to restate in the rulebook: wording is agreed scope, so change **only** status, reported
and blocked markers, the current-task pointer and the count table. Never reword, renumber,
split or add entries. Work that maps to no entry gets flagged to the user and logged in GAPS.
Update a status as soon as the work is done. Recount the table in the same edit.

If tasks live in an external tracker, this file becomes a short pointer plus the same status
rules for that tracker.

### 5.3 `docs/sources/SOURCES-OVERVIEW.md`

```markdown
# Sources — Overview
Condensed record of the <client ↔ team> conversation and documents. Rephrased for brevity;
no decision, number, condition or open item is changed or dropped. Where a decision was
reversed, both positions are kept with the reason.

## Final agreed position
<Bulleted current truth, each with its date and source.>

## Timeline
### 1. <Event> — <who>, <date>
<What was decided / asked / reversed.>

## Open questions to the client
```

### 5.4 `docs/PROJECT-GAPS.md`

```markdown
# Project Gaps — <Project>
Cross-check of the code against the agreed plan. First written <date>.
**Open gaps only.** A closed gap is deleted; its substance moves into code comments or the doc
that owns it. IDs are never reused. `git log` is the history.

## How to read this
| Tag | Meaning |
|---|---|
| CONFIRMED | Files opened and re-checked by hand. Act on it. |
| UNVERIFIED | Single-pass finding with file:line. Confirm before acting. |

| Kind | Meaning |
|---|---|
| code-contradicts-plan | Code does what the plan says it must not. |
| doc-overclaims | A doc says it's built; it isn't. |
| doc-understates | Built, but docs say it isn't. |
| unrequested-work | Built, traceable to no request. |
| security-hardening | Works as planned, but unsafe. |
| code-quality | No impact today; cost compounds. |
| needs-decision | Blocked on a choice, not on effort. |

Not-yet-built work that's honestly tracked as not started is **not** a gap.

## Headline
<3–5 bullets: what matters most right now.>

## High / Medium / Low
### GAP-<n> — <one-line statement of the problem>
**Kind:** <kind> · **Tag:** <CONFIRMED|UNVERIFIED> · **Blocks:** <task refs or —>
**Where:** `path/file.ts:123`
**What:** <the discrepancy>
**Why it matters:** <impact>
**Fix / decision needed:** <concrete next step, and who decides>

## Open decisions still blocking work
```

### 5.5 `docs/architecture.md`

System context (who and what talks to what), each app's stack and responsibility, data flow for
the 2 or 3 most important journeys, data model summary (main entities and relationships),
auth and authorisation model, integration list with owner and failure behaviour, and a
**Decisions** list (ADR-lite: date, decision, alternatives rejected, reason).

### 5.6 `docs/user-flow.md` (if there's a UI)

1. Flow at a glance (one diagram or numbered stages).
2. Stage by stage: screens, actors, what triggers the next stage, edge cases.
3. What the design covers that the flow doesn't, and the other way round.
4. Where the design disagrees with settled decisions.
5. Questions for the client, grouped by stage.

### 5.7 `docs/permission-matrix.md` (more than one role)

Sections: Roles (code name, display name, who holds it), Screens (route → who can see it),
Permissions (code → meaning → enforced where), Data fields (sensitive fields → who can read
or write), Role × Permission grid, segregation-of-duties rules, scope codes
(`read_all` vs `read_assigned`), and a Notes section for anything the source docs don't cover.
State the rule for adding a permission: every place the code must be declared, in the same change.

### 5.8 Runbooks

- **`local-setup.md`**: prerequisites with versions, clone, env files (copy from
  `.env.example`, what each var means, never values), DB start, migrate, seed, run each app,
  run checks, common failures. Every command copied from the manifests and tested if possible.
- **`deploy.md`**: environments table (URL, host, branch, DB), deploy steps, env var changes,
  smoke test after deploy, rollback, who may deploy prod.
- **`database.md`**: connection strings (owner vs app role, if any), first-time setup, migrate,
  seed, reset (**local only**, say so in bold), "append, never rewrite" for deployed DBs, how to
  check what's about to deploy, rehearsing against a copy, recovering a rewritten migration
  set, troubleshooting.

### 5.9 `docs/credentials.md` (git-ignored)

A table: service, environment, login or account owner, where the secret lives (password manager
entry, env var name), and a note. Put a header line at the top: "Never copy anything from this
file into chat, memory, commits or other docs."

### 5.10 `docs/formats/` (if anyone reports progress)

- **`task-update-format.md`**: trigger phrase ("qa comment"), source of truth (task entry +
  verified repo facts), structure (opening line, short details block driven by the
  Deliverable line), banned content (unverified commands, internal jargon), one sample.
- **`daily-update-process.md`**: which entries count (`[x]` not yet reported), default hour
  budget and split, estimating per task, development-flow ordering, output only real titles.
- **`message-format.md`**: the exact shape of the daily message with a sample.
- **`document-writing-rules.md`**: audience and register, plain English, banned
  words/punctuation, product terms, structure, visual format for PDFs.

### 5.11 `docs/design/design-index.json` (if there's a design source)

Maps each route or page to its design frame ID and a `strict | free` flag. The rulebook says:
strict pages match the design and need approval for changes; free pages follow the project's
own patterns; never call the design API without asking.

### 5.12 Root `CLAUDE.md` pointer

```markdown
# <Project>
Before any code, git, task or docs work, read `docs/CLAUDE.md` (the rulebook). It is the source
of truth for rules; this file only points to it.
```

### 5.13 `docs/testing/test-strategy.md`

```markdown
# Test Strategy — <Project>

## Layers
| Layer | Tool | Lives in | Runs where | What it proves |
|---|---|---|---|---|
| Unit | <vitest/jest/pytest> | `<path>` | hook + CI | Pure logic, validators, formatters |
| Integration | <runner + real DB> | `<path>` | hook + CI | Data access, transactions, DB policies |
| API | <supertest/httpx> | `<path>` | hook + CI | Every route × every role × signed-out |
| Component | <Testing Library> | `<path>` | hook + CI | Screens render each state; controls gated |
| E2E | <Playwright/Cypress/Detox> | `<path>` | CI / pre-release | Critical journeys end to end |
| Accessibility | <axe/Playwright a11y> | `<path>` | CI | WCAG 2.2 AA on every page |
| Visual | <Playwright screenshots/Chromatic> | `<path>` | CI | Design-backed pages don't drift |
| Load | <k6/Artillery> | `<path>` | before launch | Target concurrency and p95 latency |

## Rules
- Code first, tests second (rulebook verification rule).
- Every bug fix ships with a test that fails without the fix.
- Every new route gets a row in the role × route test in the same change. The suite fails
  when a route has no row.
- Every new page gets component tests for loading, empty, error, read-only and success states.
- Tests are deterministic: no real network, fixed clock, seeded random, no order dependence.
- A test run leaves nothing behind: disposable test DB, temp upload folders, reverted
  reference data. It never touches dev or staging data.
- Mock third parties at the boundary only; never mark a feature done on mocked-only tests of
  a provider whose real credentials don't exist yet.
- Don't delete or weaken a failing test to get green. Find which side is wrong.

## Test data
<Factories/fixtures location, seed command, roles and accounts available for QA (names only;
passwords live in credentials.md), how to reset local test data.>

## Coverage
<Target, and what's excluded and why.>
```

### 5.14 `docs/testing/test-cases.md`: writing test cases

One section per feature (or per task), each case traced back to a task number so a gap in
coverage is visible.

```markdown
# Test Cases — <Project>

ID format: `TC-<FEATURE>-<nnn>` (never reused). Priority: P1 must pass to release ·
P2 should pass · P3 nice to have. Type: Functional · Negative · Boundary · Permission ·
State · UI · A11y · Responsive · Security · Performance. Automated: test file path, or `manual`.

## <Feature> — tasks M<x>·<y>, M<x>·<z>

| ID | Title | Role | Preconditions | Steps | Test data | Expected result | Priority | Type | Automated |
|---|---|---|---|---|---|---|---|---|---|
| TC-AUTH-001 | Sign in with valid credentials | Client | Account exists, verified | 1. Open /login 2. Enter email + password 3. Submit | client@test | Lands on dashboard; session cookie set httpOnly | P1 | Functional | `auth.test.ts` |
| TC-AUTH-002 | Wrong password shows one generic error | Client | Account exists | 1–3 as above, wrong password | — | Field-level "Email or password is wrong"; no hint which; attempt counted | P1 | Negative | `auth.test.ts` |
| TC-AUTH-003 | Locked after N failed attempts | Client | — | Fail N times | — | Locked for <x> min; toast explains | P2 | Security | manual |
```

Write a good case like this:
- **One behaviour per case.** The title says what should happen, not "test login".
- **The expected result can be checked.** Exact text, status code, row in DB, toast colour,
  redirect URL. Not "works correctly".
- **Steps a new tester can follow** without asking anyone, using named seed accounts.
- **Positive and negative together:** for every "can", a "can't" for the roles that shouldn't.

Techniques to generate cases from a task (apply each one that fits):

| Technique | Use it for | How |
|---|---|---|
| **Requirement tracing** | Every task | One or more cases per Details bullet and one for the Deliverable line |
| **Equivalence partitioning** | Inputs | One case per valid class and per invalid class (empty, wrong type, wrong format) |
| **Boundary values** | Limits | min−1, min, min+1, max−1, max, max+1 for lengths, sizes, amounts, dates, counts |
| **Decision table** | Rules with several conditions | One column per combination (e.g. paid × role × status → allowed?) |
| **State transition** | Workflows with statuses | Every valid transition, and every invalid one is refused (draft → paid without payment) |
| **Role × action matrix** | Permissions | Every role plus signed-out, for every route and every control; owner vs non-owner of the object (IDOR) |
| **Pairwise** | Many independent options | Cover every pair of option values instead of every combination |
| **Error guessing** | Known weak spots | Double submit, back button, refresh mid-flow, expired session, two tabs, slow network, provider down, webhook replayed |
| **UI states** | Every screen | Loading, empty, error + retry, read-only, partial data, long text, many rows, success feedback |
| **Responsive / device** | Every page | Smallest supported width, tablet, desktop, sidebar open; no horizontal scroll or clipping |
| **Accessibility** | Every page | Keyboard only, focus visible and ordered, screen reader labels, contrast, reduced motion |
| **Security** | Inputs and routes | XSS in text fields, SQL/NoSQL injection, oversized upload, wrong MIME, CSRF, tampered IDs, rate limit |
| **Data integrity** | Writes | DB constraint matches UI/API limit; money rounding; time zone edges; concurrent edits |
| **Integration failure** | Third parties | Timeout, 4xx, 5xx, duplicate webhook, out-of-order webhook; user sees a clear result |
| **Regression** | Every fix | A case that reproduces the original bug |

### 5.15 `docs/testing/regression-suite.md`

The P1 cases (by ID) that make up the **smoke suite** (run after every deploy, under 10
minutes) and the **full regression** (before each release). Keep a table of release, date,
tester, result and failures found.

### 5.16 `docs/ui-standards.md`: page enhancement standard

```markdown
# UI Standards — <Project>

## Which rule applies to a page
Check `docs/design/design-index.json` first.
- **Design-backed page:** match the design exactly. Changing it needs explicit approval for each
  change. If the design lacks detail, stop and ask.
- **Page without a design:** the team designs it, but it ships **enhanced** (below) in the same
  piece of work, and it uses the existing type scale, colour tokens, spacing and primitives.
  Shared styles, tokens and primitives stay ask-first, because they reach design-backed pages too.

## Shared patterns (reuse; don't reinvent)
| Pattern | File | Use for |
|---|---|---|
| List card | `<path>` | Every list: tabs/filters, rows, footer, sticky header, no inner scroll |
| Skeleton | `<path>` | Loading, shaped block-for-block like the loaded page |
| Empty state | `<path>` | No data yet, with the next action |
| Error state / error screen | `<path>` | Panel failed to load (retry) / whole-screen stop |
| Toast | `<path>` | Every action result (success, waiting, failed), with optional Undo |
| Drawer / modal | `<path>` | Edits and detail; footer Cancel first |
| Status badge | `<path>` | Dot + words, never colour alone |
| Motion helpers | `<path>` | Staggered arrival, fold open/close (`<duration>ms`) |
| Avatar | `<path>` | People |
```

**Page enhancement techniques** (the checklist an enhanced page meets):

1. **Lead with the job.** The top of the page answers what the user came to do or decide: a
   summary, the next step, what needs action. Detail comes after.
2. **Hierarchy.** One clear page title, one primary action, secondary actions quieter. Group
   related facts (a count with its bar, a price with its effect) instead of bare numbers.
3. **Every state designed:** skeleton matching the page, helpful empty state with an action,
   error with retry, read-only view for people without write access, saving / saved / failed
   feedback on every write, long-text and many-rows cases.
4. **Rows are links.** Whole row opens on click, with a hover fill and arrow on mouse devices
   only, instead of a button repeated on every row.
5. **Status is readable without colour:** dot or badge plus words.
6. **Forms:** choose each control for the question (radio for 2–5 visible choices, select for
   long lists, segmented control for modes, toggle for on/off that applies at once), label
   every field, show limits ("120 / 500"), validate on blur and on submit, errors under the
   field, keep what the user typed after a failure, disable submit only while saving.
7. **Feedback through one pattern:** every action result uses the project's agreed pattern
   (e.g. a toast). No mix of inline "Saved" text, banners and success panels.
8. **Motion with purpose:** staggered arrival (~60ms), folds by height on one shared duration,
   a newly saved row briefly highlighted. All of it off under `prefers-reduced-motion`.
9. **Layout that fits:** works at the smallest supported width and with the sidebar open; no
   horizontal scroll, no clipping. Side columns taller than the screen scroll with the page;
   only short columns may stick.
10. **Accessibility:** semantic elements, visible focus, logical tab order, labelled icon
    buttons, contrast AA, focus moved into and back from drawers and modals, live region for
    toasts.
11. **Performance:** no layout shift on load, images sized and lazy, lists paginated or
    virtualised past ~100 rows, no request waterfalls the page could avoid.
12. **Copy:** plain words, the product's own terms, sentence case for body and the design's
    case for titles, no internal jargon or IDs shown to users, error messages say what to do.
13. **Don'ts (fill from the interview):** <e.g. no boxed stat bands, no cards inside cards, no
    helper lines under headers, no "what another user sees" previews>.
14. **Say what was left out** when reporting, and log real leftover work as a gap.

### 5.17 `docs/checklists/`

Short tick lists, each one copied into PR descriptions or used by reviewers.

- **`code-review.md`:** does what the task says (read the code); server-side authorisation
  on every new route/object; input validated at the boundary; limits in UI + API + DB; no
  secrets; errors handled and surfaced through the agreed pattern; tests added (behaviour +
  role row + regression); migrations append-only and safe for staging; no unrelated changes;
  no protected (`style:`/design-backed) lines touched without approval; docs updated per §8.1;
  names and idiom match the surrounding code.
- **`new-page.md`:** design index checked; enhancement techniques 1–14 met; shared patterns
  reused; gated per control, not just per page; component tests for every state; test cases
  added to `test-cases.md`; checked at smallest width, keyboard only and reduced motion.
- **`new-endpoint.md`:** contract (method, path, request/response schema, error envelope,
  pagination); permission code declared everywhere it must be; DB policy if RLS; rate limit and
  idempotency where needed; role × route test row; behaviour, negative and boundary tests;
  consumer types updated in each consumer; OpenAPI/schema updated.
- **`release.md`:** pre-release (all checks green, regression suite run, migrations rehearsed
  against a copy of staging, env vars set, changelog written, rollback plan); release (deploy
  order: DB, then API, then frontends; smoke suite); post-release (error tracker and logs
  watched for <n> minutes, client/stakeholder told, tasks marked reported).
- **`runbooks/incident.md`:** severity levels, who to call, first 15 minutes (confirm,
  communicate, roll back or switch off the feature), data-fix rules (never ad-hoc on prod
  without a reviewed script and a backup), and a blameless write-up with the follow-up logged
  as gaps.

---

## 6. Production standards baseline

Put the items that apply into the rulebook's sections, written as rules for this project. Where
the project already does something different on purpose, keep the project's way and record it as
a settled decision. Don't silently "fix" it.

**Code quality**
- Strict typing (`strict: true`, mypy strict, etc.); no `any` / untyped escapes without a comment.
- Linter + formatter enforced by hook or CI; zero warnings policy on new code.
- Small modules with one job; business logic out of controllers and components.
- Follow the surrounding code's naming, comment density and idiom.
- No dead code, commented-out blocks or TODOs without an owner.

**Testing**
- Unit tests for logic, integration tests against a real DB for data access and authorisation,
  E2E for the critical journeys (sign-up, pay, core workflow).
- Every bug fix comes with a test that would have caught it.
- Tests are deterministic: no real network, fixed clocks, seeded data.

**Security (OWASP Top 10 / ASVS L1 minimum)**
- Authorisation checked on the server for every route and every object (no IDOR).
- Validate all input at the boundary with a schema; encode all output.
- Secrets only from env or a secrets manager; `.env.example` lists names only.
- Password hashing with argon2/bcrypt; secure, httpOnly, sameSite cookies; CSRF protection
  for cookie auth; strict CORS.
- Rate limiting on auth and expensive endpoints; account lockout or backoff.
- Dependency audit in checks; pin versions; review new dependencies.
- Webhooks verified by signature and processed idempotently.
- Audit log for permission, payment and data-export actions.

**Data**
- Migrations versioned, reviewed, append-only once deployed, reversible or with a written
  recovery plan.
- Constraints in the DB (not null, unique, FK, check) match validation in the API and UI.
- Money stored as integer minor units with currency; times stored in UTC.
- Backups automated and a restore tested.
- PII minimised, classified and excluded from logs.

**API**
- Consistent error envelope, status codes and pagination.
- Idempotency for payment and other non-repeatable writes.
- Timeouts and retries with backoff on every outbound call.
- Breaking changes versioned or coordinated across consumers in one release.

**Frontend**
- WCAG 2.2 AA: semantic HTML, labels, focus order, contrast, keyboard paths, reduced motion.
- Loading, empty and error states for every data view.
- Every action gives feedback through the project's single agreed pattern.
- Performance budget (Core Web Vitals: LCP < 2.5s, INP < 200ms, CLS < 0.1).
- No secrets or privileged logic in client bundles.

**Operations**
- Structured logs with request IDs; error tracking (Sentry or similar); uptime check.
- Health endpoint; graceful shutdown; config validated at startup (fail fast).
- Every environment reproducible from the runbooks alone.
- Release notes or changelog per deploy; rollback path tested.

**Process**
- Feature branches + reviewed PRs; protected main.
- Commit messages explain why.
- Docs updated in the same change as the behaviour they describe (§8).

---

## 7. Verification pass (before reporting done)

- [ ] Every command in every doc exists in a manifest or script. Run the safe ones (lint,
      typecheck, test, build) and note the results.
- [ ] Every path referenced exists (`ls` / glob check).
- [ ] Every env var named appears in code or `.env.example`.
- [ ] `docs/credentials.md` is git-ignored (`git check-ignore -v docs/credentials.md`).
- [ ] No secret values in any tracked file (grep for key prefixes: `sk_`, `pk_live`, `AKIA`,
      `ghp_`, `xox`, `-----BEGIN`, `postgres://` with a password).
- [ ] Every task in `tasks.md` has a Deliverable line; count table adds up.
- [ ] Every GAP has a kind, a tag and a location.
- [ ] Every task in `tasks.md` has at least one `TC-` case in `test-cases.md`; every case has
      an expected result that can be checked.
- [ ] Every API route appears in the role × route test (or is listed as a coverage gap).
- [ ] `ui-standards.md` pattern table points to files that exist.
- [ ] Rulebook rules are concrete (name files, commands, branches), not aspirational.
- [ ] Root pointer exists and names `docs/CLAUDE.md`.
- [ ] Final report lists all `TODO(owner)` items and every default you picked.

---

## 8. Maintenance protocol

Copy this section into the generated `docs/CLAUDE.md` as **"Keeping the docs true"**.

### 8.1 Update triggers: change X, update Y in the same change

| When you change… | Also update… |
|---|---|
| A task's state | `tasks.md` status marker + count table |
| Scope or a business rule (client decision) | `sources/SOURCES-OVERVIEW.md` final position, rulebook scope rules, affected tasks' blocked markers |
| A role, permission or gate | `permission-matrix.md`, every declaration site, tests |
| A route, screen or flow | `user-flow.md`, `design-index.json` if design-backed |
| A migration or schema | `runbooks/database.md` if the procedure changed; architecture data model |
| An env var, service or account | `.env.example`, `runbooks/local-setup.md`/`deploy.md`, `credentials.md` |
| A check, hook or CI step | rulebook "Checks" |
| A limit or format | UI + API schema + DB constraint together |
| A new or changed route | Role × route test row, `test-cases.md`, `checklists/new-endpoint.md` ticked |
| A new or changed page | `ui-standards.md` patterns reused, `test-cases.md`, `checklists/new-page.md` ticked |
| A bug fix | Regression test + a `TC-` case; add it to the regression suite if it was P1 |
| A new shared UI pattern | `ui-standards.md` pattern table |
| A release | `regression-suite.md` run log, changelog |
| Something found that doesn't match the plan | New `GAP-n` in `PROJECT-GAPS.md` (never a new task) |
| A gap closes | Delete the entry; move its substance into code comments or the owning doc |
| A user correction on how to work | Rulebook, as a dated settled rule |

### 8.2 Session start checklist (for agents)

1. Read `docs/CLAUDE.md`.
2. Read the current task in `tasks.md` and any blocked marker on it (trust it; don't
   re-verify unless asked).
3. Skim the GAPS headline.
4. `git status` and branch check before touching anything.

### 8.3 Refresh audit (run monthly or before each release)

- Re-run §7.
- Compare each `[x]` task with the code (code first, tests second).
- Compare `permission-matrix.md` with the actual guards and policies.
- Compare runbooks with manifests and env examples.
- Log every mismatch as a gap with kind `doc-overclaims` or `doc-understates`. Fix the
  ones the user approves.

---

## 9. Final report format

```
Docs generated for <Project> (<mode>)

Written: <n files — list>
Skipped (not applicable): <list with reason>
Defaults chosen: <list>
TODO(owner): <list — what's missing, who should supply it>
Gaps logged: <GAP ids with one line each>
Checks run: <command → result>
Next step: <e.g. "fill TODOs in runbooks/deploy.md", "confirm source priority">
```
