import type { Metadata, Viewport } from 'next';
import { Inter, Nunito } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SITE } from '@/lib/site';
import { PROFILE } from '@/lib/profile';
import { KEYWORDS, googleVerification } from '@/lib/seo';
import { getPersonSchema, jsonLd } from '@/lib/structured-data';
import GoogleTagManager, {
  GoogleTagManagerNoScript,
} from '@/components/analytics/GoogleTagManager';
import ThemeScript from '@/components/site/ThemeScript';
import './globals.css';

/**
 * Every family is self-hosted by `next/font`: no third-party font request,
 * no layout shift, no consent question about Google Fonts. Inter sets the body
 * text and Nunito the display type.
 *
 * `display: swap` on each: a portfolio that renders nothing for 300ms while a
 * font loads is a worse first impression than one that reflows once.
 */
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

/**
 * The display face for the name, headings and figures.
 */
const grotesk = Nunito({
  subsets: ['latin'],
  display: 'swap',
  weight: 'variable',
  variable: '--font-grotesk',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${PROFILE.name}`,
  },
  description: SITE.description,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: SITE.url }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  // Google ignores this tag; a few smaller engines still glance at it. See seo.ts.
  keywords: [...KEYWORDS],
  category: 'Software engineering',
  // No `alternates` here. A canonical set in the root layout is inherited by
  // every route that does not set its own, which quietly points them all at
  // the homepage. The homepage declares its own in app/page.tsx.
  openGraph: {
    type: 'website',
    siteName: PROFILE.name,
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    locale: SITE.locale,
    // No `images`: app/opengraph-image.tsx supplies the card and Next injects
    // the tags. Setting them here would override that convention.
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    // No `creator` or `site`: the handle they used to hold was guessed, and a
    // wrong one attributes this site to whoever does own it.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  // Autodetection turns years and version strings into tel: links on iOS. The
  // real phone number is already an explicit tel: link in the contact section.
  formatDetection: { telephone: false, date: false, address: false },
  referrer: 'origin-when-cross-origin',
  // Only emitted when the env var holds a real token. See googleVerification().
  ...(googleVerification() ? { verification: { google: googleVerification() } } : {}),
  // All drawn from public/favicon.svg, the mark in the header (`npm run icons`).
  // Favicons are cached by URL, and Google was still showing the old freelancer
  // site's red dot, so the URL carries a version. Raise it only when the mark
  // itself changes: Google asks for a stable favicon URL.
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '48x48', type: 'image/x-icon' },
      { url: '/favicon.svg?v=2', sizes: 'any', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png?v=2',
  },
  // No `manifest` field: app/manifest.ts generates /manifest.webmanifest and
  // Next injects the <link> for it. Setting both emits the tag twice.
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Both values are declared so the browser paints the correct chrome colour
  // before the theme script runs. They match --color-bg in each theme.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fff5d9' },
    { media: '(prefers-color-scheme: dark)', color: '#10281e' },
  ],
  colorScheme: 'light dark',
};

/** Person schema lives on every page — it identifies the site, not a route. */
const personSchema = jsonLd(getPersonSchema());

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personSchema }} />
      </head>
      <body>
        {/* The GTM noscript iframe must be the first thing in <body>, per
            Google's own installation instructions — it is the only path by
            which a JavaScript-disabled visitor is counted. It renders nothing
            at all when NEXT_PUBLIC_GTM_ID is unset. */}
        <GoogleTagManagerNoScript />

        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {children}

        <GoogleTagManager />
        {/* Rendered only in a Vercel build (Vercel sets VERCEL=1 at build time).
            Their scripts are served from /_vercel/* on Vercel alone; anywhere
            else (local `npm start`, the e2e and Lighthouse runs) each request
            404s and logs a console error, which an earlier note here missed. */}
        {process.env.VERCEL === '1' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
