import { SKILLS } from '@/lib/skills';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Skills</h2>
      <p className={styles.intro}>I work on the parts people use and the systems behind them, and I test how they behave before release.</p>
      <div className={styles.groups}>
        {SKILLS.map((group) => (
          <div key={group.name} className={`${styles.group} ${group.familiar ? styles.familiar : ''}`}>
            <h3 className={styles.name}>{group.name}</h3>
            <ul className={styles.items}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
