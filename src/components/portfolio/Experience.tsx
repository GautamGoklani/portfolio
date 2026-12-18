import { HIGHLIGHTS } from '@/lib/profile';
import Section from '@/components/ui/Section';
import TagList from '@/components/ui/TagList';
import { EXPERIENCE } from '@/lib/experience';
import { formatMonth } from '@/lib/dates';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Section id="experience" title="Experience"
      intro={`${HIGHLIGHTS[0].value} years building production web apps. Open a role for a short summary and the tools I used.`}>
      <ol className={styles.list}>
        {EXPERIENCE.map(job => (
          <li key={job.start}>
            <article aria-label={`${job.title} at ${job.company}`}>
              <details className={styles.card}>
                <summary>
                  <span className={styles.date}>
                    <time dateTime={job.start}>{formatMonth(job.start)}</time>
                    {' – '}
                    {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : 'Present'}
                  </span>
                  <span className={styles.role}>
                    <strong>{job.title}</strong>
                    <span>{job.company}</span>
                  </span>
                  <span className={styles.highlight}>{job.highlight}</span>
                  <span className={styles.toggle} aria-hidden="true" />
                </summary>
                <div className={styles.notes}>
                  <div>
                    <h3>Responsibilities</h3>
                    <p>{job.location}{job.employment && ` · ${job.employment}`}</p>
                    <ul>{job.bullets.map(text => <li key={text}>{text}</li>)}</ul>
                  </div>
                  <div className={styles.tools}>
                    <h3>Tools &amp; technologies</h3>
                    <TagList items={job.tech} label="Technologies used" />
                  </div>
                </div>
              </details>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
