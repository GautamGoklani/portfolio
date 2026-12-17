'use client';

import { useEffect } from 'react';

/**
 * Marks the nav link for the section being read with `aria-current="true"`.
 *
 * It finds links by `data-spy` instead of taking refs, so the header stays a
 * server component. The observer band is a thin strip a third of the way down
 * the viewport: only one section can cross it at a time, so there's no tie to
 * break. Above the first section (the hero) nothing is marked.
 */
export default function NavSpy({ ids }: { ids: readonly string[] }) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const links = document.querySelectorAll<HTMLAnchorElement>('[data-spy]');
    const mark = (id: string | null) =>
      links.forEach((link) => {
        if (link.dataset.spy === id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) mark(entry.target.id);
        }
      },
      { rootMargin: '-33% 0px -66% 0px' }
    );
    sections.forEach((section) => observer.observe(section));

    // Clear the current section when the visitor returns to the hero.
    const onScroll = () => {
      if (sections[0] && window.scrollY < sections[0].offsetTop - window.innerHeight / 3) mark(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids]);

  return null;
}
