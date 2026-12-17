import Section from '@/components/ui/Section';
import { PROFILE, PRINCIPLES } from '@/lib/profile';
import styles from './About.module.css';

/**
 * Who I am in a lead sentence and two short paragraphs, then how I work as
 * three principles (product thinking, workflows, reliability).
 */
export default function About({ children }: { children: React.ReactNode }) {
  const [lead, ...rest] = PROFILE.about;
  return (
    <Section id="about" title="About">
      <div className={styles.body}>
        <div>
          <p className={styles.lead}>{lead}</p>
          {rest.map((paragraph) => <p key={paragraph} className={styles.text}>{paragraph}</p>)}
        </div>
        <ul className={styles.principles} aria-label="How I work">
          {PRINCIPLES.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.background}>{children}</div>
    </Section>
  );
}
