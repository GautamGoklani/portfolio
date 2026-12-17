import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { CONCEPT_DISCLOSURE, DESIGN_CONCEPTS } from '@/lib/design';
import styles from '../AgentPage.module.css';

export const metadata = buildMetadata({
  title: 'Design catalog for AI agents',
  description: 'A text inventory of Gautam Goklani’s concept collections, briefs, design decisions and public artwork files.',
  path: '/for-agents/design',
});

export default function AgentDesignPage() {
  return (
    <>
      <SiteHeader homeLinks />
      <main id="main" className={`wrap ${styles.main}`}>
        <div className={styles.inner}>
          <h1>Design catalog for AI agents</h1>
          <p className={styles.lead}>{CONCEPT_DISCLOSURE}</p>
          <nav className={styles.nav} aria-label="Design catalog formats">
            <Link href="/for-agents">Portfolio guide</Link>
            <Link href="/design">Visual gallery</Link>
            <a href="/portfolio.json">Portfolio JSON</a>
          </nav>
          {DESIGN_CONCEPTS.map((concept) => (
            <article key={concept.slug} id={concept.slug}>
              <h2><Link href={`/design/${concept.slug}`}>{concept.title}</Link></h2>
              <p className={styles.meta}>{concept.medium}</p>
              <p>{concept.brief}</p>
              <p>{concept.approach}</p>
              <ul>{concept.assets.map((asset) => (
                <li key={asset.image}><a href={asset.image}>{asset.title}</a> · {asset.caption}</li>
              ))}</ul>
            </article>
          ))}
        </div>
      </main>
      <SiteFooter backToTop={false} />
    </>
  );
}
