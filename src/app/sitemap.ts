import { projects } from '@/lib/projects';
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { DESIGN_CONCEPTS } from '@/lib/design';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(SITE.updated),
      changeFrequency: 'monthly',
      priority: 1,
      // `x-default` only, matching the homepage metadata. Declaring a language
      // that has no translated route would invalidate the hreflang cluster.
      alternates: { languages: { 'x-default': SITE.url } },
    },
    ...['/design', '/for-agents', '/for-agents/design'].map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date(SITE.updated),
    })),
    ...projects.map(({ slug }) => ({
      url: `${SITE.url}/projects/${slug}`,
      lastModified: new Date(SITE.updated),
    })),
    ...DESIGN_CONCEPTS.map(({ slug }) => ({
      url: `${SITE.url}/design/${slug}`,
      lastModified: new Date(SITE.updated),
    })),
  ];
}
