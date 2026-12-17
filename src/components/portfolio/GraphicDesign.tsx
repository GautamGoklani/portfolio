import Image from 'next/image';
import Link from 'next/link';
import { CONCEPT_DISCLOSURE, DESIGN_CONCEPTS } from '@/lib/design';
import styles from './GraphicDesign.module.css';

export default function GraphicDesign() {
  return (
    <section id="graphic-design" className={`wrap ${styles.aside}`} aria-labelledby="graphic-design-heading">
      <div>
        <span className="cap">On the side</span>
        <h2 id="graphic-design-heading" className="stroke">Graphic design</h2>
        <p>{CONCEPT_DISCLOSURE}</p>
        <Link className="action" href="/design">Browse all {DESIGN_CONCEPTS.length} collections →</Link>
      </div>
      <div className={styles.prints}>
        {DESIGN_CONCEPTS.slice(0,2).map(({title,slug,assets}) =>
          <Link href={'/design/'+slug} key={slug}>
            <Image src={assets[0].image} width={300} height={200} alt={assets[0].alt} />
            <h3>{title}</h3>
          </Link>)}
      </div>
    </section>
  );
}
