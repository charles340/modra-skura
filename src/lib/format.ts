import { localeTags, site, type Locale } from '@/config/site';
import type { Plural } from '@/content/types';

// plural('hr', 6, forms) -> 'za 6 gostiju'
export function plural(locale: Locale, n: number, forms: Plural) {
  const rule = new Intl.PluralRules(localeTags[locale]).select(n);
  const form = (rule === 'one' && forms.one) || (rule === 'few' && forms.few) || forms.other;
  return form.replace('{n}', String(n));
}

export function price(locale: Locale, amount: number) {
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'currency',
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// '07-01' -> '1. srpnja'. The config writes days without a year.
export function dayMonth(locale: Locale, monthDay: string) {
  // The year is not shown, any one will do
  return new Intl.DateTimeFormat(localeTags[locale], { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(`2001-${monthDay}T00:00:00Z`),
  );
}

// '2027-07-12' -> '12. srpnja 2027.'
export function longDate(locale: Locale, isoDate: string) {
  return new Intl.DateTimeFormat(localeTags[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(isoDate));
}

// 200 -> '200 m', 45000 -> '45 km'
export function distance(locale: Locale, metres: number) {
  const inKm = metres >= 1000;
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'unit',
    unit: inKm ? 'kilometer' : 'meter',
    maximumFractionDigits: 1,
  }).format(inKm ? metres / 1000 : metres);
}
