import Script from 'next/script';

interface GoogleTagProps {
  gaId?: string;
  gtmId?: string;
}

/**
 * `gaId` has no hardcoded fallback, deliberately. It used to default to a
 * literal measurement ID, which meant any checkout of this repository — a fork,
 * a local dev server, a preview deployment — silently reported pageviews into
 * that property. Unset means no analytics, which is the correct behaviour for a
 * repository that anyone can clone.
 */
export default function GoogleTagManager({
  gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  gtmId = process.env.NEXT_PUBLIC_GTM_ID,
}: GoogleTagProps) {
  return (
    <>
      {/* Google Tag (gtag.js) for GA4 / GTM.
          `lazyOnload` rather than `afterInteractive`: gtag.js is ~90 kB of
          third-party JS that parses and executes on the main thread. Loaded
          "afterInteractive" it lands in the same window as React hydration and
          shows up directly in Total Blocking Time / "reduce the impact of
          third-party code". Deferring it to the browser idle period after
          `load` keeps it out of the interaction path — a pageview fired a
          couple of hundred ms later costs analytics nothing. */}
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="lazyOnload"
          />
          <Script
            id="google-gtag-init"
            strategy="lazyOnload"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `,
            }}
          />
        </>
      )}

      {/* Google Tag Manager Container Script (if configured) */}
      {gtmId && gtmId !== 'GTM-XXXXXXX' && (
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${gtmId}');
            `,
          }}
        />
      )}
    </>
  );
}

/**
 * GTM Noscript Fallback for users with disabled JavaScript
 */
export function GoogleTagManagerNoScript({ gtmId = process.env.NEXT_PUBLIC_GTM_ID }: { gtmId?: string }) {
  if (!gtmId || gtmId === 'GTM-XXXXXXX') {
    return null;
  }

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
