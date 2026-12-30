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
    attic: {
      name: 'Potkrovlje',
      feature: 'balkon s pogledom na more',
      description:
        'Potkrovlje je najmanji apartman u kući, za par. Spavaća soba je pod kosim krovom, a s balkona se preko krovova vidi more. Do apartmana vode dva kata stepenica, dizala nema.',
    },
    'first-floor': {
      name: 'Prvi kat',
      feature: 'dvije spavaće sobe',
      description:
        'Na prvom katu su dvije spavaće sobe, jedna s bračnim krevetom i jedna s dva odvojena kreveta. Kuhinja ima perilicu posuđa, a perilica rublja je u kupaonici. Balkon gleda na vrt.',
    },
    'ground-floor': {
      name: 'Prizemlje',
      feature: 'terasa i vrt',
      description:
        'Prizemlje je najveći apartman, s tri spavaće sobe i dvije kupaonice. S natkrivene terase izlazi se ravno u vrt, gdje je roštilj. Nema stepenica, što je praktično za obitelji s malom djecom. Ako trebate dječji krevetić, javite nam unaprijed.',
    },
  },
  apartment: {
    aboutTitle: 'O apartmanu',
    size: 'Površina',
    guests: 'Broj gostiju',
    bedrooms: 'Spavaće sobe',
    bathrooms: 'Kupaonice',
    beds: 'Kreveti',
    checkIn: 'Dolazak',
    checkOut: 'Odlazak',
    from: 'od {time}',
    until: 'do {time}',
    amenitiesTitle: 'Oprema',
    pricesTitle: 'Cijene',
    pricesNote: 'Cijene su za cijeli apartman po noći. Od studenoga do ožujka ne primamo goste.',
    season: 'Sezona',
    perNight: 'Cijena po noći',
    minStay: 'Najkraći boravak',
  },
  gallery: {
    enlarge: 'Povećaj fotografiju',
    previous: 'Prethodna fotografija',
    next: 'Sljedeća fotografija',
    close: 'Zatvori',
  },
  seasons: {
    low: 'Niska sezona',
    mid: 'Srednja sezona',
    high: 'Visoka sezona',
  },
  nights: { one: '{n} noć', few: '{n} noći', other: '{n} noći' },
  beds: {
    double: { one: '{n} bračni krevet', few: '{n} bračna kreveta', other: '{n} bračnih kreveta' },
    single: {
      one: '{n} krevet za jednu osobu',
      few: '{n} kreveta za jednu osobu',
      other: '{n} kreveta za jednu osobu',
    },
  },
  amenities: {
    wifi: 'Wi-Fi',
    airConditioning: 'Klima-uređaj',
    kitchen: 'Opremljena kuhinja',
    dishwasher: 'Perilica posuđa',
    washingMachine: 'Perilica rublja',
    tv: 'Televizor',
    balcony: 'Balkon',
    terrace: 'Terasa',
    garden: 'Vrt',
    grill: 'Roštilj',
    seaView: 'Pogled na more',
    parking: 'Parkirno mjesto',
    bedLinen: 'Posteljina i ručnici',
    cot: 'Dječji krevetić na upit',
  },
  location: {
    intro: 'Kuća je u mirnoj ulici iznad središta Baške. Do plaže, pekare i trgovine idete pješice, a auto ostaje u dvorištu.',
    distancesTitle: 'Udaljenosti',
    onFoot: '{min} min pješice',
    map: {
      title: 'Karta',
      note: 'Karta se učitava s poslužitelja OpenStreetMapa tek kad je otvorite. Do tada im ova stranica ne šalje ništa.',
      show: 'Prikaži kartu',
      external: 'Otvori kartu na OpenStreetMapu',
      frameTitle: 'Karta Baške s označenom lokacijom',
    },
    gettingHereTitle: 'Kako doći',
    gettingHere: [
      {
        title: 'Autom',
        text: 'Na Krk se dolazi Krčkim mostom, koji se ne naplaćuje. Od mosta do Baške vozite državnom cestom D102 do kraja, oko sat vremena.',
      },
      {
        title: 'Autobusom',
        text: 'Iz Rijeke do Baške autobusi voze nekoliko puta dnevno. Stanica je nekoliko minuta hoda od kuće.',
      },
      {
        title: 'Zrakoplovom',
        text: 'Zračna luka Rijeka je na Krku, kod Omišlja. Odande do nas dolazite taksijem ili unajmljenim autom.',
      },
    ],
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
