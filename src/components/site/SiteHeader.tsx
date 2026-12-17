import { PROFILE } from '@/lib/profile';
import { NAV } from '@/lib/nav';
import BrandMark from './BrandMark';
import ThemeSwitch from './ThemeSwitch';
import MobileMenu from './MobileMenu';
import NavSpy from './NavSpy';
import styles from './SiteHeader.module.css';

/**
 * The sticky header: name, section nav, theme switch and the one header action.
 *
 * A server component. The three interactive pieces (theme, small-screen menu,
 * the current-section underline) are separate small client components, so
 * the links themselves ship as plain HTML and work with JavaScript off.
 */
export default function SiteHeader({ homeLinks = false }: { homeLinks?: boolean }) {
  const prefix = homeLinks ? '/' : '';
  return (
    <header className={styles.header}>
      <div className="wrap">
        <div className={styles.bar}>
          <a className={styles.name} href={`${prefix}#top`}>
            <BrandMark />
            {PROFILE.name}
          </a>
          <nav aria-label="Sections" className={styles.nav}>
            <ul>
              {NAV.map((item) => (
                <li key={item.id}>
                  <a href={`${prefix}#${item.id}`} data-spy={homeLinks ? undefined : item.id}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.end}>
            <ThemeSwitch />
            <a className={styles.talk} href={`${prefix}#contact`}>
              Get in touch <span aria-hidden="true">→</span>
            </a>
            <MobileMenu prefix={prefix} />
          </div>
        </div>
      </div>
      {!homeLinks && <NavSpy ids={NAV.map((item) => item.id)} />}
    </header>
  );
}
