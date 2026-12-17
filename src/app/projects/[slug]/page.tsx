import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import TagList from '@/components/ui/TagList';
import { buildMetadata } from '@/lib/seo';
import { projects } from '@/lib/projects';
import Image from 'next/image';
import styles from './Project.module.css';

type Props = { params: Promise<{slug:string}> };
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return buildMetadata({
    title: project.name,
    description: project.summary,
    path: `/projects/${slug}`,
    image: { url: `/projects/${slug}.webp`, alt: `${project.name} homepage screenshot` },
  });
}

export default async function Project({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <>
    <SiteHeader homeLinks />
    <main id="main" className={`wrap ${styles.page}`}>
      <Link href="/#projects">← All projects</Link>
      <header>
        <span className="cap">Sample project · {project.type}</span>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        {project.liveUrl && <a className="action action-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer"><span>Visit site<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></span></a>}
      </header>
      <Image src={'/projects/' + project.slug + '.webp'} width={1440} height={900} sizes="100vw" priority alt={project.name + ' homepage screenshot'} />
      <h2>{project.challenge}</h2>
      <p>{project.workflow}</p>
      <h2>Engineering decisions</h2>
      <p>{project.decision}</p>
      <h2>Built with</h2>
      <div className={styles.tech}><TagList items={project.tech} label="Technologies used" /></div>
      <Link className="action action-primary" href="/#contact">Discuss a similar project →</Link>
    </main>
    <SiteFooter backToTop={false} />
  </>;
}
