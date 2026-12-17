import { projects } from '../src/lib/projects';
import { test, expect, type Page } from '@playwright/test';
import sharp from 'sharp';

/**
 * Smoke suite for the developer portfolio. Each test names the TC- case it
 * automates in docs/testing/test-cases.md.
 *
 * Expected values come from the content constants, not from copies of them,
 * so a content edit doesn't break the suite and a broken render still does.
 * Nothing here visits an external site: links are checked by `href`, and
 * whether the live URLs resolve is a manual pre-launch check (TC-REL-001).
 */
import { PROFILE, CONTACT } from '../src/lib/profile';
import { EXPERIENCE } from '../src/lib/experience';
import { CONCEPT_DISCLOSURE, DESIGN_CONCEPTS } from '../src/lib/design';
import { SKILLS } from '../src/lib/skills';
import { NAV } from '../src/lib/nav';
import { SITE } from '../src/lib/site';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) <= 820;

test.describe('homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('renders every section in order (TC-HOME-001)', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText(PROFILE.name.split(' ')[0]);
    const headings = await page.getByRole('heading', { level: 2 }).allInnerTexts();
    expect(headings.map((h) => h.trim().toLowerCase())).toEqual([
      'software projects',
      'experience',
      'about',
      'skills',
      'education',
      'graphic design',
      'get in touch',
    ]);
  });

  test('has no horizontal scroll (TC-HOME-007)', async ({ page }) => {
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  test('graphic design artwork loads with its concept label (TC-HOME-004)', async ({ page }) => {
    const gallery = page.getByRole('region', { name: 'Graphic design' });
    await expect(gallery).toContainText(CONCEPT_DISCLOSURE);
    await expect(gallery.getByRole('heading', { level: 3 })).toHaveText(DESIGN_CONCEPTS.slice(0, 2).map(({ title }) => title));
    const artwork = gallery.getByRole('img');
    await expect(artwork).toHaveCount(2);
    for (const image of await artwork.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
  });

  test('each design collection shows all its artwork and links back to the gallery (TC-DESIGN-001)', async ({ page }) => {
    await page.getByRole('link', { name: /Browse all .* collections/ }).click();
    await expect(page.getByRole('region', { name: 'Design collections' }).getByRole('article')).toHaveCount(DESIGN_CONCEPTS.length);
    for (const concept of DESIGN_CONCEPTS) {
      await page.getByRole('link', { name: concept.title, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/design/${concept.slug}$`));
      await expect(page.getByRole('heading', { level: 1, name: concept.title })).toBeVisible();
      const artwork = page.getByRole('region', { name: 'Artwork' });
      await expect(artwork.getByRole('img')).toHaveCount(concept.assets.length);
      for (const asset of concept.assets) {
        const image = artwork.getByRole('img', { name: asset.alt });
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        await expect(artwork.getByRole('link', { name: new RegExp(`View full size.*${asset.title}`) })).toHaveAttribute('href', asset.image);
      }
      await page.getByRole('link', { name: 'All graphic design' }).click();
      await expect(page).toHaveURL(/\/design$/);
    }
  });

  test('technical skills are visible without a click (TC-HOME-012)', async ({ page }) => {
    const skills = page.getByRole('region', { name: 'Skills', exact: true });
    await expect(skills.getByRole('heading', { level: 3 })).toHaveText(SKILLS.map(({ name }) => name));
    await expect(skills.getByRole('heading', { name: 'Frontend' })).toBeVisible();
  });

  test('artwork viewer supports arrow keys and restores focus on Escape (TC-DESIGN-001)', async ({ page }) => {
    await page.goto('/design/foldwater');
    const open = page.getByRole('link', { name: 'View full size (Can labels)' });
    await open.click();
    const viewer = page.getByRole('dialog', { name: 'Can labels' });
    await expect(viewer).toBeVisible();
    await expect(viewer.getByRole('button', { name: 'Close' })).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('dialog', { name: 'Retail carton' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(open).toBeFocused();
  });

  test('lists the jobs newest first with machine-readable dates (TC-HOME-003)', async ({ page }) => {
    const jobs = page.locator('#experience article');
    await expect(jobs).toHaveCount(EXPERIENCE.length);
    for (const [i, job] of EXPERIENCE.entries()) {
      await expect(jobs.nth(i)).toContainText(job.company);
      await expect(jobs.nth(i).locator(`time[datetime="${job.start}"]`)).toHaveCount(1);
    }
  });

  test('contact links point at the published details (TC-HOME-006)', async ({ page }) => {
    const contact = page.locator('#contact');
    await expect(contact.locator(`a[href="mailto:${CONTACT.email}"]`)).toHaveCount(1);
    await expect(contact.locator(`a[href="tel:${CONTACT.tel}"]`)).toHaveCount(1);
    for (const url of [CONTACT.linkedin.url, CONTACT.github.url]) {
      const link = contact.locator(`a[href="${url}"]`);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });

  test('skip link moves to the main content (TC-UI-004)', async ({ page }) => {
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveText('Skip to content');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('nav links reach their sections and mark the current one (TC-HOME-002)', async ({ page }) => {
    test.skip(isMobile(page), 'The inline nav is hidden below 820px; the mobile menu test covers it.');
    for (const item of NAV) {
      await page.locator(`header nav a[href="#${item.id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${item.id}$`));
      await expect(page.locator(`#${item.id}`)).toBeInViewport();
    }
    await expect(page.locator('header nav a[aria-current="true"]')).toHaveCount(1);
  });

  test('mobile menu opens, closes on Escape and returns focus (TC-UI-005)', async ({ page }) => {
    test.skip(!isMobile(page), 'The mobile menu only exists below 820px.');
    // Located by what it controls: its label switches between "Menu" and "Close".
    const toggle = page.locator('button[aria-controls="mobile-menu"]');
    await expect(toggle).toHaveText('Menu');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveText('Close');
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
    await expect(toggle).toBeFocused();

    await toggle.click();
    await page.locator('#mobile-menu a[href="#experience"]').click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.locator('#mobile-menu')).toBeHidden();
  });

  test('theme switch flips the theme and remembers it (TC-UI-002)', async ({ page }) => {
    const toggle = page.getByRole('switch', { name: 'Dark theme' });
    // The prerendered HTML always says "false"; wait for hydration to read the real theme.
    const before = await page.evaluate(() => matchMedia('(prefers-color-scheme: dark)').matches);
    if (before) await expect(toggle).toHaveAttribute('aria-checked', 'true');
    else await page.waitForLoadState('networkidle');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-checked', String(!before));
    await expect(page.locator('html')).toHaveAttribute('data-theme', before ? 'light' : 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', before ? 'light' : 'dark');
  });

  test('title, description and canonical (TC-SEO-001, TC-SEO-004)', async ({ page }) => {
    await expect(page).toHaveTitle(SITE.title);
    expect(SITE.title.length).toBeLessThanOrEqual(60);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBe(SITE.description);
    expect(description!.length).toBeLessThanOrEqual(160);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE.url);
  });
});

test('hero says what I build and where I can work (TC-HOME-013)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#top')).toContainText(PROFILE.headline);
  await expect(page.locator('#top')).toContainText('Open to relocation and remote work');
});

test('subpages are shared under their own title and URL (TC-SEO-006)', async ({ page }) => {
  for (const [path, title] of [
    ['/design', 'Graphic design'],
    ['/design/foldwater', 'Foldwater'],
    ['/for-agents', 'Portfolio guide for AI agents'],
    [`/projects/${projects[0].slug}`, projects[0].name],
  ]) {
    await page.goto(path);
    for (const tag of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      await expect(page.locator(tag)).toHaveAttribute('content', `${title} | ${PROFILE.name}`);
    }
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', SITE.url + path);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  }
});

test('confidential work details stay off every public format (TC-CONTENT-006)', async ({ request }) => {
  // Any number in a role's text would describe an employer's product, so none is allowed.
  // Withheld details aren't listed here, because this repository is public too.
  for (const { highlight, bullets } of EXPERIENCE) expect([highlight, ...bullets].join(' ')).not.toMatch(/\d/);
  for (const path of ['/for-agents', '/llms.txt', '/portfolio.json']) {
    expect(await (await request.get(path)).text()).not.toMatch(/\d+(K|M|%)\+/);
  }
});

test('404 page (TC-UI-006)', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/not found/i);
  await expect(page.getByRole('link', { name: /go to the homepage/i })).toHaveAttribute('href', '/');
});

test.describe('redirects and removed routes', () => {
  // One project is enough: these are HTTP behaviours, not layout.
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop-light', 'HTTP-only checks run once.');
  });

  const redirects: [string, string][] = [
    ['/work', '/#experience'],
    ['/work/analytics-dashboard', '/#experience'],
    ['/samples/vertex-saas', '/#experience'],
    ['/services/uk', '/'],
    ['/developer', '/#experience'],
    ['/projects/rove-shop', '/#projects'],
    ['/projects/tallydesk', '/#projects'],
    ['/projects/nook', '/#projects'],
    ['/projects/aavara-retreat', '/projects/maison-solea'],
  ];

  for (const [from, to] of redirects) {
    test(`${from} redirects to ${to} in one hop (TC-REDIR-001, TC-REDIR-002)`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      // `location` may be absolute or relative; compare path + hash only.
      const location = new URL(response.headers()['location'], 'http://localhost');
      expect(location.pathname + location.hash).toBe(to);
    });
  }

  for (const path of ['/arcade', '/arcade/snake']) {
    test(`${path} is retired`, async ({ request }) => {
      expect((await request.get(path, { maxRedirects: 0 })).status()).toBe(404);
    });
  }

  test('/library is not a route (TC-REDIR-002)', async ({ request }) => {
    expect((await request.get('/library', { maxRedirects: 0 })).status()).toBe(404);
  });

  test('footer excludes retired games', async ({ request }) => {
    expect(await (await request.get('/')).text()).not.toContain('Arcade library');
  });

  test('admin and contact API are gone (TC-REMOVE-001)', async ({ request }) => {
    expect((await request.get('/admin', { maxRedirects: 0 })).status()).toBe(404);
    expect((await request.post('/api/contact', { data: {}, maxRedirects: 0 })).status()).toBe(404);
  });

  test('generated files build (TC-SEO-003)', async ({ request }) => {
    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml.match(/<loc>/g)).toHaveLength(4 + DESIGN_CONCEPTS.length + projects.length);
    for (const { slug } of projects) {
      expect(xml).toContain(`<loc>${SITE.url}/projects/${slug}</loc>`);
    }
    expect(xml).toContain(`<loc>${SITE.url}</loc>`);
    for (const { slug } of DESIGN_CONCEPTS) {
      expect(xml).toContain(`<loc>${SITE.url}/design/${slug}</loc>`);
    }

    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain(`Sitemap: ${SITE.url}/sitemap.xml`);

    const llms = await request.get('/llms.txt');
    expect(llms.status()).toBe(200);
    const summary = await llms.text();
    expect(summary).toContain(`# ${PROFILE.name}`);
    expect(summary).toContain('## Graphic design');
    expect(summary).not.toContain('## Projects');

    const og = await request.get('/opengraph-image');
    expect(og.status()).toBe(200);
    expect(og.headers()['content-type']).toBe('image/png');

    for (const icon of ['/favicon.svg', '/favicon.ico', '/apple-touch-icon.png', '/icon-512.png']) {
      expect((await request.get(icon)).status()).toBe(200);
    }
  });

  test('tab, search and header share one logo (TC-SEO-007)', async ({ page, request }) => {
    await page.goto('/');
    const icons = await page
      .locator('link[rel="icon"]')
      .evaluateAll((links) => links.map((link) => [link.getAttribute('href'), link.getAttribute('sizes')]));
    // Exactly these two: an app/favicon.ico would add a third, declared as 16x16.
    expect(icons).toEqual([
      ['/favicon.ico?v=2', '48x48'],
      ['/favicon.svg?v=2', 'any'],
    ]);
    await expect(page.locator('header a[href="#top"] img')).toHaveAttribute('src', '/favicon.svg');

    // The bitmap icons must be regenerated whenever the SVG mark changes.
    const svg = await (await request.get('/favicon.svg')).text();
    const ico = await (await request.get('/favicon.ico')).body();
    const entry = 6 + 2 * 16;
    expect(ico[entry]).toBe(48);
    const start = ico.readUInt32LE(entry + 12);
    const tabIcon = ico.subarray(start, start + ico.readUInt32LE(entry + 8));
    const pixels = (input: Buffer) => sharp(input).ensureAlpha().raw().toBuffer();
    const drawn = Buffer.from(svg.replace('width="100%" height="100%"', 'width="48" height="48"'));
    const [actual, expected] = await Promise.all([pixels(tabIcon), pixels(drawn)]);
    expect(actual.length).toBe(expected.length);
    // A small tolerance, because antialiasing can vary between sharp versions.
    const difference = actual.reduce((sum, value, index) => sum + Math.abs(value - expected[index]), 0);
    expect(difference / actual.length).toBeLessThan(3);
  });

  test('AI agent formats expose the same public experience, collections and artwork (TC-SEO-005)', async ({ request }) => {
    const guide = await request.get('/for-agents');
    expect(guide.status()).toBe(200);
    expect(await guide.text()).toContain('Portfolio guide for AI agents');

    const catalog = await request.get('/for-agents/design');
    expect(catalog.status()).toBe(200);
    const catalogBody = await catalog.text();
    expect(catalogBody).toContain(CONCEPT_DISCLOSURE);

    const data = await request.get('/portfolio.json');
    expect(data.status()).toBe(200);
    const portfolio = await data.json();
    expect(portfolio.experience).toEqual(EXPERIENCE);
    expect(portfolio.designs.collections).toHaveLength(DESIGN_CONCEPTS.length);
    for (const [index, concept] of DESIGN_CONCEPTS.entries()) {
      expect(catalogBody).toContain(concept.title);
      expect(portfolio.designs.collections[index].url).toBe(`${SITE.url}/design/${concept.slug}`);
      expect(portfolio.designs.collections[index].assets.map((asset: { image: string }) => asset.image)).toEqual(
        concept.assets.map((asset) => `${SITE.url}${asset.image}`),
      );
    }
  });
});
