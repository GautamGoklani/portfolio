import type { NextConfig } from 'next';
import bundleAnalyzer from '@next/bundle-analyzer';

/**
 * Wrapped, not enabled. `ANALYZE=1 npm run build` (or `npm run analyze`) writes
 * the treemaps to .next/analyze and opens them; every other build is untouched,
 * so this costs nothing in CI or on Vercel.
 *
 * It is wired in permanently rather than installed when needed because the
 * useful question is not "how big is the bundle" — `next build` already prints
 * that — but "what changed and why", and that question always arrives after the
 * commit that caused it.
 */
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === '1',
});

const nextConfig: NextConfig = {

  /**
   * Not `output: 'export'`, although every route is static.
   *
   * It was ruled out while the contact form needed a route handler. That's gone
   * (task M3·13: contact is links only), and every page now prerenders, so a
   * static export would build. It stays off because Vercel serves the default
   * output from its CDN just the same, and the default keeps the generated
   * routes (OG images, sitemap, llms.txt) and these redirects working without
   * a second hosting mode to reason about.
   */

  images: {
    /**
     * The runtime image optimizer is off.
     *
     * Every image is a file in `/public`, so there's nothing to optimise at
     * request time that couldn't be done once when the file was added. Since `<Image>` is only ever pointed at files in `/public`, `unoptimized`
     * makes it emit a plain `<img>` at the static path, served straight from
     * the CDN. Width, height and sizes still control layout, so nothing about
     * cumulative layout shift changes.
     *
     * If a remote image is ever added it needs `remotePatterns` here **and** a
     * real optimizer before this can be removed.
     */
    unoptimized: true,
  },

  /**
   * Every URL the older sites had, redirected rather than 404'd.
   *
   * The freelancer site had case studies under `/work`, and before that
   * `/samples`, `/services/:region` and `/developer`. They were real, indexed
   * URLs; letting them 404 would throw away their links and bookmarks. All of
   * that work is gone from the developer portfolio (task M3·14), so each goes
   * to the closest section of the one page, in a single hop: a chain of
   * redirects costs a round trip per hop and Google follows only a few.
   *
   * Permanent (308), because none of these are coming back.
   */
  async redirects() {
    return [
      /**
       * apex → www, 308. The direction is the whole point of this block.
       *
       * It used to be the reverse, and the reverse was a live outage: the
       * Vercel project redirects the apex to `www` at the domain layer, this
       * rule sent `www` back to the apex, and every visitor bounced between the
       * two hosts until the browser stopped with ERR_TOO_MANY_REDIRECTS. The
       * domain layer runs before this code, so it always won the first hop and
       * no deploy could break the cycle — the app was unreachable on the custom
       * domain entirely while the .vercel.app URL served fine.
       *
       * Pointed the same way as the dashboard, this rule now never fires: the
       * apex is redirected before a request reaches the app. It is kept for the
       * reason it was written — a redirect that exists only in a hosting
       * dashboard is invisible to anyone reading the repo, survives no
       * migration and cannot be reviewed in a diff — and because it is the
       * thing that makes the loop impossible to reintroduce by accident. A
       * future edit that flips it back has to flip the comment above it too.
       *
       * SITE.url in lib/site.ts is the `www` host and every canonical tag
       * points there. A canonical that disagrees with the redirect target is
       * the classic way to split a site's ranking signal across two hostnames,
       * so these two move together or not at all.
       */
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'gautamgoklani.com' }],
        destination: 'https://www.gautamgoklani.com/:path*',
        permanent: true,
      },

      // Send visitors following old case-study links to the work history.
      { source: '/work', destination: '/#experience', permanent: true },
      { source: '/work/:slug', destination: '/#experience', permanent: true },
      { source: '/samples', destination: '/#experience', permanent: true },
      { source: '/samples/:slug', destination: '/#experience', permanent: true },

      // Services and regional landing pages: no services any more.
      { source: '/services', destination: '/', permanent: true },
      { source: '/services/:region', destination: '/', permanent: true },

      // The old recruiter route.
      { source: '/developer', destination: '/#experience', permanent: true },

      // Sample projects replaced on 2026-12-16 by the three on the homepage.
      { source: '/projects/rove-shop', destination: '/#projects', permanent: true },
      { source: '/projects/tallydesk', destination: '/#projects', permanent: true },
      { source: '/projects/nook', destination: '/#projects', permanent: true },

      // Renamed on 2026-12-18 to match the name on its live site.
      { source: '/projects/aavara-retreat', destination: '/projects/maison-solea', permanent: true },

      // The removed admin area and contact API (task M3·13) 404 rather than
      // redirect: there is nothing for a person to land on, and a redirect
      // would tell scanners the paths still mean something.
    ];
  },

  /**
   * `experimental.optimizePackageImports` was set to `['gsap']`. GSAP is not a
   * dependency of this project and has not been for some time — the option was
   * telling the compiler to optimise imports from a package that does not
   * exist. Removed rather than repointed: nothing here has a barrel file large
   * enough to be worth it.
   *
   * Also not set, deliberately: `eslint.ignoreDuringBuilds`. It was measured —
   * skipping lint during `next build` saved about two seconds of a seventy-
   * second build, inside the run-to-run noise, in exchange for dropping lint as
   * a gate before deploy. Not a trade worth making.
   */
};

export default withBundleAnalyzer(nextConfig);
