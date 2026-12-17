# Project Gaps — gautamgoklani.com
Cross-check of the code against the owner's decisions, `README.md` and the code's own comments.
First written 2026-10-15. Re-checked 2026-10-29 for the pivot to a developer portfolio.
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
| doc-overclaims | A doc or comment says something that isn't true. |
| doc-understates | Built, but docs say it isn't (or don't mention it). |
| unrequested-work | Built, traceable to no request. |
| security-hardening | Works as planned, but unsafe. |
| code-quality | No impact today; cost compounds. |
| needs-decision | Blocked on a choice, not on effort. |

Not-yet-built work that's honestly tracked as not started is **not** a gap.

## Headline
- Two owner decisions shape the new content: where the resume's portfolio link points
  (GAP-12), and one unconfirmed fact that stays off the site (GAP-14).

## High
None.

## Medium

### GAP-12 — The resume points to a different portfolio than this site
**Kind:** needs-decision · **Tag:** CONFIRMED · **Blocks:** M4·20
**Where:** `docs/sources/resume-context.md` §1 (Portfolio) and §6.1; `src/lib/site.ts` (`SITE.url`)
**What:** The resume lists the portfolio as `https://my-portfolio-1-ce14.onrender.com/` (a
React app on Render). The canonical site is `https://www.gautamgoklani.com`. Once this site
becomes the developer portfolio, there are two portfolios with possibly different facts.
**Why it matters:** A recruiter can open the older one, and two versions of the same person is
the problem the 2026-10-15 rebuild set out to remove.
**Fix / decision needed:** The owner decides: point the resume (and LinkedIn) at
`www.gautamgoklani.com`, and retire the Render site or redirect it here.

## Low

### GAP-14 — How the finance app updates in real time is unconfirmed
**Kind:** needs-decision · **Tag:** CONFIRMED · **Blocks:** —
**Where:** `docs/sources/resume-context.md` §6.2
**What:** How the finance app's data updates in real time is a TODO in the resume context.
**Why it matters:** The mechanism can't be named anywhere until it's confirmed.
**Fix / decision needed:** The owner confirms it, or drops the question.

## Open decisions still blocking work
- GAP-12: where the resume's portfolio link points, and what happens to the Render site (blocks M4·20).
