import type { Dictionary } from './types';

export const de: Dictionary = {
  meta: {
    title: 'Apartments in Baška, 200 m vom Meer',
    description:
      'Drei Apartments für 2, 4 und 6 Gäste in Baška auf der Insel Krk, 200 Meter vom Strand. Ihre Anfrage geht direkt an die Gastgeber.',
  },
  nav: {
    apartments: 'Apartments',
    location: 'Lage',
    contact: 'Kontakt',
    privacy: 'Datenschutz',
  },
  a11y: {
    skipToContent: 'Zum Inhalt springen',
    mainNav: 'Hauptmenü',
    languages: 'Sprache',
  },
  footer: {
    demoNote: 'Demo-Website – kein echtes Unternehmen',
  },
  home: {
    place: 'Baška, Insel Krk',
    title: 'Drei Apartments, 200 Meter vom Meer',
    intro: 'Für zwei, vier oder sechs Gäste. Zum Strand gehen Sie drei Minuten bergab.',
    allApartments: 'Alle Apartments',
    welcome: {
      title: 'Willkommen',
      text: 'Wir führen das Haus selbst. Wir empfangen Sie an der Tür und zeigen Ihnen, wo Sie parken. Wir sagen Ihnen auch, in welcher Bäckerei das Brot um neun ausverkauft ist.',
      signature: 'Ihre Gastgeber',
    },
    apartmentsIntro: 'Drei Apartments in einem Haus, jedes mit eigenem Eingang.',
    nearbyTitle: 'In der Nähe',
    includedTitle: 'Im Preis inbegriffen',
    included: ['Ein Parkplatz im Hof', 'Klimaanlage und WLAN', 'Bettwäsche und Handtücher', 'Kurtaxe'],
  },
  common: {
    enquire: 'Anfrage senden',
    forGuests: { one: 'für {n} Gast', other: 'für {n} Gäste' },
    fromPrice: 'ab {price} pro Nacht',
  },
  apartments: {
    attic: {
      name: 'Dachgeschoss',
      feature: 'Balkon mit Meerblick',
      description:
        'Das Dachgeschoss ist das kleinste Apartment im Haus und für ein Paar gedacht. Das Schlafzimmer liegt unter der Dachschräge, vom Balkon sehen Sie über die Dächer aufs Meer. Es geht zwei Treppen hinauf, einen Aufzug gibt es nicht.',
    },
    'first-floor': {
      name: 'Erster Stock',
      feature: 'zwei Schlafzimmer',
      description:
        'Im ersten Stock gibt es zwei Schlafzimmer, eines mit Doppelbett und eines mit zwei Einzelbetten. Die Küche hat einen Geschirrspüler, die Waschmaschine steht im Bad. Der Balkon geht zum Garten.',
    },
    'ground-floor': {
      name: 'Erdgeschoss',
      feature: 'Terrasse und Garten',
      description:
        'Das Erdgeschoss ist das größte Apartment, mit drei Schlafzimmern und zwei Bädern. Von der überdachten Terrasse gehen Sie direkt in den Garten, wo der Grill steht. Es gibt keine Stufen, das ist praktisch für Familien mit kleinen Kindern. Wenn Sie ein Kinderbett brauchen, sagen Sie uns bitte vorher Bescheid.',
    },
  },
  apartment: {
    aboutTitle: 'Über das Apartment',
    size: 'Größe',
    guests: 'Gäste',
    bedrooms: 'Schlafzimmer',
    bathrooms: 'Bäder',
    beds: 'Betten',
    checkIn: 'Anreise',
    checkOut: 'Abreise',
    from: 'ab {time} Uhr',
    until: 'bis {time} Uhr',
    amenitiesTitle: 'Ausstattung',
    pricesTitle: 'Preise',
    pricesNote: 'Die Preise gelten pro Nacht für das ganze Apartment. Von November bis März haben wir geschlossen.',
    season: 'Saison',
    perNight: 'Preis pro Nacht',
    minStay: 'Mindestaufenthalt',
  },
  gallery: {
    enlarge: 'Foto vergrößern',
    previous: 'Vorheriges Foto',
    next: 'Nächstes Foto',
    close: 'Schließen',
  },
  seasons: {
    low: 'Nebensaison',
    mid: 'Zwischensaison',
    high: 'Hauptsaison',
  },
  nights: { one: '{n} Nacht', other: '{n} Nächte' },
  beds: {
    double: { one: '{n} Doppelbett', other: '{n} Doppelbetten' },
    single: { one: '{n} Einzelbett', other: '{n} Einzelbetten' },
  },
  amenities: {
    wifi: 'WLAN',
    airConditioning: 'Klimaanlage',
    kitchen: 'Ausgestattete Küche',
    dishwasher: 'Geschirrspüler',
    washingMachine: 'Waschmaschine',
    tv: 'Fernseher',
    balcony: 'Balkon',
    terrace: 'Terrasse',
    garden: 'Garten',
    grill: 'Grill',
    seaView: 'Meerblick',
    parking: 'Parkplatz',
    bedLinen: 'Bettwäsche und Handtücher',
    cot: 'Kinderbett auf Anfrage',
  },
  contact: {
    intro: 'Schreiben Sie uns, wann Sie kommen und wie viele Sie sind. Wir antworten per E-Mail oder WhatsApp.',
    formTitle: 'Anfrage',
    formNote: 'Das Formular sendet nichts von dieser Seite. Es öffnet Ihr E-Mail-Programm oder WhatsApp mit der fertigen Nachricht, und Sie schicken sie ab.',
    fields: {
      apartment: 'Apartment',
      arrival: 'Anreise',
      departure: 'Abreise',
      guests: 'Anzahl der Gäste',
      name: 'Ihr Name',
      message: 'Nachricht (optional)',
    },
    sendEmail: 'Per E-Mail senden',
    sendWhatsApp: 'Per WhatsApp senden',
    errors: {
      arrivalMissing: 'Geben Sie das Anreisedatum ein.',
      arrivalPast: 'Das Anreisedatum liegt in der Vergangenheit.',
      closed: 'Dann haben wir geschlossen. Geöffnet ist vom {from} bis {to}.',
      departureMissing: 'Geben Sie das Abreisedatum ein.',
      departureBeforeArrival: 'Die Abreise muss nach der Anreise liegen.',
      tooShort: 'Der Mindestaufenthalt in diesem Teil der Saison beträgt {nights}.',
      guestsMissing: 'Geben Sie die Anzahl der Gäste ein.',
      tooManyGuests: 'Das gewählte Apartment ist {forGuests}.',
      nameMissing: 'Geben Sie Ihren Namen ein.',
    },
    sent: {
      email: 'Ihr E-Mail-Programm hat sich mit der fertigen Nachricht geöffnet. Sie müssen sie nur noch abschicken.',
      whatsapp: 'WhatsApp hat sich mit der fertigen Nachricht geöffnet. Sie müssen sie nur noch abschicken.',
      fallback: 'Falls sich nichts geöffnet hat, schreiben Sie uns an {email}.',
    },
    message: {
      subject: 'Anfrage: {apartment}, {arrival} – {departure}',
      greeting: 'Guten Tag, ich möchte wissen, ob das Apartment in diesem Zeitraum frei ist.',
    },
    directTitle: 'Direkter Kontakt',
    email: 'E-Mail',
    phone: 'Telefon',
    address: 'Adresse',
  },
  location: {
    intro: 'Das Haus steht in einer ruhigen Straße oberhalb des Zentrums von Baška. Zum Strand, zur Bäckerei und zum Laden gehen Sie zu Fuß, das Auto bleibt im Hof.',
    distancesTitle: 'Entfernungen',
    onFoot: '{min} Min. zu Fuß',
    map: {
      title: 'Karte',
      note: 'Die Karte wird erst von den Servern von OpenStreetMap geladen, wenn Sie sie öffnen. Bis dahin sendet diese Seite nichts dorthin.',
      show: 'Karte anzeigen',
      external: 'Karte bei OpenStreetMap öffnen',
      frameTitle: 'Karte von Baška mit markiertem Standort',
    },
    gettingHereTitle: 'Anreise',
    gettingHere: [
      {
        title: 'Mit dem Auto',
        text: 'Auf die Insel Krk kommen Sie über die Krk-Brücke, die mautfrei ist. Von der Brücke fahren Sie auf der Staatsstraße D102 bis zum Ende nach Baška, etwa eine Stunde.',
      },
      {
        title: 'Mit dem Bus',
        text: 'Von Rijeka fahren mehrmals täglich Busse nach Baška. Die Haltestelle ist wenige Gehminuten vom Haus entfernt.',
      },
      {
        title: 'Mit dem Flugzeug',
        text: 'Der Flughafen Rijeka liegt auf Krk, bei Omišalj. Von dort kommen Sie mit dem Taxi oder einem Mietwagen zu uns.',
      },
    ],
  },
  privacy: {
    description: 'Was diese Website aufzeichnet und wie wir mit Anfragen umgehen.',
    templateNote: 'Vorlage. Dieser Text muss vor der Veröffentlichung für jeden Kunden geprüft und angepasst werden.',
    updated: 'Letzte Änderung: {date}',
    sections: [
      {
        title: 'Wer Ihre Daten verarbeitet',
        paragraphs: [
          'Verantwortlich ist {name}, {address}. Bei Fragen zu personenbezogenen Daten schreiben Sie an {email}.',
        ],
      },
      {
        title: 'Was die Website aufzeichnet',
        paragraphs: [
          'Diese Website verwendet keine Cookies und keine Besucherstatistik. Schriften und Fotos werden vom selben Server geladen wie die Seiten.',
          'Der Server, auf dem die Website liegt, speichert die IP-Adresse, die Uhrzeit und die Adresse jeder aufgerufenen Seite. Diese Protokolle dienen der Sicherheit und der Fehlerbehebung.',
        ],
      },
      {
        title: 'Anfragen',
        paragraphs: [
          'Das Anfrageformular sendet keine Daten von dieser Website. Es öffnet Ihr E-Mail-Programm oder WhatsApp mit der fertigen Nachricht, die Sie selbst abschicken.',
          'Wenn Ihre Nachricht bei uns ankommt, haben wir Ihren Namen, Ihre E-Mail-Adresse oder Telefonnummer und das, was Sie geschrieben haben. Wir verwenden diese Daten nur, um Ihnen zu antworten und Ihren Aufenthalt zu vereinbaren. Rechtsgrundlage ist die Vorbereitung eines Vertrags auf Ihre Anfrage (Art. 6 Abs. 1 lit. b der Datenschutz-Grundverordnung).',
          'Anfragen, aus denen keine Buchung wird, löschen wir nach einem Jahr. WhatsApp ist ein Dienst von Meta, für den dessen eigene Datenschutzbestimmungen gelten.',
        ],
      },
      {
        title: 'Anmeldung der Gäste',
        paragraphs: [
          'Die kroatischen Vorschriften verpflichten uns, jeden Gast im System eVisitor anzumelden. Dafür brauchen wir die Angaben aus Ihrem Personalausweis oder Reisepass. Rechtsgrundlage ist eine gesetzliche Pflicht (Art. 6 Abs. 1 lit. c der Verordnung).',
        ],
      },
      {
        title: 'Karte',
        paragraphs: [
          'Die Karte auf der Seite Lage wird erst geladen, wenn Sie die Schaltfläche drücken. Ihr Browser sendet dann Ihre IP-Adresse an die OpenStreetMap Foundation, die die Karte bereitstellt. Deren Datenschutzerklärung finden Sie unter osmfoundation.org/wiki/Privacy_Policy.',
        ],
      },
      {
        title: 'Ihre Rechte',
        paragraphs: [
          'Sie können Auskunft über Ihre Daten verlangen, sie berichtigen oder löschen lassen, die Verarbeitung einschränken lassen, eine Kopie erhalten und der Verarbeitung widersprechen. Schreiben Sie an {email}.',
          'Eine Beschwerde können Sie bei der kroatischen Datenschutzbehörde einreichen (azop.hr).',
        ],
      },
    ],
    photosTitle: 'Fotos',
    photosNote: 'Die Fotos auf dieser Demo-Website sind Symbolbilder und zeigen keine echte Unterkunft.',
  },
  places: {
    beach: 'Strand',
    bakery: 'Bäckerei',
    shop: 'Lebensmittelgeschäft',
    bus: 'Bushaltestelle',
    airport: 'Flughafen Rijeka',
  },
  enquiryBand: {
    title: 'Fragen Sie nach freien Terminen',
    text: 'Nennen Sie uns Ihre Reisedaten und die Zahl der Gäste. Wir antworten per E-Mail oder WhatsApp.',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    home: 'Zur Startseite',
  },
  photoAlt: {
    bay: 'Türkisfarbene Bucht unter kahlen Hügeln bei Baška',
    valley: 'Blick durch ein steiniges Tal auf das Meer und das Festland',
    beach: 'Kiesstrand mit einem Baum und einem Trinkbrunnen',
    'attic-bedroom': 'Schlafzimmer mit Doppelbett und offenem Fenster',
    'attic-bed': 'Bett mit hölzernem Kopfteil und grauer Bettwäsche',
    'first-floor-living': 'Wohnzimmer mit blauem Sofa, Fernseher und Parkettboden',
    'first-floor-bedroom': 'Schlafzimmer mit weißem Bett am Fenster',
    'first-floor-kitchen': 'Weiße Küche mit Theke und zwei Barhockern',
    'ground-floor-living': 'Wohnzimmer mit grauen Sofas und Glastüren',
    'ground-floor-bedroom': 'Schlafzimmer mit Doppelbett und violetten Vorhängen',
    'ground-floor-kitchen': 'Große weiße Küche mit Kochinsel und drei Stühlen',
  },
};
