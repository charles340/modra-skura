import type { MetadataRoute } from 'next';
import { apartments, locales, site, type Locale } from '@/config/site';
import { paths } from '@/lib/paths';

export const dynamic = 'force-static';

// Every page, as a function that gives its address in one language
const pages: ((locale: Locale) => string)[] = [
  paths.home,
  ...apartments.map((apartment) => (locale: Locale) => paths.apartment(locale, apartment.id)),
  paths.location,
  paths.contact,
  paths.privacy,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: site.url + page(locale),
      alternates: {
        languages: Object.fromEntries(locales.map((other) => [other, site.url + page(other)])),
      },
    })),
  );
}
