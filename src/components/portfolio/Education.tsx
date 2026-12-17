import { EDUCATION } from '@/lib/education';
import styles from './Education.module.css';

/** Two ruled lines: qualification, institution, years. */
export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <ul>
        {EDUCATION.map((item) => (
          <li key={item.degree} className={styles.row}>
            <h3 className={styles.degree}>{item.degree}</h3>
            <span className={styles.school}>{item.institution}</span>
            <span className={`cap ${styles.years}`}>
              <time dateTime={String(item.start)}>{item.start}</time>–
              <time dateTime={String(item.end)}>{item.end}</time>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
