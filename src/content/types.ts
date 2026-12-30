// The shape every language file has to fill in.
// Add a key here and TypeScript points at each language that still lacks it.

import type { PhotoId } from '@/config/photos';
import type { Amenity, ApartmentId, BedType, Place, SeasonId } from '@/config/site';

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
  apartments: Record<ApartmentId, { name: string; feature: string; description: string }>;
  // Labels on an apartment page. {time} is the check-in or check-out time.
  apartment: {
    aboutTitle: string;
    size: string;
    guests: string;
    bedrooms: string;
    bathrooms: string;
    beds: string;
    checkIn: string;
    checkOut: string;
    from: string;
    until: string;
    amenitiesTitle: string;
    pricesTitle: string;
    pricesNote: string;
    season: string;
    perNight: string;
    minStay: string;
  };
  gallery: { enlarge: string; previous: string; next: string; close: string };
  seasons: Record<SeasonId, string>;
  nights: Plural;
  beds: Record<BedType, Plural>;
  amenities: Record<Amenity, string>;
  contact: {
    intro: string;
    formTitle: string;
    formNote: string;
    fields: {
      apartment: string;
      arrival: string;
      departure: string;
      guests: string;
      name: string;
      message: string;
    };
    sendEmail: string;
    sendWhatsApp: string;
    // Shown under a field. {from}, {to}, {nights} and {forGuests} are filled in from the config.
    errors: {
      arrivalMissing: string;
      arrivalPast: string;
      closed: string;
      departureMissing: string;
      departureBeforeArrival: string;
      tooShort: string;
      guestsMissing: string;
      tooManyGuests: string;
      nameMissing: string;
    };
    sent: { email: string; whatsapp: string; fallback: string };
    // The start of the message the form writes for the visitor
    message: { subject: string; greeting: string };
    directTitle: string;
    email: string;
    phone: string;
    address: string;
  };
  location: {
    intro: string;
    distancesTitle: string;
    // {min} is the walking time in minutes
    onFoot: string;
    map: { title: string; note: string; show: string; external: string; frameTitle: string };
    gettingHereTitle: string;
    gettingHere: { title: string; text: string }[];
  };
  // A template, not legal advice. {name}, {address} and {email} come from the site config.
  privacy: {
    description: string;
    templateNote: string;
    updated: string;
    sections: { title: string; paragraphs: string[] }[];
    photosTitle: string;
    // Only shown on the demo
    photosNote: string;
  };
  places: Record<Place, string>;
  // The blue band above the footer
  enquiryBand: { title: string; text: string };
  notFound: { title: string; home: string };
  // What each photo shows, for people who cannot see it
  photoAlt: Record<PhotoId, string>;
};
