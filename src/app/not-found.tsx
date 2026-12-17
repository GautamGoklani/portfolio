import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '@/components/site/SiteFooter';
import BrandMark from '@/components/site/BrandMark';
import { PROFILE } from '@/lib/profile';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

/**
 * One plain sentence and a way home, in the same oversized type as the name on
 * the homepage. The old site's routes redirect in next.config.ts, so a visitor
 * lands here only from a mistyped or truly dead link. No section nav: its
 * anchors only exist on the homepage.
 */
export default function NotFound() {
  return (
    <>
      <header className="wrap">
        <div className={`cap ${styles.bar}`}>
          <Link className={styles.brand} href="/"><BrandMark />{PROFILE.name}</Link>
        </div>
      </header>
      <main id="main" className="wrap">
        <p className={`cap ${styles.code}`}>(404)</p>
        <h1 className={styles.title}>
          Not found<span className={styles.dot} aria-hidden="true">.</span>
        </h1>
        <div className={styles.row}>
          <p className={styles.text}>This page doesn&apos;t exist. The link may be out of date.</p>
          <Link className="action action-primary" href="/">
            Go to the homepage <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>
      <SiteFooter backToTop={false} />
    </>
  );
}
