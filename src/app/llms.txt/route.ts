import { projects } from '@/lib/projects';
import { SITE } from '@/lib/site';
import { PROFILE, PRINCIPLES, CONTACT, OPEN_TO } from '@/lib/profile';
import { EXPERIENCE } from '@/lib/experience';
import { DESIGN_CONCEPTS, CONCEPT_DISCLOSURE } from '@/lib/design';
import { SKILLS } from '@/lib/skills';
import { EDUCATION } from '@/lib/education';
import { formatMonth } from '@/lib/dates';

export const dynamic = 'force-static';

/**
 * llms.txt — a plain-text summary for language models, following the
 * llmstxt.org convention.
 *
 * Generated from the same constants as the page, so it can't say anything the
 * page doesn't, and it follows the same wording rules: nothing confidential to
 * an employer or client.
 */
export function GET() {
  const lines: string[] = [
    `# ${PROFILE.name}`,
    '',
    `> ${PROFILE.role} in ${PROFILE.location}. ${PROFILE.availability}`,
    `> Open to ${OPEN_TO.toLowerCase()}.`,
    '',
    '## Site formats',
    `- [Portfolio guide for AI agents](${SITE.url}/for-agents)`,
    `- [Design catalog with every artwork file](${SITE.url}/for-agents/design)`,
    `- [Structured portfolio data](${SITE.url}/portfolio.json)`,
    '',
    ...PROFILE.about,
    '',
    '## How I work',
    ...PRINCIPLES.map((p) => `- ${p.title}: ${p.text}`),
    '',
    '## Sample software projects for fictional businesses',
    ...projects.map(p => `- [${p.name}](${SITE.url}/projects/${p.slug}) — ${p.summary} Built with ${p.tech.join(', ')}.`),
    '',
    '## Experience',
    ...EXPERIENCE.flatMap((job) => [
      `### ${job.title}, ${job.company} (${formatMonth(job.start)} – ${job.end ? formatMonth(job.end) : 'Present'}, ${job.location}${job.employment ? ', ' + job.employment : ''})`,
      ...job.bullets.map((b) => `- ${b}`),
      `- Tech: ${job.tech.join(', ')}`,
      '',
    ]),
    '## Graphic design',
    CONCEPT_DISCLOSURE,
    ...DESIGN_CONCEPTS.flatMap((concept) => [
      `- [${concept.title}](${SITE.url}/design/${concept.slug}) (${concept.medium}). ${concept.description}`,
      ...concept.assets.map((asset) => `  - [${asset.title}](${SITE.url}${asset.image}): ${asset.caption}`),
    ]),
    '',
    '## Skills',
    ...SKILLS.map((g) => `- ${g.name}: ${g.skills.join(', ')}`),
    '',
    '## Education',
    ...EDUCATION.map((e) => `- ${e.degree}, ${e.institution} (${e.start}–${e.end})`),
    '',
    '## Contact',
    `- Email: ${CONTACT.email}`,
    `- Phone: ${CONTACT.phone}`,
    `- LinkedIn: ${CONTACT.linkedin.url}`,
    `- GitHub: ${CONTACT.github.url}`,
    `- Website: ${SITE.url}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
