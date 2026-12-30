import { expect, test } from '@playwright/test';

test('the language switch keeps the visitor on the same page', async ({ page }) => {
  await page.goto('/hr/location/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lokacija');

  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/en/location/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Location');

  await page.getByRole('link', { name: 'Deutsch' }).click();
  await expect(page).toHaveURL('/de/location/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lage');
});

test('the language switch works on an apartment page', async ({ page }) => {
  await page.goto('/de/apartments/attic/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Dachgeschoss');

  await page.getByRole('link', { name: 'Hrvatski' }).click();
  await expect(page).toHaveURL('/hr/apartments/attic/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Potkrovlje');
});

test('the menu and footer stay in the chosen language', async ({ page }) => {
  await page.goto('/de/');
  await page.getByRole('navigation', { name: 'Hauptmenü' }).getByRole('link', { name: 'Kontakt' }).click();
  await expect(page).toHaveURL('/de/contact/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Datenschutz' }).click();
  await expect(page).toHaveURL('/de/privacy/');
});

test.describe('the address without a language', () => {
  test.describe('in a German browser', () => {
    test.use({ locale: 'de-DE' });
    test('goes to German', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL('/de/');
    });
  });

  test.describe('in a browser set to a language the site lacks', () => {
    test.use({ locale: 'fr-FR' });
    test('goes to English', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL('/en/');
    });
  });
});
