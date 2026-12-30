import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Apartments in Baška, 200 m from the sea',
    description:
      'Three apartments for 2, 4 and 6 guests in Baška on the island of Krk, 200 metres from the beach. Your enquiry goes straight to the hosts.',
  },
  nav: {
    apartments: 'Apartments',
    location: 'Location',
    contact: 'Contact',
    privacy: 'Privacy',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main menu',
    languages: 'Language',
  },
  footer: {
    demoNote: 'Demo website – not a real business',
  },
  home: {
    place: 'Baška, island of Krk',
    title: 'Three apartments, 200 metres from the sea',
    intro: 'For two, four or six guests. The beach is a three-minute walk downhill.',
    allApartments: 'All apartments',
    welcome: {
      title: 'Welcome',
      text: 'We run the house ourselves. We will meet you at the door and show you where to park. We will also tell you which bakery sells out of bread by nine.',
      signature: 'Your hosts',
    },
    apartmentsIntro: 'Three apartments in one house, each with its own entrance.',
    nearbyTitle: 'Nearby',
    includedTitle: 'Included in the price',
    included: ['A parking space in the yard', 'Air conditioning and Wi-Fi', 'Bed linen and towels', 'Tourist tax'],
  },
  common: {
    enquire: 'Send an enquiry',
    forGuests: { one: 'for {n} guest', other: 'for {n} guests' },
    fromPrice: 'from {price} a night',
  },
  apartments: {
    attic: {
      name: 'Attic',
      feature: 'balcony with a sea view',
      description:
        'The attic is the smallest apartment in the house, made for a couple. The bedroom is under the sloping roof, and from the balcony you see the sea over the rooftops. It is two flights of stairs up and there is no lift.',
    },
    'first-floor': {
      name: 'First floor',
      feature: 'two bedrooms',
      description:
        'The first floor has two bedrooms, one with a double bed and one with two single beds. The kitchen has a dishwasher and the washing machine is in the bathroom. The balcony faces the garden.',
    },
    'ground-floor': {
      name: 'Ground floor',
      feature: 'terrace and garden',
      description:
        'The ground floor is the largest apartment, with three bedrooms and two bathrooms. The covered terrace opens straight onto the garden, where the grill is. There are no steps, which is handy for families with small children. If you need a cot, tell us in advance.',
    },
  },
  apartment: {
    aboutTitle: 'About the apartment',
    size: 'Size',
    guests: 'Guests',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    beds: 'Beds',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    from: 'from {time}',
    until: 'until {time}',
    amenitiesTitle: 'Amenities',
    pricesTitle: 'Prices',
    pricesNote: 'Prices are per night for the whole apartment. We are closed from November to March.',
    season: 'Season',
    perNight: 'Price per night',
    minStay: 'Minimum stay',
  },
  gallery: {
    enlarge: 'Enlarge photo',
    previous: 'Previous photo',
    next: 'Next photo',
    close: 'Close',
  },
  seasons: {
    low: 'Low season',
    mid: 'Mid season',
    high: 'High season',
  },
  nights: { one: '{n} night', other: '{n} nights' },
  beds: {
    double: { one: '{n} double bed', other: '{n} double beds' },
    single: { one: '{n} single bed', other: '{n} single beds' },
  },
  amenities: {
    wifi: 'Wi-Fi',
    airConditioning: 'Air conditioning',
    kitchen: 'Equipped kitchen',
    dishwasher: 'Dishwasher',
    washingMachine: 'Washing machine',
    tv: 'TV',
    balcony: 'Balcony',
    terrace: 'Terrace',
    garden: 'Garden',
    grill: 'Grill',
    seaView: 'Sea view',
    parking: 'Parking space',
    bedLinen: 'Bed linen and towels',
    cot: 'Cot on request',
  },
  contact: {
    intro: 'Tell us when you are coming and how many you are. We reply by email or on WhatsApp.',
    formTitle: 'Enquiry',
    formNote: 'The form sends nothing from this page. It opens your email app or WhatsApp with the message written, and you send it.',
    fields: {
      apartment: 'Apartment',
      arrival: 'Arrival',
      departure: 'Departure',
      guests: 'Number of guests',
      name: 'Your name',
      message: 'Message (optional)',
    },
    sendEmail: 'Send by email',
    sendWhatsApp: 'Send on WhatsApp',
    errors: {
      arrivalMissing: 'Enter your arrival date.',
      arrivalPast: 'The arrival date has already passed.',
      closed: 'We are closed then. We are open from {from} to {to}.',
      departureMissing: 'Enter your departure date.',
      departureBeforeArrival: 'Departure must be after arrival.',
      tooShort: 'The minimum stay at that time of the season is {nights}.',
      guestsMissing: 'Enter the number of guests.',
      tooManyGuests: 'The apartment you chose is {forGuests}.',
      nameMissing: 'Enter your name.',
    },
    sent: {
      email: 'Your email app opened with the message written. All that is left is to send it.',
      whatsapp: 'WhatsApp opened with the message written. All that is left is to send it.',
      fallback: 'If nothing opened, write to us at {email}.',
    },
    message: {
      subject: 'Enquiry: {apartment}, {arrival} – {departure}',
      greeting: 'Hello, I would like to know if the apartment is free on these dates.',
    },
    directTitle: 'Contact us directly',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
  },
  location: {
    intro: 'The house is on a quiet street above the centre of Baška. You walk to the beach, the bakery and the shop, and the car stays in the yard.',
    distancesTitle: 'Distances',
    onFoot: '{min} min on foot',
    map: {
      title: 'Map',
      note: 'The map loads from OpenStreetMap servers only when you open it. Until then this page sends them nothing.',
      show: 'Show the map',
      external: 'Open the map on OpenStreetMap',
      frameTitle: 'Map of Baška with the location marked',
    },
    gettingHereTitle: 'Getting here',
    gettingHere: [
      {
        title: 'By car',
        text: 'You reach Krk over the Krk Bridge, which is free of toll. From the bridge, follow state road D102 to its end in Baška, about an hour.',
      },
      {
        title: 'By bus',
        text: 'Buses run from Rijeka to Baška several times a day. The stop is a few minutes on foot from the house.',
      },
      {
        title: 'By plane',
        text: 'Rijeka Airport is on Krk, near Omišalj. From there you get to us by taxi or hire car.',
      },
    ],
  },
  privacy: {
    description: 'What this website records and how we handle enquiries.',
    templateNote: 'Template. This text has to be reviewed and adapted for each client before the site goes live.',
    updated: 'Last changed: {date}',
    sections: [
      {
        title: 'Who handles your data',
        paragraphs: [
          'The controller is {name}, {address}. For any question about personal data, write to {email}.',
        ],
      },
      {
        title: 'What the website records',
        paragraphs: [
          'This website uses no cookies and no visitor tracking. Fonts and photos load from the same server as the pages.',
          'The server that hosts the website records the IP address, the time and the address of each page opened. These logs are kept for security and for fixing faults.',
        ],
      },
      {
        title: 'Enquiries',
        paragraphs: [
          'The enquiry form sends no data from this website. It opens your email app or WhatsApp with the message written, and you send it yourself.',
          'Once your message arrives we have your name, your email address or phone number, and what you wrote. We use these only to answer you and to arrange your stay. The legal basis is preparing a contract at your request (Article 6(1)(b) of the General Data Protection Regulation).',
          'We delete enquiries that do not lead to a booking after one year. WhatsApp is a Meta service and its own privacy terms apply to it.',
        ],
      },
      {
        title: 'Guest registration',
        paragraphs: [
          'Croatian law requires us to register every guest in the eVisitor system. For that we need the details from your identity card or passport. The legal basis is a legal obligation (Article 6(1)(c) of the Regulation).',
        ],
      },
      {
        title: 'Map',
        paragraphs: [
          'The map on the Location page loads only when you press the button. Your browser then sends your IP address to the OpenStreetMap Foundation, which serves the map. Its privacy policy is at osmfoundation.org/wiki/Privacy_Policy.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You can ask to see your data, have it corrected or deleted, have its use restricted or receive a copy, and you can object to its use. Write to {email}.',
          'You can lodge a complaint with the Croatian Personal Data Protection Agency (azop.hr).',
        ],
      },
    ],
    photosTitle: 'Photos',
    photosNote: 'The photos on this demo website are illustrations and do not show a real property.',
  },
  places: {
    beach: 'Beach',
    bakery: 'Bakery',
    shop: 'Grocery shop',
    bus: 'Bus stop',
    airport: 'Rijeka Airport',
  },
  enquiryBand: {
    title: 'Ask about free dates',
    text: 'Tell us your dates and the number of guests. We reply by email or on WhatsApp.',
  },
  notFound: {
    title: 'Page not found',
    home: 'Go to the home page',
  },
  photoAlt: {
    bay: 'Turquoise bay below bare hills near Baška',
    valley: 'View down a stony valley to the sea and the mainland',
    beach: 'Pebble beach with a tree and a drinking fountain',
    'attic-bedroom': 'Bedroom with a double bed and an open window',
    'attic-bed': 'Bed with a wooden headboard and grey linen',
    'first-floor-living': 'Living room with a blue sofa, a TV and a parquet floor',
    'first-floor-bedroom': 'Bedroom with a white bed by the window',
    'first-floor-kitchen': 'White kitchen with a counter and two bar stools',
    'ground-floor-living': 'Living room with grey sofas and glass doors',
    'ground-floor-bedroom': 'Bedroom with a double bed and purple curtains',
    'ground-floor-kitchen': 'Large white kitchen with an island and three chairs',
  },
};
