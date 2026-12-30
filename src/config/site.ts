// Everything that differs from one client to the next is in this file:
// the business, its apartments, prices and contact details.
// The words visitors read are in src/content, one file per language.

import type { PhotoId } from './photos';

export const locales = ['hr', 'en', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'hr';

export const localeNames: Record<Locale, string> = {
  hr: 'Hrvatski',
  en: 'English',
  de: 'Deutsch',
};

// Used for dates, prices and distances
export const localeTags: Record<Locale, string> = {
  hr: 'hr-HR',
  en: 'en-GB',
  de: 'de-DE',
};

export type Amenity =
  | 'wifi'
  | 'airConditioning'
  | 'kitchen'
  | 'dishwasher'
  | 'washingMachine'
  | 'tv'
  | 'balcony'
  | 'terrace'
  | 'garden'
  | 'grill'
  | 'seaView'
  | 'parking'
  | 'bedLinen'
  | 'cot';

export type BedType = 'double' | 'single';

export type Place = 'beach' | 'bakery' | 'shop' | 'bus' | 'airport';

// Month and day as 'MM-DD'. Leaving out the year keeps the price table valid every season.
type Period = { from: string; to: string };

type Season = { id: string; periods: readonly Period[] };

export const seasons = [
  {
    id: 'low',
    periods: [
      { from: '04-01', to: '05-31' },
      { from: '10-01', to: '10-31' },
    ],
  },
  {
    id: 'mid',
    periods: [
      { from: '06-01', to: '06-30' },
      { from: '09-01', to: '09-30' },
    ],
  },
  {
    id: 'high',
    periods: [{ from: '07-01', to: '08-31' }],
  },
] as const satisfies readonly Season[];

export type SeasonId = (typeof seasons)[number]['id'];

type Apartment = {
  // Also the last part of the page address: /hr/apartments/attic/
  id: string;
  guests: number;
  sizeM2: number;
  bedrooms: number;
  bathrooms: number;
  beds: readonly { type: BedType; count: number }[];
  amenities: readonly Amenity[];
  pricePerNight: Record<SeasonId, number>;
  minNights: Record<SeasonId, number>;
  // The first photo is the one on the home page
  photos: readonly PhotoId[];
};

export const apartments = [
  {
    id: 'attic',
    guests: 2,
    sizeM2: 32,
    bedrooms: 1,
    bathrooms: 1,
    beds: [{ type: 'double', count: 1 }],
    amenities: ['seaView', 'balcony', 'airConditioning', 'wifi', 'kitchen', 'tv', 'bedLinen', 'parking'],
    pricePerNight: { low: 60, mid: 75, high: 95 },
    minNights: { low: 3, mid: 4, high: 7 },
    photos: ['attic-bedroom', 'attic-bed'],
  },
  {
    id: 'first-floor',
    guests: 4,
    sizeM2: 54,
    bedrooms: 2,
    bathrooms: 1,
    beds: [
      { type: 'double', count: 1 },
      { type: 'single', count: 2 },
    ],
    amenities: [
      'balcony',
      'airConditioning',
      'wifi',
      'kitchen',
      'dishwasher',
      'washingMachine',
      'tv',
      'bedLinen',
      'parking',
    ],
    pricePerNight: { low: 95, mid: 115, high: 145 },
    minNights: { low: 3, mid: 4, high: 7 },
    photos: ['first-floor-living', 'first-floor-bedroom', 'first-floor-kitchen'],
  },
  {
    id: 'ground-floor',
    guests: 6,
    sizeM2: 78,
    bedrooms: 3,
    bathrooms: 2,
    beds: [
      { type: 'double', count: 2 },
      { type: 'single', count: 2 },
    ],
    amenities: [
      'terrace',
      'garden',
      'grill',
      'airConditioning',
      'wifi',
      'kitchen',
      'dishwasher',
      'washingMachine',
      'tv',
      'bedLinen',
      'cot',
      'parking',
    ],
    pricePerNight: { low: 130, mid: 160, high: 210 },
    minNights: { low: 3, mid: 5, high: 7 },
    photos: ['ground-floor-living', 'ground-floor-kitchen', 'ground-floor-bedroom'],
  },
] as const satisfies readonly Apartment[];

export type ApartmentId = (typeof apartments)[number]['id'];

type Site = {
  name: string;
  // Full address of the live site, without a slash at the end
  url: string;
  // Shows the "not a real business" note in the footer
  demo: boolean;
  // Asks search engines to stay away. Set to false when a client site goes live.
  noindex: boolean;
  // The privacy page shows a 'template' warning until this is true
  privacyReviewed: boolean;
  // Day the privacy text was last changed, as YYYY-MM-DD
  privacyUpdated: string;
  currency: string;
  checkIn: string;
  checkOut: string;
  contact: {
    email: string;
    phone: string;
    // Digits only, starting with the country code
    whatsapp: string;
    street: string;
    postcode: string;
    town: string;
  };
  // Centre of the map on the location page
  map: { lat: number; lon: number; zoom: number };
  distances: readonly { place: Place; metres: number }[];
};

export const site = {
  name: 'Modra škura',
  url: 'https://charles340.github.io/modra-skura',
  demo: true,
  noindex: true,
  privacyReviewed: false,
  privacyUpdated: '2026-12-30',
  currency: 'EUR',
  checkIn: '15:00',
  checkOut: '10:00',
  contact: {
    email: 'info@modra-skura.example',
    phone: '+385 00 000 0000',
    whatsapp: '385000000000',
    street: 'Izmišljena ulica 1',
    postcode: '51523',
    town: 'Baška',
  },
  // The demo points at the middle of Baška, not at a house
  map: { lat: 44.97, lon: 14.753, zoom: 15 },
  distances: [
    { place: 'beach', metres: 200 },
    { place: 'bakery', metres: 250 },
    { place: 'shop', metres: 350 },
    { place: 'bus', metres: 400 },
    { place: 'airport', metres: 45000 },
  ],
} as const satisfies Site;
