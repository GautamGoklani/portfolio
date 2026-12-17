import Link from 'next/link';
import { PROFILE } from '@/lib/profile';
import BrandMark from './BrandMark';
import styles from './SiteFooter.module.css';

/**
 * Name, how the site is built, and a way back up. Contact lives in its own
 * section above. The 404 turns "Back to top" off: it's one screen tall and has
 * no `#top` anchor.
 */
export default function SiteFooter({ backToTop = true }: { backToTop?: boolean }) {
  return (
    <footer>
      <div className="wrap">
        <div className={styles.row}>
          <span className={styles.brand}>
            <BrandMark size={28} />
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <Link href="/for-agents">For AI agents</Link>
          {backToTop && (
            <a href="#top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
