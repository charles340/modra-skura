import type { ApartmentId, Locale } from '@/config/site';

export const paths = {
  home: (locale: Locale) => `/${locale}/`,
  apartments: (locale: Locale) => `/${locale}/#apartments`,
  apartment: (locale: Locale, id: ApartmentId) => `/${locale}/apartments/${id}/`,
  location: (locale: Locale) => `/${locale}/location/`,
  contact: (locale: Locale) => `/${locale}/contact/`,
  privacy: (locale: Locale) => `/${locale}/privacy/`,
};
