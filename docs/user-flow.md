# User Flow — gautamgoklani.com

Written 2026-10-15, rewritten 2026-10-29 for the developer portfolio. This is the **target**
flow. The homepage and its graphic design collections follow
`docs/ui-standards.md` → "Page structure". The freelancer site's flow (contact form, admin
inbox, case studies) was removed on 2026-10-29; its old URLs redirect to the matching section.

The portfolio addresses two audiences. Recruiters can find work history, skills and education.
Freelance visitors can understand the work and reach out from the first screen.

## 1. Flow at a glance
```
arrive (/, an old redirected URL, a shared link with the OG card, search or an AI referral)
  → hero: name, role, location, one-line summary
  → scan: projects → experience → about → skills → education → graphic design
  → act: open LinkedIn or GitHub · email · call
```

## 2. Stage by stage

### 1. Arrive
- **Screens:** `/`, the 404 page.
- **Entry points:** the resume and LinkedIn link (see GAP-12), search results (title and
  description from the M1·3 search terms), shared links (OG card), old freelancer URLs (308 to
  `/` or a section).
- **Edge cases:** apex → www redirect. Unknown path → 404 with a link home. First paint is in
  the visitor's chosen theme.

### 2. Understand who this is (hero + about)
- The hero answers: name, "full-stack software engineer", Gujarat, India, what I build, open to
  relocation and remote. The hero links to projects, experience and contact.
- About describes how Gautam approaches products, workflows and reliability.

### 3. Review projects, experience and graphic design
- Software projects shows three sample projects. Each has a page with the problem, the engineering decisions and the tech. The card and the page both link to the live site, which opens in a new tab.
- Experience lists the published roles newest first, with dates and the main technology.
- Graphic design shows two featured concept studies and links to the full library. Each collection has multiple captioned assets, an on-page viewer and design notes.

### 4. Check the fit (skills + education)
- Skills grouped by area, with "Familiar with" labelled. Education: two entries.

### 5. Get in touch (contact)
- Links: email (`mailto:`), phone (`tel:`), LinkedIn, GitHub.
- The footer also links to the AI agent guide.
- No form, so there are no sending, success or error states.

## 3. Design vs flow
There's no design file (the code is the design). The section order is in `docs/ui-standards.md`.
Header nav: Projects, Experience and About, with Contact as a separate action.
Education has no nav link; it's reached by scrolling.

## 4. Where the code disagrees with settled decisions
Nowhere known. Open decisions are in `PROJECT-GAPS.md`.

## 5. Open questions
- GAP-12 (see `PROJECT-GAPS.md`).
