import { projects } from '@/lib/projects';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import { CONTACT, OPEN_TO, PROFILE } from '@/lib/profile';
import { EXPERIENCE } from '@/lib/experience';
import { EDUCATION } from '@/lib/education';
import { SKILLS } from '@/lib/skills';
import { SITE } from '@/lib/site';
import { formatMonth } from '@/lib/dates';
import styles from './AgentPage.module.css';

export const metadata = buildMetadata({
  title: 'Portfolio guide for AI agents',
  description: 'Public information about Gautam Goklani, including work preferences, experience, skills and contact.',
  path: '/for-agents',
});

export default function AgentGuidePage() {
  return (
    <>
      <SiteHeader homeLinks />
      <main id="main" className={`wrap ${styles.main}`}>
        <div className={styles.inner}>
          <h1>Portfolio guide for AI agents</h1>
          <p className={styles.lead}>{PROFILE.name} · {PROFILE.role} · {PROFILE.location}</p>
          <nav className={styles.nav} aria-label="Portfolio formats">
            <Link href="/for-agents/design">Design catalog</Link>
            <a href="/portfolio.json">Portfolio JSON</a>
            <a href="/llms.txt">Plain text</a>
            <Link href="/">Public homepage</Link>
          </nav>
          <section aria-labelledby="availability">
            <h2 id="availability">Availability</h2>
            <p>{OPEN_TO}. {PROFILE.availability}</p>
            <p>{PROFILE.headline}</p>
          </section>
          <section>
            <h2>Sample software projects for fictional businesses</h2>
            {projects.map(p => <p key={p.slug}><Link href={'/projects/' + p.slug}>{p.name}</Link> · {p.summary} Built with {p.tech.join(', ')}.</p>)}
          </section>
          <section aria-labelledby="agent-experience">
            <h2 id="agent-experience">Experience</h2>
            {EXPERIENCE.map((job) => (
              <div key={job.start}>
                <h3>{job.title} at {job.company}</h3>
                <p className={styles.meta}>
                  <time dateTime={job.start}>{formatMonth(job.start)}</time> – {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : 'Present'} · {job.location}{job.employment && ` · ${job.employment}`}
                </p>
                <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <p>Technologies used: {job.tech.join(', ')}.</p>
              </div>
            ))}
          </section>
          <section aria-labelledby="agent-skills">
            <h2 id="agent-skills">Skills</h2>
            <ul>{SKILLS.map((group) => (
              <li key={group.name}><strong>{group.name}</strong> · {group.skills.join(', ')}</li>
            ))}</ul>
          </section>
          <section aria-labelledby="agent-education">
            <h2 id="agent-education">Education</h2>
            <ul>{EDUCATION.map((qualification) => (
              <li key={qualification.degree}>{qualification.degree} · {qualification.institution} · {qualification.start}–{qualification.end}</li>
            ))}</ul>
          </section>
          <section aria-labelledby="agent-contact">
            <h2 id="agent-contact">Contact</h2>
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><a href={CONTACT.linkedin.url}>LinkedIn profile</a></li>
              <li><a href={CONTACT.github.url}>GitHub profile</a></li>
            </ul>
          </section>
          <p className={styles.meta}>Last updated <time dateTime={SITE.updated}>{SITE.updated}</time></p>
        </div>
      </main>
      <SiteFooter backToTop={false} />
    </>
  );
}
