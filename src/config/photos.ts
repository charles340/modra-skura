// Who took each photo and under which licence it is used.
// The photos themselves are in photos/, see scripts/photos.mjs.
import sizes from './photo-sizes.json';

export type PhotoId = keyof typeof sizes;

export const photoSizes: Record<PhotoId, { width: number; height: number; widths: number[] }> = sizes;

type Credit = {
  author: string;
  licence: string;
  licenceUrl: string;
  // The page the photo was downloaded from
  source: string;
};

const cc0 = {
  licence: 'CC0 1.0',
  licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
};

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// Every photo needs an entry. Write 'own' for photos the client took or paid for;
// those are left out of the credits list on the privacy page.
export const photoCredits: Record<PhotoId, Credit | 'own'> = {
  bay: {
    author: 'APneunzehn74',
    source: commons('View_to_Vela_Luka_(Ba%C5%A1ka)_1.jpg'),
    ...cc0,
  },
  valley: {
    author: 'APneunzehn74',
    source: commons('View_to_Vela_Luka_(Ba%C5%A1ka)_2.jpg'),
    ...cc0,
  },
  beach: {
    author: 'APneunzehn74',
    source: commons('Trinkwasser_Spender_(Krk).jpg'),
    ...cc0,
  },
  'attic-bedroom': {
    author: 'Spacekid',
    source: commons('Privlaka_2009.JPG'),
    ...cc0,
  },
  'attic-bed': {
    author: 'Bekah Russom',
    source: commons('Bekah_Russom_2017-04-02_(Unsplash).jpg'),
    ...cc0,
  },
  'first-floor-living': {
    author: 'Jarosław Ceborski',
    source: commons('Living_room_(Unsplash).jpg'),
    ...cc0,
  },
  'first-floor-bedroom': {
    author: 'Alanthebox',
    source: commons('Small_room_-_interior.JPG'),
    ...cc0,
  },
  'first-floor-kitchen': {
    author: 'Naomi Hébert',
    source: commons('Kitchen_(Unsplash).jpg'),
    ...cc0,
  },
  'ground-floor-living': {
    author: 'Matthew Trudeau Photography',
    source: commons('Oceanfront_beach_rental_(26978149970).jpg'),
    ...cc0,
  },
  'ground-floor-bedroom': {
    author: 'Markus Spiske',
    source: commons('Hotel_bedroom_windows_(Unsplash).jpg'),
    ...cc0,
  },
  'ground-floor-kitchen': {
    author: 'NeONBRAND',
    source: commons('Blue_white_kitchen_interior_(Unsplash).jpg'),
    ...cc0,
  },
};
