// The shape every language file has to fill in.
// Add a key here and TypeScript points at each language that still lacks it.

import type { PhotoId } from '@/config/photos';
import type { ApartmentId, Place } from '@/config/site';

// Word forms that depend on a number. Croatian needs three: 1 gost, 3 gosta, 7 gostiju.
// English and German leave out `few`.
export type Plural = { one: string; few?: string; other: string };

export type Dictionary = {
  meta: {
    // Browser tab and search results
    title: string;
    description: string;
  };
  nav: {
    apartments: string;
    location: string;
    contact: string;
    privacy: string;
  };
  // Read out by screen readers, not shown on the page
  a11y: {
    skipToContent: string;
    mainNav: string;
    languages: string;
  };
  footer: {
    demoNote: string;
  };
  home: {
    place: string;
    title: string;
    intro: string;
    allApartments: string;
    welcome: { title: string; text: string; signature: string };
    apartmentsIntro: string;
    nearbyTitle: string;
    includedTitle: string;
    included: string[];
  };
  // Used on more than one page. {n} and {price} are filled in by the site.
  common: {
    enquire: string;
    forGuests: Plural;
    fromPrice: string;
  };
  apartments: Record<ApartmentId, { name: string; feature: string }>;
  places: Record<Place, string>;
  // The blue band above the footer
  enquiryBand: { title: string; text: string };
  // What each photo shows, for people who cannot see it
  photoAlt: Record<PhotoId, string>;
};
