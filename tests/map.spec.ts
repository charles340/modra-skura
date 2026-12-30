import { expect, test } from '@playwright/test';

test('the map asks OpenStreetMap for nothing until the button is pressed', async ({ page }) => {
  const requests: string[] = [];
  // Answer in place of OpenStreetMap so the test needs no internet
  await page.route(/openstreetmap\.org/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ contentType: 'text/html', body: '<p>map</p>' });
  });

  await page.goto('/hr/location/');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('iframe')).toHaveCount(0);
  expect(requests).toEqual([]);

  await page.getByRole('button', { name: 'Prikaži kartu' }).click();

  const map = page.locator('iframe');
  await expect(map).toHaveAttribute('title', 'Karta Baške s označenom lokacijom');
  await expect(map).toHaveAttribute('src', /^https:\/\/www\.openstreetmap\.org\/export\/embed\.html/);
  await expect.poll(() => requests.length).toBe(1);
});
