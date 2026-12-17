import { projects } from '@/lib/projects';
import { CONTACT, HIGHLIGHTS, OPEN_TO, PROFILE } from '@/lib/profile';
import { DESIGN_CONCEPTS, CONCEPT_DISCLOSURE } from '@/lib/design';
import { EXPERIENCE } from '@/lib/experience';
import { EDUCATION } from '@/lib/education';
import { SKILLS } from '@/lib/skills';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    name: PROFILE.name,
    role: PROFILE.role,
    location: PROFILE.location,
    summary: PROFILE.headline,
    about: PROFILE.about,
    workPreferences: [OPEN_TO, PROFILE.availability],
    highlights: HIGHLIGHTS,
    experience: EXPERIENCE,
    education: EDUCATION,
    skills: SKILLS,
    contact: {
      email: CONTACT.email,
      phone: CONTACT.tel,
      linkedin: CONTACT.linkedin.url,
      github: CONTACT.github.url,
    },
    developmentConcepts: projects.map(({slug,name,type,summary,tech}) => ({name,type,summary,tech,sampleData:true,url: `${SITE.url}/projects/${slug}`})),
    designs: {
      disclosure: CONCEPT_DISCLOSURE,
      collections: DESIGN_CONCEPTS.map((concept) => ({
        ...concept,
        url: `${SITE.url}/design/${concept.slug}`,
        assets: concept.assets.map((asset) => ({
          ...asset,
          image: new URL(asset.image, SITE.url).href,
        })),
      })),
    },
    updated: SITE.updated,
    links: {
      homepage: SITE.url,
      designGallery: `${SITE.url}/design`,
      agentGuide: `${SITE.url}/for-agents`,
      agentDesignCatalog: `${SITE.url}/for-agents/design`,
      plainText: `${SITE.url}/llms.txt`,
    },
  });
}
