import { buildMetadata } from '@/lib/seo';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import DesignCards from '@/components/portfolio/DesignCards';
import { CONCEPT_DISCLOSURE, DESIGN_CONCEPTS } from '@/lib/design';
import styles from './DesignIndex.module.css';

export const metadata = buildMetadata({
  title: 'Graphic design',
  description: 'Browse original concept collections in packaging, print, campaign and environmental graphic design.',
  path: '/design',
});

export default function DesignIndexPage() {
  return (
    <>
      <SiteHeader homeLinks />
      <main id="main" className={`wrap ${styles.content}`}>
        <h1>Graphic design</h1>
        <p className={styles.intro}>{DESIGN_CONCEPTS.length} collections across apparel, accessories, packaging, print and campaigns. {CONCEPT_DISCLOSURE}</p>
        <section aria-labelledby="collections-heading">
          <h2 id="collections-heading" className="sr-only">Design collections</h2>
          <DesignCards concepts={DESIGN_CONCEPTS} compact />
        </section>
      </main>
      <SiteFooter backToTop={false} />
    </>
  );
}
