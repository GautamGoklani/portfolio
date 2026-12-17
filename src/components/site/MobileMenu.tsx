'use client';

import { useEffect, useRef, useState } from 'react';
import { NAV } from '@/lib/nav';
import styles from './MobileMenu.module.css';

/**
 * The small-screen nav: a "Menu" button that opens a full-width panel of the
 * section links plus contact.
 *
 * A disclosure, not a modal: the panel sits under the header and the page
 * behind it stays reachable, so there's no focus trap to get wrong. Escape and
 * choosing a link both close it, and Escape returns focus to the button. Hidden
 * above 820px, where the header shows the nav inline.
 */
export default function MobileMenu({ prefix }: { prefix: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className={styles.menu}>
      <button
        ref={button}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <div id="mobile-menu" className={styles.panel} hidden={!open}>
        <ul>
          {[...NAV, { id: 'contact', label: 'Get in touch' }].map((item) => (
            <li key={item.id}>
              <a href={`${prefix}#${item.id}`} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
