import type { Metadata } from 'next';
import { defaultLocale, locales, type Locale } from '@/config/site';

// Tells search engines which address is the same page in another language.
// `page` gives the page's address for a language, e.g. paths.location.
export function alternates(locale: Locale, page: (locale: Locale) => string): Metadata['alternates'] {
  return {
    canonical: page(locale),
    languages: {
      ...Object.fromEntries(locales.map((other) => [other, page(other)])),
      'x-default': page(defaultLocale),
    },
  };
}
