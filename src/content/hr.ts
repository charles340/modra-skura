import type { Dictionary } from './types';

export const hr: Dictionary = {
  meta: {
    title: 'Apartmani u Baški, 200 m od mora',
    description:
      'Tri apartmana za 2, 4 i 6 gostiju u Baški na otoku Krku, 200 metara od plaže. Upit šaljete izravno domaćinima.',
  },
  nav: {
    apartments: 'Apartmani',
    location: 'Lokacija',
    contact: 'Kontakt',
    privacy: 'Privatnost',
  },
  a11y: {
    skipToContent: 'Preskoči na sadržaj',
    mainNav: 'Glavni izbornik',
    languages: 'Jezik',
  },
  footer: {
    demoNote: 'Demo stranica – nije stvarna tvrtka',
  },
  home: {
    place: 'Baška, otok Krk',
    title: 'Tri apartmana, 200 metara od mora',
    intro: 'Za dvoje, četvero ili šestero gostiju. Do plaže se spuštate pješice za tri minute.',
    allApartments: 'Svi apartmani',
    welcome: {
      title: 'Dobro došli',
      text: 'Kuću vodimo sami. Dočekat ćemo vas na vratima i pokazati gdje se parkira. Reći ćemo vam i u kojoj se pekari kruh rasproda do devet.',
      signature: 'Vaši domaćini',
    },
    apartmentsIntro: 'Tri apartmana u istoj kući, svaki sa svojim ulazom.',
    nearbyTitle: 'U blizini',
    includedTitle: 'Uključeno u cijenu',
    included: ['Parkirno mjesto u dvorištu', 'Klima-uređaj i Wi-Fi', 'Posteljina i ručnici', 'Boravišna pristojba'],
  },
  common: {
    enquire: 'Pošaljite upit',
    forGuests: { one: 'za {n} gosta', few: 'za {n} gosta', other: 'za {n} gostiju' },
    fromPrice: 'od {price} na noć',
  },
  apartments: {
    attic: { name: 'Potkrovlje', feature: 'balkon s pogledom na more' },
    'first-floor': { name: 'Prvi kat', feature: 'dvije spavaće sobe' },
    'ground-floor': { name: 'Prizemlje', feature: 'terasa i vrt' },
  },
  places: {
    beach: 'Plaža',
    bakery: 'Pekara',
    shop: 'Trgovina',
    bus: 'Autobusna stanica',
    airport: 'Zračna luka Rijeka',
  },
  enquiryBand: {
    title: 'Pitajte za slobodne termine',
    text: 'Javite nam datume i broj gostiju, a mi odgovaramo e-poštom ili na WhatsAppu.',
  },
  photoAlt: {
    bay: 'Tirkizna uvala podno golih brda u blizini Baške',
    valley: 'Pogled niz kamenitu dolinu prema moru i kopnu',
    beach: 'Šljunčana plaža sa stablom i česmom s pitkom vodom',
    'attic-bedroom': 'Spavaća soba s bračnim krevetom i otvorenim prozorom',
    'attic-bed': 'Krevet s drvenim uzglavljem i sivom posteljinom',
    'first-floor-living': 'Dnevni boravak s plavom sofom, televizorom i parketom',
    'first-floor-bedroom': 'Spavaća soba s bijelim krevetom uz prozor',
    'first-floor-kitchen': 'Bijela kuhinja sa šankom i dvije barske stolice',
    'ground-floor-living': 'Dnevni boravak sa sivom sjedećom garniturom i staklenim vratima',
    'ground-floor-bedroom': 'Spavaća soba s bračnim krevetom i ljubičastim zavjesama',
    'ground-floor-kitchen': 'Velika bijela kuhinja s otokom i tri stolice',
  },
};
