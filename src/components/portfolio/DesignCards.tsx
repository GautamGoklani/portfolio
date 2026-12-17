'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { DesignConcept } from '@/lib/design';
import styles from './GraphicDesign.module.css';

const groups: Record<string, string[]> = {
  All: [],
  Products: ['rove-form', 'tandem-objects', 'foldwater'],
  Editorial: ['margin', 'open-current'],
  Events: ['field-atlas', 'common-ground', 'night-signal'],
};

function Preview({ concept }: { concept: DesignConcept }) {
  const [index, setIndex] = useState(0);
  const asset = concept.assets[index];
  const count = concept.assets.length;
  return (
    <div className={styles.preview}>
      <Link href={`/design/${concept.slug}`} aria-label={`Explore ${concept.title} artwork`}>
        <Image key={asset.image} src={asset.image} alt={asset.alt} width={1200} height={800} />
      </Link>
      <div className={styles.controls}>
        <button aria-label={`Previous ${concept.title} preview`} onClick={() => setIndex((index + count - 1) % count)}>←</button>
        <span aria-live="polite"><span className="sr-only">{asset.title} </span>{index + 1} / {count}</span>
        <button aria-label={`Next ${concept.title} preview`} onClick={() => setIndex((index + 1) % count)}>→</button>
      </div>
    </div>
  );
}

export default function DesignCards({ concepts, compact = false }: { concepts: readonly DesignConcept[]; compact?: boolean }) {
  const [group, setGroup] = useState('All');
  const visible = group === 'All' ? concepts : concepts.filter(item => groups[group].includes(item.slug));
  return (
    <>
    {compact && <div className={styles.filters}>
      {Object.keys(groups).map(label => <button className="action" key={label} aria-pressed={group === label} onClick={() => setGroup(label)}>{label}</button>)}
      <span aria-live="polite">{visible.length} collections</span>
    </div>}
    <div className={`${styles.gallery} ${compact ? styles.compact : ''}`}>
      {visible.map((concept) => (
        <article className={styles.piece} key={concept.slug}>
          <Preview concept={concept} />
          <Link href={`/design/${concept.slug}`} aria-labelledby={`design-${concept.slug}`}>
            <div className={styles.caption}>
              <p className={`cap ${styles.medium}`}>{concept.medium}</p>
              <h3 className={styles.title} id={`design-${concept.slug}`}>{concept.title}</h3>
              <p>{concept.description}</p>
              <span className={styles.view}>View collection <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
    </>
  );
}
