import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const reviewDir = path.join(os.tmpdir(), 'ruby-g-tattooer-review');

async function ready(page) {
  await page.goto('./');
  await page.evaluate(async () => {
    await document.fonts.ready;
    document.querySelectorAll('img[src]').forEach(image => { image.loading = 'eager'; });
    await Promise.all([...document.querySelectorAll('img[src]')].map(image => image.decode()));
  });
}

for (const width of [390, 768, 1440]) {
  test(`responsive layout and navigation at ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('requestfailed', request => errors.push(`${request.method()} ${request.url()}`));
    page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
    await page.setViewportSize({ width, height: 900 });
    await ready(page);
    await expect(page).toHaveTitle(/Ruby G Tattooer/);
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      brokenImages: [...document.querySelectorAll('img[src]')].filter(image => !image.complete || !image.naturalWidth).length,
      serif: document.fonts.check('16px Cormorant'),
      sans: document.fonts.check('16px "DM Sans"'),
      gothic: document.fonts.check('16px Unifraktur'),
      inputSize: parseFloat(getComputedStyle(document.querySelector('#idea')).fontSize)
    }));
    expect(metrics).toEqual({ overflow: false, brokenImages: 0, serif: true, sans: true, gothic: true, inputSize: 16 });
    await mkdir(reviewDir, { recursive: true });
    await page.screenshot({ path: path.join(reviewDir, `hero-${width}.png`) });
    await page.screenshot({ path: path.join(reviewDir, `full-${width}.png`), fullPage: true });
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    if (width < 601) {
      await page.getByRole('button', { name: 'Menu' }).click();
      await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'true');
      await page.screenshot({ path: path.join(reviewDir, 'mobile-menu.png') });
      await page.keyboard.press('Escape');
      await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
      await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
      await page.getByRole('button', { name: 'Menu' }).click();
    }
    await page.getByRole('navigation').getByRole('link', { name: 'The work' }).click();
    await expect(page).toHaveURL(/#work$/);
    if (width < 601) await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
    await expect.poll(() => page.locator('#work').evaluate(element => Math.round(element.getBoundingClientRect().top))).toBeGreaterThanOrEqual(width === 390 ? 76 : width === 768 ? 84 : 96);
    expect(errors).toEqual([]);
  });
}

test('gallery filters and keyboard-accessible artwork dialog', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page);
  await page.getByRole('button', { name: 'Black & grey', exact: true }).click();
  await expect(page.locator('.work-card:visible')).toHaveCount(2);
  await expect(page.locator('#filter-status')).toContainText('2 black & grey works');
  await page.getByRole('button', { name: 'View Medusa tattoo' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Medusa', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close artwork' })).toBeFocused();
  await page.screenshot({ path: path.join(reviewDir, 'mobile-gallery-dialog.png') });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close artwork' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'View Medusa tattoo' })).toBeFocused();
  await page.getByRole('button', { name: 'Lettering', exact: true }).click();
  await expect(page.locator('.work-card:visible')).toHaveCount(4);
  await page.getByRole('button', { name: 'View Resilience tattoo' }).click();
  await page.getByRole('button', { name: 'Close artwork' }).click();
  await expect(page.locator('body')).not.toHaveClass(/scroll-locked/);
  await page.getByRole('button', { name: 'All work', exact: true }).click();
  await expect(page.locator('.work-card:visible')).toHaveCount(6);
});

test('planner validates, previews, copies and edits without sending any data', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 844 });
  const outgoing = [];
  page.on('request', request => { if (request.method() !== 'GET' || !request.url().startsWith('http://127.0.0.1:4187/')) outgoing.push(request.url()); });
  await ready(page);
  await page.getByRole('button', { name: 'Preview my idea' }).click();
  await expect(page.locator('#idea')).toBeFocused();
  await expect(page.locator('#idea-error')).toBeVisible();
  await page.locator('#idea').fill('A small moth with fine-line detail');
  await page.locator('#placement').fill('Inner forearm');
  await page.locator('#size').fill('10 cm tall');
  await page.locator('#references').fill('not-a-link');
  await page.getByRole('button', { name: 'Preview my idea' }).click();
  await expect(page.locator('#references-error')).toBeVisible();
  await page.locator('#references').fill('https://example.com/my-reference');
  await page.locator('#date').fill('Flexible');
  await page.locator('#questions').fill('Would this work with the placement? <b>literal text</b>');
  await page.getByRole('button', { name: 'Preview my idea' }).click();
  await expect(page.locator('#project-preview')).toBeVisible();
  await expect(page.locator('#preview-title')).toBeFocused();
  await expect(page.locator('#preview-text')).toContainText('10 cm tall');
  await expect(page.locator('#preview-text b')).toHaveCount(0);
  await expect(page.locator('#project-preview')).toContainText('Nothing has been sent');
  await page.getByRole('button', { name: 'Copy my note' }).click();
  await expect(page.locator('.copy-status')).toHaveText('Copied. Nothing has been sent to Ruby.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('A small moth');
  await page.locator('#project-preview').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(reviewDir, 'mobile-planner-preview.png') });
  await page.getByRole('button', { name: 'Edit my idea' }).click();
  await expect(page.locator('#idea')).toHaveValue('A small moth with fine-line detail');
  await expect(page.locator('#idea')).toBeFocused();
  expect(outgoing).toEqual([]);
  await page.reload();
  await expect(page.locator('#idea')).toHaveValue('');
});

test('copy fallback, FAQ, booking destinations and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 900 });
  await ready(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await page.locator('summary').filter({ hasText: 'Does this planner send an enquiry?' }).click();
  await expect(page.locator('details[open]')).toContainText('Nothing is sent or saved');
  await page.locator('summary').filter({ hasText: 'Does this planner send an enquiry?' }).press('Enter');
  await expect(page.locator('details[open]')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Check booking availability' })).toHaveAttribute('href', 'https://www.getink.app/artists/ruby.g.tattooer');
  await page.locator('#idea').fill('Something personal in black and grey');
  await page.locator('#placement').fill('Not sure');
  await page.locator('#size').fill('Not sure');
  await page.getByRole('button', { name: 'Preview my idea' }).click();
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('Permission denied'); }; });
  await page.getByRole('button', { name: 'Copy my note' }).click();
  await expect(page.locator('.copy-status')).toContainText('Your note is selected');
  expect(await page.evaluate(() => window.getSelection().toString())).toContain('Something personal');
});
