# Code Review Checklist

For the owner reviewing an agent's uncommitted changes, and for an agent self-reviewing before
handing work back. Copy the boxes into the hand-back summary. Rewritten 2026-10-29.

- [ ] **Does what the task says.** The code path was read, not just the diff. The task in
      `docs/tasks.md` is named, and its Deliverable line is met.
- [ ] **No unrelated changes.** Nothing outside the task's scope; no drive-by reformatting.
- [ ] **Checks pass:** `npm run lint`, `npm run typecheck`, `npm run build`.
- [ ] **Facts are publishable.** Every visitor-facing fact is in
      `docs/sources/SOURCES-OVERVIEW.md` → "Publishable facts". Nothing confidential to an
      employer or client, no CGPA or employment gap.
- [ ] **Nothing private copied** from `docs/sources/resume-context.md` into a tracked file, and
      that file is not staged.
- [ ] **Content rules held:** no testimonials, logos, counters, skill bars, stock images,
      services or prices. Wording approved by the owner.
- [ ] **Static stays static.** No new route handler, server action, middleware or database.
- [ ] **Links.** External links use `target="_blank"` with `rel="noopener noreferrer"` and say
      they open a new tab. `liveUrl` set only for URLs that resolve.
- [ ] **No secrets.** Nothing from `.env*` or `docs/credentials.md` in code, docs or logs.
- [ ] **UI** (if touched): new tokens only (after M2·5), shared patterns reused,
      `checklists/new-page.md` ticked.
- [ ] **Redirects** (if touched): in `next.config.ts`, one hop to the final destination,
      apex → www rule untouched.
- [ ] **Tests / cases:** `TC-` cases added or updated in `testing/test-cases.md` (tests too, once M4 lands).
- [ ] **Docs updated** per the trigger table in `docs/CLAUDE.md` → "Keeping the docs true".
- [ ] **Comments explain why**, matching the density and tone of the surrounding code. No stale
      comments about the freelancer site left behind.
- [ ] **Task list:** only status, blocked marker, pointer and count table changed.
- [ ] **Left uncommitted**, with a summary for the owner.
