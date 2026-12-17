import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Automated accessibility checks (task M4·18, TC-A11Y-001 and TC-A11Y-002).
 *
 * axe scans every page in all four projects, so each theme is checked at
 * both widths: contrast is the rule most likely to differ between light and
 * dark, and layout rules (target size, reflow) between widths. The tag list is
 * WCAG 2.0, 2.1 and 2.2, levels A and AA, which is the target in the rulebook.
 * Any violation fails the test, and the message lists each one with the
 * elements involved, so a failure says what to fix without opening a trace.
 *
 * axe catches roughly a third to a half of real accessibility problems. The
 * keyboard, screen-reader and reduced-motion cases in test-cases.md stay
 * manual or live in smoke.spec.ts.
 */
const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'];

async function scan(page: Page) {
  // Let the clock, nav spy and theme switch hydrate, and fonts settle, so axe
  // checks what a visitor sees rather than the first paint.
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page }).withTags(WCAG).analyze();
  const report = results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).join('\n  ')}`
  );
  expect(report, report.join('\n\n')).toEqual([]);
}

test('homepage has no WCAG A/AA violations (TC-A11Y-001)', async ({ page }) => {
  await page.goto('/');
  await scan(page);
});

test('homepage with the mobile menu open has no violations (TC-A11Y-001)', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) > 820, 'The mobile menu only exists below 820px.');
  await page.goto('/');
  await page.locator('button[aria-controls="mobile-menu"]').click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await scan(page);
});

test('the primary action keeps its contrast on hover (TC-A11Y-001)', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) <= 820, 'Hover is a pointer state; checked at desktop width.');
  await page.goto('/');
  await page.getByRole('link', { name: /See my experience/ }).hover();
  await scan(page);
});

test('404 page has no WCAG A/AA violations (TC-A11Y-002)', async ({ page }) => {
  await page.goto('/this-page-does-not-exist');
  await scan(page);
});

test('design collection has no WCAG A/AA violations (TC-DESIGN-001)', async ({ page }) => {
  await page.goto('/design/foldwater');
  await scan(page);
  await page.getByRole('link', { name: 'View full size (Can labels)' }).click();
  await expect(page.getByRole('dialog', { name: 'Can labels' })).toBeVisible();
  await scan(page);
});
