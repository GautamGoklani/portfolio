import Image from 'next/image';
import Link from 'next/link';
import Section from '@/components/ui/Section';
import { projects } from '@/lib/projects';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <Section id="projects" title="Software projects" intro="I built these three sample projects to explore booking and ordering workflows. They use fictional businesses, sample data and AI-assisted imagery.">
      {projects.map((project, index) => (
        <article className={styles.row} key={project.slug}>
          <div className={styles.preview}>
            <Image src={`/projects/${project.slug}.webp`} width={1440} height={900} sizes="(max-width: 740px) 100vw, 55vw" alt={project.name + ' homepage screenshot'} />
          </div>
          <div className={styles.body}>
            <span className="cap">0{index + 1} / Sample project · {project.type}</span>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className={styles.actions}>
              <Link href={`/projects/${project.slug}`} aria-label={`View project for ${project.name}`}>View project →</Link>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit site<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>}
            </div>
          </div>
        </article>
      ))}
    </Section>
  );
}
