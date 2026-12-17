'use client';

import { useEffect, useState } from 'react';
import styles from './ThemeSwitch.module.css';

/**
 * Light/dark as a switch: on means dark.
 *
 * The knob's position comes from CSS (the theme attribute and the OS
 * preference), not from React state, so it's right on first paint even before
 * this hydrates. React only tracks the state for `aria-checked`. Nothing is
 * stored until the visitor flips it, so the OS preference stays the default.
 * Same storage key and attribute as ThemeScript, which applies the choice
 * before paint on the next visit.
 */
export default function ThemeSwitch() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    const set = document.documentElement.dataset.theme;
    setDark(set ? set === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);
  }, []);

  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // Private mode. The theme still applies for this page view.
    }
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark ?? false}
      aria-label="Dark theme"
      title="Dark theme"
      className={styles.switch}
      onClick={flip}
    >
      <span className={styles.knob} aria-hidden="true" />
    </button>
  );
}
