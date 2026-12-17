import { SITE } from './site';
import { PROFILE, CONTACT } from './profile';
import { SKILLS } from './skills';

/**
 * JSON-LD builders.
 *
 * Structured data is a formal assertion to a search engine, so everything
 * here is derived from the content constants and nothing unverifiable goes in.
 *
 * Deliberately absent from the Person:
 * - `worksFor` and `alumniOf`. Organizations are named only in the experience
 *   section (owner, 2026-10-29), and schema is SEO text like any other.
 * - `telephone`. The number is on the page for people; putting it in machine
 *   readable markup mostly helps scrapers.
 * - Any rating, review or offer: there's nothing to rate or sell.
 */

const PERSON_ID = `${SITE.url}/#person`;
const SITE_ID = `${SITE.url}/#website`;

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PROFILE.name,
    url: SITE.url,
    email: `mailto:${CONTACT.email}`,
    jobTitle: PROFILE.role,
    description: SITE.description,
    // Core skills only; "Familiar with" is working knowledge, not a claim.
    knowsAbout: SKILLS.filter((group) => !group.familiar).flatMap((group) => group.skills),
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    // Both URLs were supplied by the owner and are linked on the page.
    sameAs: [CONTACT.linkedin.url, CONTACT.github.url],
  };
}

/**
 * The node for the site as a whole, emitted on the homepage.
 *
 * No `potentialAction`/`SearchAction`: there is no site search, and declaring
 * one that resolves to a 404 is worse than leaving it out.
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID },
  };
}

/**
 * Serialises a schema for a `<script type="application/ld+json">`.
 *
 * The `<` escape is not optional. A literal `</script>` inside any string in
 * the payload closes the tag early and the rest becomes markup. Escaping every
 * `<` is the cheap, total fix.
 */
export function jsonLd(schema: unknown): string {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}
