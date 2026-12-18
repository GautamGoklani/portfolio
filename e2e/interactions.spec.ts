import { test, expect, type Locator } from '@playwright/test';

test('image-free introduction and project enquiry', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#top img, #top canvas')).toHaveCount(0);
  await page.getByRole('link', { name: /Have a project/ }).press('Enter');
  await page.getByRole('button', { name: 'Web app' }).click();
  await expect(page.getByRole('link', { name: /Draft an email/ })).toHaveAttribute('href', /subject=Web%20app/);
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#experience')).toContainText('2+ years');
});

test('filter collections and cycle artwork', async ({ page }) => {
  await page.goto('/design');
  await page.getByRole('button', { name: 'Products' }).click();
  await expect(page.locator('article')).toHaveCount(3);
  await page.getByRole('button', { name: 'Next Rove Form preview' }).press('Space');
  await expect(page.locator('article').first().locator('img')).toHaveAttribute('src', /rove-form-tags/);
  await page.getByRole('button', { name: 'Editorial' }).click();
  await expect(page.locator('article')).toHaveCount(2);
});

test('project cards open their pages and link the live sites (TC-HOME-014)', async ({ page }) => {
  for (const [slug, name, liveUrl] of [
    ['forge-athletics', 'FORGE Athletics', 'https://forge.gautamgoklani.com'],
    ['maison-solea', 'Maison Solea', 'https://maison-solea.gautamgoklani.com'],
    ['saffron-courtyard', 'Saffron Courtyard', 'https://saffron.gautamgoklani.com'],
  ]) {
    await page.goto('/#projects');
    const card = page.locator('#projects article').filter({ hasText: name });
    const expectLiveLink = async (link: Locator) => {
      await expect(link).toHaveAttribute('href', liveUrl);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    };
    await expectLiveLink(card.getByRole('link', { name: /Visit site/ }));
    await card.getByRole('link', { name: `View project for ${name}` }).click();
    await expect(page).toHaveURL(new RegExp('/projects/' + slug + '$'));
    await expect(page.getByRole('heading', { name, level: 1 })).toBeVisible();
    await expect(page.locator('main header')).toContainText('Sample project');
    await expect(page.locator('main img')).toHaveJSProperty('complete', true);
    expect(await page.locator('main img').evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(page.getByRole('heading', { name: 'Engineering decisions' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Technologies used' })).toContainText('PostgreSQL');
    await expectLiveLink(page.getByRole('link', { name: /Visit site/ }));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('role cards keep highlights visible and disclose role details by keyboard', async ({ page }) => {
  await page.goto('/#experience');
  const roles = page.locator('#experience article');
  for (const role of await roles.all()) {
    const summary = role.locator('summary');
    const notes = role.getByRole('heading', { name: 'Responsibilities', includeHidden: true });
    await expect(summary).toBeVisible();
    await expect(notes).toBeHidden();
    await summary.press('Enter');
    await expect(notes).toBeVisible();
    await expect(role.getByRole('list', {name:'Technologies used'})).toBeVisible();
    await summary.press('Space');
    await expect(notes).toBeHidden();
  }
});

test('homepage stylesheets load and software projects come first', async ({ page }) => {
  const failures: string[] = [];
  page.on('response', response => {
    if (response.request().resourceType() === 'stylesheet' && !response.ok()) failures.push(response.url());
  });
  await page.goto('/');
  expect(failures).toEqual([]);
  await expect(page.locator('#projects h2')).toHaveCSS('font-weight', /900|950/);
  await expect(page.locator('#projects h3')).toHaveText(['Saffron Courtyard', 'Maison Solea', 'FORGE Athletics']);
  await expect(page.locator('main > section').first()).toHaveAttribute('id', 'projects');
});
