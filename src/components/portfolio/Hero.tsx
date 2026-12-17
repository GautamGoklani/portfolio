import { OPEN_TO, PROFILE } from '@/lib/profile';
import LocalTime from '@/components/site/LocalTime';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div id="top" className={`wrap ${styles.hero}`}>
      <h1>Hi, I’m <span>{PROFILE.name}.</span></h1>
      <p>Full-stack software engineer based in {PROFILE.location}.</p>
      <p className={styles.lead}>{PROFILE.headline}</p>
      <a className={styles.demo} href="#projects">Explore my software projects <span aria-hidden="true">↓</span></a>
      <div className={styles.desk}>
        <a href="#experience" className={styles.folder}>
          <strong>Hiring?</strong>
          <span>See my experience <i aria-hidden="true">↓</i></span>
        </a>
        <a href="#contact" className={styles.folder}>
          <strong>Have a project?</strong>
          <span>Tell me about it <i aria-hidden="true">↓</i></span>
        </a>
      </div>
      <div className={styles.info}>{OPEN_TO} · {PROFILE.availability.replace(/\.$/, '')} · <LocalTime /></div>
    </div>
  );
}
