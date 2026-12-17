import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import { CONCEPT_DISCLOSURE, DESIGN_CONCEPTS } from '@/lib/design';
import ArtworkGallery from './ArtworkGallery';
import styles from './DesignPage.module.css';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DESIGN_CONCEPTS.map(({ slug }) => ({ slug }));
}

async function getConcept(params: Props['params']) {
  const { slug } = await params;
  const concept = DESIGN_CONCEPTS.find((entry) => entry.slug === slug);
  if (!concept) notFound();
  return concept;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const concept = await getConcept(params);
  return buildMetadata({
    title: concept.title,
    description: concept.description,
    path: `/design/${concept.slug}`,
    image: { url: concept.assets[0].image, alt: concept.assets[0].alt },
  });
}

export default async function DesignPage({ params }: Props) {
  const concept = await getConcept(params);
  const index = DESIGN_CONCEPTS.indexOf(concept);
  const next = DESIGN_CONCEPTS[(index + 1) % DESIGN_CONCEPTS.length];

  return (
    <>
      <SiteHeader homeLinks />
      <main id="main" className={`wrap ${styles.content}`}>
        <Link className={styles.back} href="/design"><span aria-hidden="true">←</span> All graphic design</Link>
        <header className={styles.intro}>
          <div>
            <p className={`cap ${styles.medium}`}>{concept.medium}</p>
            <h1>{concept.title}</h1>
          </div>
          <div>
            <p>{concept.description}</p>
            <p className={styles.disclosure}>{CONCEPT_DISCLOSURE}</p>
          </div>
        </header>

        <section aria-labelledby="artwork-heading">
          <h2 id="artwork-heading" className="sr-only">Artwork</h2>
          <ArtworkGallery assets={concept.assets} />
        </section>

        <section className={styles.notes} aria-labelledby="design-notes-heading">
          <h2 id="design-notes-heading" className="sr-only">Design notes</h2>
          <div><h3>Brief</h3><p>{concept.brief}</p></div>
          <div><h3>Design decisions</h3><p>{concept.approach}</p></div>
        </section>

        <Link href={`/design/${next.slug}`} className={styles.next}>Next collection <span>{next.title} <span aria-hidden="true">→</span></span></Link>
      </main>
      <SiteFooter backToTop={false} />
    </>
  );
}
