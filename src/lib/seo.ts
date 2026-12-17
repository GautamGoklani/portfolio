import type { Metadata } from 'next';
import { PROFILE } from './profile';
import { SITE } from './site';

/**
 * Search helpers.
 *
 * This replaced ~950 lines of keyword lists in 37 languages and per-market
 * vocabulary written for the freelancer site. A portfolio for one person in
 * one language has one honest set of terms: the draft list in
 * docs/ui-standards.md ("Search terms"), which the owner is checking against
 * real search data (task M1·3). Swap these when the checked list comes back.
 *
 * Google ignores `<meta name="keywords">`; a few smaller engines still glance
 * at it, which is the only reason this list is emitted at all.
 */
export const KEYWORDS: readonly string[] = [
  'Gautam Goklani',
  'Gautam Goklani developer',
  'full stack developer Gujarat',
  'React developer Gujarat',
  'full stack software engineer India',
  'React Node.js developer India',
  'MERN stack developer India',
  'PERN stack developer',
  'React TypeScript developer',
  'Next.js developer India',
  'frontend engineer React India',
  'full stack developer open to relocation',
  'remote full stack developer India',
];

/**
 * The Search Console HTML-tag verification token, or undefined.
 *
 * The value is only used when it looks like a real token (Google's are ~43
 * URL-safe base64 characters). The live site once emitted
 * `content="remaining"` because the env var held a stray word, and a malformed
 * tag verifies nothing.
 */
export function googleVerification(): string | undefined {
  const token = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  return token && /^[A-Za-z0-9_-]{20,}$/.test(token) ? token : undefined;
}

/**
 * Title, description, canonical and share card for a subpage.
 *
 * Next replaces `openGraph` and `twitter` whole rather than merging them with
 * the layout's, so a page that sets only `title` is shared under the homepage's
 * title and URL. Setting them here also drops the generated card, which is why
 * it's the named default image.
 */
export function buildMetadata({
  title,
  description,
  path,
  image = { url: '/opengraph-image', alt: SITE.title },
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
}): Metadata {
  const shareTitle = `${title} | ${PROFILE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: PROFILE.name,
      locale: SITE.locale,
      title: shareTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images: [image] },
  };
}
