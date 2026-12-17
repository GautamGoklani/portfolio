'use client';

import Image from 'next/image';
import { useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import type { DesignConcept } from '@/lib/design';
import styles from './DesignPage.module.css';

export default function ArtworkGallery({ assets }: { assets: DesignConcept['assets'] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const [index, setIndex] = useState(0);
  const current = assets[index];

  function openArtwork(event: MouseEvent<HTMLAnchorElement>, assetIndex: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setIndex(assetIndex);
    dialog.current.showModal();
    closeButton.current?.focus();
  }

  function step(direction: number) {
    setIndex((last) => (last + direction + assets.length) % assets.length);
  }

  function onViewerKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  }

  return (
    <>
      <div className={styles.assets}>
        {assets.map((asset, assetIndex) => (
          <figure key={asset.image} className={styles.figure}>
            <Image src={asset.image} alt={asset.alt} width={1200} height={800} priority={assetIndex === 0} />
            <figcaption className={styles.caption}>
              <h3>{asset.title}</h3>
              <p>{asset.caption}</p>
              <a href={asset.image} onClick={(event) => openArtwork(event, assetIndex)}>
                View full size<span className="sr-only"> ({asset.title})</span>
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        className={styles.viewer}
        ref={dialog}
        aria-labelledby="artwork-viewer-title"
        aria-describedby="artwork-viewer-caption"
        onKeyDown={onViewerKey}
        onClose={() => opener.current?.focus({ preventScroll: true })}
      >
        <div className={styles.viewerLayout}>
          <div className={styles.viewerHeader}>
            <div aria-live="polite" aria-atomic="true">
              <p className="cap">Artwork {index + 1} of {assets.length}</p>
              <h2 id="artwork-viewer-title">{current.title}</h2>
            </div>
            <button type="button" className="action" ref={closeButton} onClick={() => dialog.current?.close()}>Close</button>
          </div>
          <Image src={current.image} alt={current.alt} width={1200} height={800} className={styles.viewerImage} />
          <p id="artwork-viewer-caption" className={styles.viewerCaption}>{current.caption}</p>
          <div className={styles.viewerActions}>
            <button type="button" className="action" onClick={() => step(-1)}><span aria-hidden="true">←</span> Previous</button>
            <button type="button" className="action" onClick={() => step(1)}>Next <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
