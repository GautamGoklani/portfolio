/**
 * Site-level facts: the canonical origin, the search title and description,
 * and when the content last changed. Everything about the person lives in
 * profile.ts and its siblings.
 */
export const SITE = {
  name: 'Gautam Goklani',
  /**
   * When the site's content last changed meaningfully, as YYYY-MM-DD. Feeds
   * `<lastmod>` in the sitemap. It used to be the build time, which changes on
   * every deploy whether or not anything did — and Google stops trusting a
   * lastmod that is always "now". Update this when the copy does.
   */
  updated: '2026-12-18',
  /**
   * The canonical origin, and it is `www` on purpose.
   *
   * The Vercel project redirects the apex to `www` at the domain layer, before
   * any of this code runs. When next.config.ts once redirected `www` back to
   * the apex, the two produced a permanent loop (commit c701ba4). Everything
   * canonical is derived from this one string — the canonical tag, the
   * sitemap, robots, the OG URLs and the JSON-LD `@id`s — so changing it here
   * changes all of them together.
   *
   * To move to the apex: make `gautamgoklani.com` the primary domain in the
   * Vercel dashboard with no redirect, point `www` at it, then change this line
   * and the redirect in next.config.ts. Both layers have to agree.
   */
  url: 'https://www.gautamgoklani.com',
  /**
   * Name first, then the role a recruiter searches for. Under ~60 characters
   * so Google shows it whole. Uses the draft search terms in
   * docs/ui-standards.md; the owner is still checking them (task M1·3).
   */
  title: 'Gautam Goklani | Full-Stack Software Engineer',
  /** Under ~160 characters: who, where, what with, and what they're open to. */
  description:
    'Full-stack software engineer in Gujarat, India. I build websites and web apps and am available for permanent roles and freelance projects.',
  locale: 'en_US',
} as const;
