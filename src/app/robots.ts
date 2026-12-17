import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

/**
 * Crawler policy.
 *
 * Two groups, and the second one is the newer question. Search crawlers get the
 * whole site; there's nothing private to fence off since the admin area and the
 * API were removed (task M3·13). Assistant and training crawlers — GPTBot,
 * ClaudeBot, PerplexityBot and the rest — are named explicitly and allowed,
 * under the same rules.
 *
 * Naming them rather than leaving them to the `*` rule is the point. They are
 * already covered by the wildcard, so this changes nothing today; what it does
 * is put the decision in the file, so that turning one off later is an edit to
 * a line that already exists rather than a policy that has to be invented under
 * pressure. Allowing them is the deliberate choice: a recruiter asking an
 * assistant about this person should get the facts on this page, and the site
 * serves /llms.txt so those facts arrive in a clean form.
 */

/**
 * Crawlers whose behaviour is worth stating rather than inheriting.
 *
 * Google-Extended and Applebot-Extended are training-only controls — they do
 * not affect Search or Siri results, which is why allowing them costs nothing
 * in ranking terms.
 */
const ASSISTANT_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'Claude-SearchBot',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'Bingbot',
  'meta-externalagent',
  'Amazonbot',
  'YouBot',
  'cohere-ai',
  'Diffbot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ASSISTANT_CRAWLERS,
        allow: '/',
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    // No `host`: it is a Yandex-only directive, and Google's robots.txt report
    // lists it as an unrecognised rule.
  };
}
