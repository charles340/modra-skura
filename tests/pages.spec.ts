import { expect, test } from '@playwright/test';
import { apartments, locales } from '../src/config/site';

const pages = [
  '/',
  ...apartments.map((apartment) => `/apartments/${apartment.id}/`),
  '/location/',
  '/contact/',
  '/privacy/',
];

for (const locale of locales) {
  for (const path of pages) {
    const address = `/${locale}${path}`;

    test(`${address} loads`, async ({ page, context }) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('request', (request) => {
        if (new URL(request.url()).hostname !== 'localhost') problems.push(`outside request: ${request.url()}`);
      });

      const response = await page.goto(address);
      expect(response?.status()).toBe(200);

      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByRole('contentinfo')).toContainText(/Demo/);

      // Photos further down load when they come into view
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForLoadState('networkidle');

      expect(await page.locator('img:not([alt]), img[alt=""]').count()).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
      expect(await context.cookies()).toEqual([]);
      expect(problems).toEqual([]);
    });
  }
}

test('an unknown address gives the 404 page', async ({ page }) => {
  const response = await page.goto('/hr/nema-te-stranice/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Stranica nije pronađena');
  await page.getByRole('link', { name: 'Go to the home page' }).click();
  await expect(page).toHaveURL('/en/');
});

test('a photo opens large and Escape closes it', async ({ page }) => {
  await page.goto('/en/apartments/first-floor/');
  await page.getByRole('button', { name: /Enlarge photo/ }).first().click();

  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('1 / 3');
  await page.keyboard.press('ArrowRight');
  await expect(dialog).toContainText('2 / 3');

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});
