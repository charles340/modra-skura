import type { ApartmentId, Locale } from '@/config/site';

export const paths = {
  home: (locale: Locale) => `/${locale}/`,
  apartments: (locale: Locale) => `/${locale}/#apartments`,
  apartment: (locale: Locale, id: ApartmentId) => `/${locale}/apartments/${id}/`,
  location: (locale: Locale) => `/${locale}/location/`,
  // With an apartment the enquiry form opens with it already chosen
  contact: (locale: Locale, apartment?: ApartmentId) =>
    `/${locale}/contact/${apartment ? `?apartment=${apartment}` : ''}`,
  privacy: (locale: Locale) => `/${locale}/privacy/`,
};
