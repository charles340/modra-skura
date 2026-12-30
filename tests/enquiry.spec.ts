import { expect, test, type Page } from '@playwright/test';

// Next summer, so the dates are never in the past
const year = new Date().getFullYear() + 1;

// The form calls window.open with a mailto: or wa.me address.
// The tests record that call so no mail program or new tab opens.
async function openContact(page: Page, address = '/hr/contact/') {
  await page.addInitScript(() => {
    const opened: string[] = [];
    Object.assign(window, { opened });
    window.open = (url) => {
      opened.push(String(url));
      return null;
    };
  });
  await page.goto(address);
  // Wait until the scripts have loaded and the form reacts to input
  await page.waitForLoadState('networkidle');
}

function opened(page: Page) {
  return page.evaluate(() => (window as unknown as { opened: string[] }).opened.map(decodeURIComponent));
}

async function fill(page: Page, values: { arrival: string; departure: string; guests: string; name: string }) {
  await page.getByLabel('Dolazak').fill(values.arrival);
  await page.getByLabel('Odlazak').fill(values.departure);
  await page.getByLabel('Broj gostiju').fill(values.guests);
  await page.getByLabel('Ime i prezime').fill(values.name);
}

const byEmail = { name: 'Pošalji e-poštom' };
const byWhatsApp = { name: 'Pošalji na WhatsApp' };

test('an empty form names every missing field and sends nothing', async ({ page }) => {
  await openContact(page);
  await page.getByRole('button', byEmail).click();

  await expect(page.getByText('Upišite datum dolaska.')).toBeVisible();
  await expect(page.getByText('Upišite datum odlaska.')).toBeVisible();
  await expect(page.getByText('Upišite broj gostiju.')).toBeVisible();
  await expect(page.getByText('Upišite svoje ime.')).toBeVisible();
  await expect(page.getByLabel('Dolazak')).toBeFocused();
  await expect(page.getByLabel('Dolazak')).toHaveAttribute('aria-invalid', 'true');
  expect(await opened(page)).toEqual([]);
});

test('departure has to be after arrival', async ({ page }) => {
  await openContact(page);
  await fill(page, { arrival: `${year}-06-10`, departure: `${year}-06-10`, guests: '2', name: 'Ana Anić' });
  await page.getByRole('button', byEmail).click();

  await expect(page.getByText('Odlazak mora biti nakon dolaska.')).toBeVisible();
  expect(await opened(page)).toEqual([]);
});

test('a stay shorter than the minimum for the season is refused', async ({ page }) => {
  await openContact(page);
  // July is high season: seven nights at least
  await fill(page, { arrival: `${year}-07-10`, departure: `${year}-07-13`, guests: '2', name: 'Ana Anić' });
  await page.getByRole('button', byEmail).click();

  await expect(page.getByText('Najkraći boravak u tom dijelu sezone je 7 noći.')).toBeVisible();
  expect(await opened(page)).toEqual([]);
});

test('dates outside the season are refused', async ({ page }) => {
  await openContact(page);
  await fill(page, { arrival: `${year}-12-10`, departure: `${year}-12-20`, guests: '2', name: 'Ana Anić' });
  await page.getByRole('button', byEmail).click();

  await expect(page.getByText('Otvoreni smo od 1. travnja do 31. listopada.')).toBeVisible();
  expect(await opened(page)).toEqual([]);
});

test('a date in the past is refused', async ({ page }) => {
  await openContact(page);
  await fill(page, { arrival: '2020-07-10', departure: '2020-07-20', guests: '2', name: 'Ana Anić' });
  await page.getByRole('button', byEmail).click();

  await expect(page.getByText('Datum dolaska je već prošao.')).toBeVisible();
});

test('more guests than the apartment takes are refused', async ({ page }) => {
  await openContact(page);
  await page.getByLabel('Apartman').selectOption('attic');
  await fill(page, { arrival: `${year}-06-10`, departure: `${year}-06-15`, guests: '3', name: 'Ana Anić' });
  await page.getByRole('button', byEmail).click();

  await expect(page.getByText('Odabrani apartman je za 2 gosta.')).toBeVisible();

  // The same party fits the first floor
  await page.getByLabel('Apartman').selectOption('first-floor');
  await page.getByRole('button', byEmail).click();
  await expect(page.getByText('Odabrani apartman je')).toBeHidden();
  expect(await opened(page)).toHaveLength(1);
});

test('a valid enquiry opens a prefilled email', async ({ page }) => {
  await openContact(page);
  await page.getByLabel('Apartman').selectOption('ground-floor');
  await fill(page, { arrival: `${year}-07-10`, departure: `${year}-07-17`, guests: '5', name: 'Ana Anić' });
  await page.getByLabel('Poruka').fill('Dolazimo s psom.');
  await page.getByRole('button', byEmail).click();

  const [mail] = await opened(page);
  expect(mail).toContain('mailto:info@modra-skura.example?subject=Upit: Prizemlje');
  expect(mail).toContain('Apartman: Prizemlje');
  expect(mail).toContain(`Dolazak: 10. srpnja ${year}.`);
  expect(mail).toContain(`Odlazak: 17. srpnja ${year}.`);
  expect(mail).toContain('Broj gostiju: 5');
  expect(mail).toContain('Ime i prezime: Ana Anić');
  expect(mail).toContain('Dolazimo s psom.');
  await expect(page.getByRole('status')).toContainText('Otvorila se vaša e-pošta');
});

test('a valid enquiry opens a prefilled WhatsApp message', async ({ page }) => {
  await openContact(page, '/en/contact/');
  await page.getByLabel('Arrival').fill(`${year}-09-05`);
  await page.getByLabel('Departure').fill(`${year}-09-12`);
  await page.getByLabel('Number of guests').fill('2');
  await page.getByLabel('Your name').fill('John Smith');
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click();

  const [message] = await opened(page);
  expect(message).toContain('https://wa.me/385000000000?text=Hello');
  expect(message).toContain('Apartment: Attic');
  expect(message).toContain(`Arrival: 5 September ${year}`);
  expect(message).toContain('Number of guests: 2');
});

test('the enquiry link on an apartment page chooses that apartment', async ({ page }) => {
  await page.goto('/hr/apartments/first-floor/');
  await page.getByRole('link', { name: 'Pošaljite upit' }).click();

  await expect(page).toHaveURL('/hr/contact/?apartment=first-floor');
  await expect(page.getByLabel('Apartman')).toHaveValue('first-floor');
});
