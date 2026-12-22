export type Lang = 'en' | 'te' | 'hi';

export const LANG_OPTIONS: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'te', short: 'తె', label: 'తెలుగు' },
  { code: 'hi', short: 'हि', label: 'हिंदी' },
];

export interface JourneyTranslation {
  title: string;
  route: string;
  duration: string;
  vehicle: string;
  caption: string;
  highlights?: string[];
}

export interface FleetTranslation {
  label: string;
  capacity: string;
  tagline: string;
  description: string;
  specs: string[];
  idealFor: string;
}

export interface StepTranslation {
  title: string;
  desc: string;
}

export interface SiteCopy {
  brandName: string;
  brandSub: string;
  brandSubShort: string;
  callNow: string;
  whatsapp: string;
  whatsappQuote: string;
  viewTrips: string;
  explore: string;
  nav: {
    journeys: string;
    fleet: string;
    album: string;
    howItWorks: string;
    reviews: string;
  };
  mobileBadge: string;
  heroEyebrow: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroTitleEnd: string;
  heroDescPrefix: string;
  heroDescBold: string;
  heroDescSuffix: string;
  marqueeLabel: string;
  marqueeHint: string;
  stats: { value: string; label: string }[];
  galleryEyebrow: string;
  galleryTitleStart: string;
  galleryTitleAccent: string;
  galleryDesc: string;
  showFewer: string;
  viewMorePrefix: string;
  viewMoreSuffix: string;
  categories: Record<string, string>;
  journeys: Record<number, JourneyTranslation>;
  highway: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    approaching: string;
    odometer: string;
    stops: string[];
    stopSubtitles: string[];
    stopDurations: string[];
    routeAction: string;
    quoteAction: string;
    scrollHint: string;
  };
  timeline: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    desc: string;
    badge: string;
    steps: StepTranslation[];
  };
  album: {
    eyebrowPrefix: string;
    photosWord: string;
    titleStart: string;
    titleAccent: string;
    desc: string;
    showing: (shown: number, total: number) => string;
    loadMore: string;
    showLess: string;
    openFilmstrip: string;
  };
  fleet: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    idealForLabel: string;
    items: Record<string, FleetTranslation>;
  };
  reviews: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    verifiedGoogle: string;
    writeReview: string;
    ownerBadge: string;
    ownerEyebrow: string;
    ownerTitleStart: string;
    ownerTitleAccent: string;
    ownerTitleEnd: string;
    ownerDesc: string;
    ownerChips: string[];
    tip: string;
  };
  cta: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    desc: string;
  };
  footer: {
    location: string;
    googleReviews: string;
    copyright: string;
  };
  waMessages: {
    general: string;
    fleet: (name: string) => string;
    owner: string;
    photo: (title: string) => string;
  };
  preloaderSub: string;
  preloaderSkip: string;
}

export const COPY: Record<Lang, SiteCopy> = {
  en: {
    brandName: 'Sri Sai Travels',
    brandSub: 'Ongole · 30+ Years',
    brandSubShort: 'Ongole · 30+ Yrs',
    callNow: 'Call Now',
    whatsapp: 'WhatsApp',
    whatsappQuote: 'WhatsApp Quote',
    viewTrips: 'View Trips',
    explore: 'Explore',
    nav: {
      journeys: 'Journeys',
      fleet: 'Fleet',
      album: 'Client Photo Album',
      howItWorks: 'How It Works',
      reviews: 'Reviews',
    },
    mobileBadge: '5.0 Google Rated',
    heroEyebrow: 'Ongole · Andhra Pradesh · All-India Permits',
    heroTitleStart: 'Your Trusted',
    heroTitleAccent: 'Tempo & Car',
    heroTitleEnd: 'Partner Across India.',
    heroDescPrefix: 'Three decades of calm, punctual journeys from Ongole — ',
    heroDescBold: '12 & 14-Seater AC Force Tempo Travellers with TV',
    heroDescSuffix:
      ' and chauffeur-driven AC cars for Srisailam, Tirupati, weddings, airport transfers & custom All-India tours.',
    marqueeLabel: 'Signature Routes & Organised Journeys',
    marqueeHint: 'Hover to pause · Tap to explore',
    stats: [
      { value: '30+', label: 'Years Serving Ongole' },
      { value: '5.0 ★', label: 'Google Verified Rating' },
      { value: '12 & 14', label: 'Seater AC Tempo + Cars' },
      { value: '24 / 7', label: 'All-India & Airport Dispatch' },
    ],
    galleryEyebrow: 'Curated Gallery',
    galleryTitleStart: 'Organised Journeys We Are',
    galleryTitleAccent: 'Known For.',
    galleryDesc:
      'Every destination below reflects our real Andhra Pradesh, South India, and All-India routes. Tap any journey to inspect highlights and inquire instantly.',
    showFewer: 'Show Fewer Journeys',
    viewMorePrefix: 'View More Journeys',
    viewMoreSuffix: 'More',
    categories: {
      All: 'All',
      Pilgrimage: 'Pilgrimage',
      'All-India': 'All-India',
      Events: 'Events',
      Transfers: 'Transfers',
      'Our Fleet': 'Our Fleet',
      'Client Trips': 'Client Trips',
    },
    journeys: {
      1: {
        title: 'Srisailam, Mahanandi & Yaganti',
        route: 'Ongole → Nallamala Ghat Circuit',
        duration: '2 – 3 Days',
        vehicle: '14-Seater AC Tempo Traveller',
        caption:
          'Our most requested family pilgrimage through the misty Nallamala forests, driven by seasoned ghat-road chauffeurs.',
      },
      2: {
        title: 'Tirumala Tirupati & Kanipakam',
        route: 'Ongole → Seven Hills',
        duration: '1 – 2 Days',
        vehicle: '14-Seater AC Tempo Traveller',
        caption:
          'Peaceful overnight departures from Ongole with punctual temple drop-offs for families and senior citizens.',
      },
      3: {
        title: 'Vijayawada Kanaka Durga Temple',
        route: 'Ongole → Indrakeeladri & Amaravati',
        duration: 'Same-Day Return',
        vehicle: '12-Seater AC Tempo & Cars',
        caption:
          'Direct morning-to-evening darshan trips along the Krishna River with spotless vehicles and courteous service.',
      },
      4: {
        title: 'Arunachalam & Kanchipuram Yatra',
        route: 'Ongole → Tamil Nadu Temple Circuit',
        duration: '3 – 4 Days',
        vehicle: '14-Seater AC Tempo Traveller',
        caption:
          'Dedicated full-moon Girivalam and South India temple yatras with interstate permits and rested drivers.',
      },
      5: {
        title: 'Hyderabad Heritage & Airport',
        route: 'Ongole → Old City & RGIA Airport',
        duration: '1 – 3 Days',
        vehicle: 'AC Tempo & Innova Crysta',
        caption:
          'Direct departures to Charminar, Ramoji Film City, Yadadri, corporate meetings, and Shamshabad Airport.',
      },
      6: {
        title: 'Kerala Backwaters & Munnar Hills',
        route: 'Ongole → Kochi · Munnar · Alleppey',
        duration: '5 – 7 Days',
        vehicle: '14-Seater AC Tempo Traveller',
        caption:
          'Custom All-India family holidays crafted at transparent per-km rates with comfortable long-haul touring vans.',
      },
      7: {
        title: 'Weddings & Grand Celebrations',
        route: 'Ongole & Prakasam District',
        duration: 'Custom Event Fleet',
        vehicle: '12 & 14-Seater Tempo Fleet',
        caption:
          'Seamless guest shuttles, marriage baraat convoys, and reception transport handled with punctuality and warmth.',
      },
      8: {
        title: 'Airport, Railway & Bus-Stand Transfers',
        route: '24/7 Dispatch · Ongole, BZA & HYD',
        duration: 'On-Demand',
        vehicle: 'Toyota Innova Crysta · Ertiga · Etios',
        caption:
          'Chauffeur-driven AC cars ready round the clock for early-morning airport drops and urgent station pickups.',
      },
    },
    highway: {
      eyebrow: 'Interactive Route Atlas',
      titleStart: 'From Ongole to',
      titleAccent: 'Every Corner of India.',
      approaching: 'Active Chapter',
      odometer: 'Route Distance',
      stops: ['Ongole', 'Vijayawada', 'Srisailam', 'Tirupati', 'Arunachalam', 'All India'],
      stopSubtitles: [
        'Pickup from Railway Station, Bus Stand, or anywhere in Ongole with 12 & 14-Seater AC Force Tempo Travellers and AC cars.',
        'Direct NH-16 darshan & airport runs along the Krishna River to Kanaka Durga Temple, Amaravati & Gannavaram Airport.',
        'Our signature Nallamala forest ghat pilgrimage covering Mallikarjuna Jyotirlinga, Mahanandi & Yaganti.',
        'Overnight chilled AC departures for peaceful Tirumala Tirupati, Padmavathi Ammavari & Kanipakam darshan.',
        'Interstate AC Tempo Traveller yatras for Annamalaiyar Temple, full-moon Girivalam, Kanchipuram & Golden Temple Vellore.',
        'Interstate tourist permits for Kerala, Shirdi, Varanasi & custom family tours across India.',
      ],
      stopDurations: ['Origin Hub', '~3 hrs', '~4.5 hrs', '~5 hrs', '~8.5 hrs', 'Multi-Day'],
      routeAction: 'View Route Guide',
      quoteAction: 'Plan This Trip',
      scrollHint: 'Scroll to follow the route',
    },
    timeline: {
      eyebrow: 'The Road Ahead',
      titleStart: 'Every Mile Planned With',
      titleAccent: 'Quiet Care.',
      desc: 'From your first phone call in Ongole to stepping back home after darshan or an All-India family tour, every detail is handled personally.',
      badge: '24/7 Dispatch · Instant Confirmation',
      steps: [
        {
          title: 'Tell Us Your Route & Group Size',
          desc: 'Call or message on WhatsApp with your destination, travel dates, and guest count — from 4 to 14 travellers.',
        },
        {
          title: 'Spotless Vehicle Assigned Instantly',
          desc: 'Receive a clean, chilled AC Force Tempo Traveller or sedan/MPV with clear per-km pricing and zero surprise charges.',
        },
        {
          title: 'Punctual Pickup Across Ongole',
          desc: 'Our experienced, courteous chauffeur arrives on time at Ongole Railway Station, Bus Stand, or anywhere in Ongole.',
        },
        {
          title: 'Peaceful Darshan & Safe Return',
          desc: 'Travel relaxed with LED TV, reclining seats, and All-India interstate permits — reaching home with lasting memories.',
        },
      ],
    },
    album: {
      eyebrowPrefix: 'Full Photo Archive',
      photosWord: 'Photos',
      titleStart: 'Client Trips &',
      titleAccent: 'Fleet Album.',
      desc: 'Built to grow with every pilgrimage and family tour — tap any photo to launch the full album filmstrip viewer with swipe and keyboard controls.',
      showing: (shown, total) => `Showing ${shown} of ${total} Photos`,
      loadMore: 'Load More Photos',
      showLess: 'Show Less',
      openFilmstrip: 'Open Full Filmstrip',
    },
    fleet: {
      eyebrow: 'The Fleet',
      titleStart: 'Built for Quiet,',
      titleAccent: 'Effortless',
      titleEnd: 'Miles.',
      idealForLabel: 'Ideal for',
      items: {
        'tempo-14': {
          label: '14-Seater Tempo',
          capacity: '14 Guests + Driver',
          tagline: 'Flagship Force Traveller · AC + LED TV',
          description:
            'Our signature long-distance group coach built for pilgrimages, extended families, and All-India yatras. Generous aisle room, high-roof standing clearance, and dual-zone cooling across every row.',
          specs: [
            'Dual-Zone Roof AC',
            'LED TV & Surround Audio',
            'Push-Back Leatherette Seats',
            'Heavy-Duty Luggage Carrier',
            'Individual Curtains & Reading Lights',
            'All-India Tourist Permit',
          ],
          idealFor: 'Srisailam · Tirupati · Arunachalam · Weddings · All-India Tours',
        },
        'tempo-interior': {
          label: 'Luxury Cabin',
          capacity: '12 & 14 Guests',
          tagline: 'Spotless Two-Tone Leatherette Interiors',
          description:
            'Step inside a calm, spotless cabin designed for effortless multi-day travel. Cushioned cognac-and-cream reclining seats, pleated privacy curtains, overhead storage racks, and gentle suspension for ghat roads.',
          specs: [
            'Reclining Captain-Style Seating',
            'Spotless Sanitized Upholstery',
            'Full Window Privacy Curtains',
            'Overhead Baggage Racks',
            'Mobile Charging Access',
            'Senior-Citizen Friendly Entry Step',
          ],
          idealFor: 'Family Holidays · Senior Pilgrimages · Corporate Outings',
        },
        cars: {
          label: 'AC Cars',
          capacity: '4 to 7 Guests',
          tagline: 'Toyota Innova Crysta · Maruti Ertiga · Toyota Etios',
          description:
            'Private, punctual sedans and premium MPVs for executive business visits, Vijayawada and Hyderabad airport transfers, urgent Ongole railway pickups, and small-family darshan trips.',
          specs: [
            'Innova Crysta · Ertiga · Etios',
            'Chilled Cabin AC',
            '24/7 Early-Morning Dispatch',
            'Airport & Station Tracking',
            'Transparent Per-Km Billing',
            'Courteous Highway Drivers',
          ],
          idealFor: 'Airport Transfers · Business Trips · Quick Station Pickups',
        },
      },
    },
    reviews: {
      eyebrow: 'Voices From The Road',
      titleStart: 'See What Our',
      titleAccent: 'Customers',
      titleEnd: 'Say.',
      verifiedGoogle: 'Verified on Google Maps',
      writeReview: 'Write a Review',
      ownerBadge: 'Verified Owner & Fleet',
      ownerEyebrow: 'Meet Your Host & Lead Chauffeur',
      ownerTitleStart: 'Driven Personally by',
      ownerTitleAccent: 'Vasu',
      ownerTitleEnd: '& Team.',
      ownerDesc:
        'When you book Sri Sai Travels in Ongole, you speak directly with the owner — never a middleman app. Our family-run fleet knows every Srisailam ghat curve, Tirupati darshan timing, and All-India highway route so elders, women, and children travel with complete peace of mind.',
      ownerChips: [
        'Direct Owner Booking',
        'Ghat-Road Experts',
        'Real Vehicle — AP16 TQ 1010',
        'Zero Hidden Charges',
      ],
      tip: 'First time posting a Google review? If Google shows a quick info tooltip, simply tap anywhere on the review box to select 5 stars and post.',
    },
    cta: {
      badge: 'Open 24 Hours · Ongole to All-India',
      titleStart: 'Wherever Your Heart Travels,',
      titleAccent: 'We Take You There.',
      desc: 'Speak directly with our Ongole office for honest rates, instant Tempo Traveller & car availability, and custom All-India itineraries.',
    },
    footer: {
      location: 'Ongole, Prakasam District, Andhra Pradesh · Open 24 Hours',
      googleReviews: 'Google Reviews',
      copyright:
        'Sri Sai Travels, Ongole · 12 & 14-Seater AC Tempo Travellers · AC Cars · All-India Tour Permits',
    },
    waMessages: {
      general:
        'Hello Sri Sai Travels, I would like to check availability for a Tempo Traveller / Car.',
      fleet: (name) =>
        `Hello Sri Sai Travels, I would like a quote for the ${name}.`,
      owner:
        'Hello Vasu garu / Sri Sai Travels, I would like to book a Tempo Traveller / Car.',
      photo: (title) =>
        `Hello Sri Sai Travels, I saw "${title}" in your trip gallery and would like a quote.`,
    },
    preloaderSub: 'AC Tempo Travellers & Cars Across India',
    preloaderSkip: 'Tap anywhere to skip',
  },

  te: {
    brandName: 'శ్రీ సాయి ట్రావెల్స్',
    brandSub: 'ఒంగోలు · 30+ ఏళ్ల అనుభవం',
    brandSubShort: 'ఒంగోలు · 30+ ఏళ్లు',
    callNow: 'కాల్ చేయండి',
    whatsapp: 'వాట్సాప్',
    whatsappQuote: 'వాట్సాప్‌లో ధర అడగండి',
    viewTrips: 'ట్రిప్స్ చూడండి',
    explore: 'చూడండి',
    nav: {
      journeys: 'యాత్రలు',
      fleet: 'వాహనాలు',
      album: 'ఫోటో ఆల్బమ్',
      howItWorks: 'బుకింగ్ విధానం',
      reviews: 'రివ్యూస్',
    },
    mobileBadge: '5.0 గూగుల్ రేటింగ్',
    heroEyebrow: 'ఒంగోలు · ఆంధ్రప్రదేశ్ · ఆల్-ఇండియా పర్మిట్లు',
    heroTitleStart: 'భారతదేశం అంతటా మీ నమ్మకమైన',
    heroTitleAccent: 'టెంపో & కారు',
    heroTitleEnd: 'ప్రయాణ భాగస్వామి.',
    heroDescPrefix: 'ఒంగోలు నుండి 30+ ఏళ్ల నమ్మకమైన ప్రయాణాలు — ',
    heroDescBold: '12 & 14-సీటర్ ఏసీ టెంపో ట్రావెలర్లు (టీవీతో)',
    heroDescSuffix:
      ' మరియు సౌకర్యవంతమైన ఏసీ కార్లు. శ్రీశైలం, తిరుపతి, పెళ్లిళ్లు, ఎయిర్‌పోర్ట్ పికప్‌లు మరియు ఆల్-ఇండియా టూర్లకు అందుబాటులో ఉన్నాయి.',
    marqueeLabel: 'ప్రసిద్ధ మార్గాలు & యాత్రలు',
    marqueeHint: 'ఆపడానికి ట్యాప్ చేయండి · వివరాలు చూడండి',
    stats: [
      { value: '30+', label: 'ఏళ్లుగా ఒంగోలులో సేవలు' },
      { value: '5.0 ★', label: 'గూగుల్ వెరిఫైడ్ రేటింగ్' },
      { value: '12 & 14', label: 'సీటర్ ఏసీ టెంపో + కార్లు' },
      { value: '24 / 7', label: 'ఆల్-ఇండియా & ఎయిర్‌పోర్ట్ సేవలు' },
    ],
    galleryEyebrow: 'మా ప్రయాణాల గ్యాలరీ',
    galleryTitleStart: 'మేము నిర్వహించే ప్రసిద్ధ',
    galleryTitleAccent: 'యాత్రలు & టూర్లు.',
    galleryDesc:
      'ఆంధ్రప్రదేశ్, దక్షిణ భారతదేశం మరియు ఆల్-ఇండియా రూట్లలో మా వాహనాలు నడుస్తున్నాయి. వివరాలు చూడటానికి ఏదైనా యాత్రపై క్లిక్ చేయండి.',
    showFewer: 'తక్కువ యాత్రలు చూపించు',
    viewMorePrefix: 'మరిన్ని యాత్రలు చూడండి',
    viewMoreSuffix: 'మరిన్ని',
    categories: {
      All: 'అన్నీ',
      Pilgrimage: 'పుణ్యక్షేత్రాలు',
      'All-India': 'ఆల్-ఇండియా',
      Events: 'పెళ్లిళ్లు & ఫంక్షన్లు',
      Transfers: 'ఎయిర్‌పోర్ట్ / స్టేషన్',
      'Our Fleet': 'మా వాహనాలు',
      'Client Trips': 'కస్టమర్ ట్రిప్స్',
    },
    journeys: {
      1: {
        title: 'శ్రీశైలం, మహానంది & యాగంటి',
        route: 'ఒంగోలు → నల్లమల ఘాట్ మార్గం',
        duration: '2 – 3 రోజులు',
        vehicle: '14-సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'అనుభవజ్ఞులైన ఘాట్-రోడ్ డ్రైవర్లతో నల్లమల అడవుల గుండా సురక్షితమైన కుటుంబ తీర్థయాత్ర.',
        highlights: [
          'మల్లికార్జున జ్యోతిర్లింగ దర్శనం',
          'మహానంది & యాగంటి ఆలయ సందర్శన',
          'అనుభవజ్ఞులైన ఘాట్-రోడ్ డ్రైవర్',
          'పుష్-బ్యాక్ ఏసీ సీట్లు & ఎల్‌ఈడీ టీవీ',
        ],
      },
      2: {
        title: 'తిరుమల తిరుపతి & కాణిపాకం',
        route: 'ఒంగోలు → ఏడుకొండలు',
        duration: '1 – 2 రోజులు',
        vehicle: '14-సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'కుటుంబాలు మరియు పెద్దల కోసం ఒంగోలు నుండి రాత్రి బయలుదేరి సమయానికి తిరుమల చేర్చే ఏసీ టెంపో సేవ.',
        highlights: [
          'తిరుమల & పద్మావతి అమ్మవారి దర్శనం',
          'కాణిపాకం వినాయక ఆలయం (ఐచ్ఛికం)',
          'సౌకర్యవంతమైన రాత్రి ఏసీ ప్రయాణం',
          'దర్శన సమయానికి అనుగుణంగా వెయిటింగ్',
        ],
      },
      3: {
        title: 'విజయవాడ కనకదుర్గమ్మ ఆలయం',
        route: 'ఒంగోలు → ఇంద్రకీలాద్రి & అమరావతి',
        duration: 'ఒకే రోజులో తిరిగి రాక',
        vehicle: '12-సీటర్ ఏసీ టెంపో & కార్లు',
        caption:
          'కృష్ణా నది తీరాన దుర్గమ్మ దర్శనం కోసం శుభ్రమైన వాహనాలతో ఉదయం వెళ్లి సాయంత్రం తిరిగి వచ్చే సేవ.',
        highlights: [
          'కనకదుర్గమ్మ కొండపై దర్శనం',
          'ప్రకాశం బ్యారేజ్ & అమరావతి',
          'ఒకే రోజులో హాయిగా తిరిగి రాక',
          'చిన్న & పెద్ద కుటుంబాలకు ఉత్తమం',
        ],
      },
      4: {
        title: 'అరుణాచలం & కాంచీపురం యాత్ర',
        route: 'ఒంగోలు → తమిళనాడు ఆలయాల టూర్',
        duration: '3 – 4 రోజులు',
        vehicle: '14-సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'పౌర్ణమి గిరిప్రదక్షిణ మరియు దక్షిణ భారత ఆలయ యాత్రల కోసం ఆల్-ఇండియా పర్మిట్‌తో సౌకర్యవంతమైన వాహనాలు.',
        highlights: [
          'అరుణాచలేశ్వర ఆలయం & గిరిప్రదక్షిణ',
          'కాంచీపురం & వెల్లూరు గోల్డెన్ టెంపుల్',
          'ఆల్-ఇండియా ఇంటర్‌స్టేట్ పర్మిట్లు',
          'దూర యాత్రలకు పెద్ద లగేజ్ క్యారియర్',
        ],
      },
      5: {
        title: 'హైదరాబాద్ సిటీ టూర్ & ఎయిర్‌పోర్ట్',
        route: 'ఒంగోలు → చార్మినార్ & శంషాబాద్ ఎయిర్‌పోర్ట్',
        duration: '1 – 3 రోజులు',
        vehicle: 'ఏసీ టెంపో & ఇన్నోవా క్రిస్టా',
        caption:
          'చార్మినార్, రామోజీ ఫిల్మ్ సిటీ, యాదాద్రి, బిజినెస్ ట్రిప్స్ మరియు 24/7 ఎయిర్‌పోర్ట్ డ్రాప్/పికప్.',
        highlights: [
          'చార్మినార్, బిర్లా మందిర్ & రామోజీ',
          '24/7 శంషాబాద్ ఎయిర్‌పోర్ట్ ట్రాన్స్‌ఫర్లు',
          'సమయానికి నమ్మకమైన పికప్ సేవ',
          'సెడాన్, ఎర్టిగా, ఇన్నోవా & టెంపో',
        ],
      },
      6: {
        title: 'కేరళ బ్యాక్‌వాటర్స్ & మున్నార్ టూర్',
        route: 'ఒంగోలు → కొచ్చి · మున్నార్ · అలెప్పీ',
        duration: '5 – 7 రోజులు',
        vehicle: '14-సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'సరసమైన ధరలతో కుటుంబం అందరూ కలిసి వెళ్లే కస్టమ్ ఆల్-ఇండియా హాలిడే టూర్ ప్యాకేజీలు.',
        highlights: [
          'కస్టమ్ మల్టీ-స్టేట్ టూర్ ప్లాన్',
          'విశాలమైన రిక్లైనింగ్ ఫ్యామిలీ క్యాబిన్',
          'ప్రతి రోజు శుభ్రపరచబడిన వాహనం',
          'స్పష్టమైన డీజిల్ & టోల్ లెక్కింపు',
        ],
      },
      7: {
        title: 'పెళ్లిళ్లు & శుభకార్యాల రవాణా',
        route: 'ఒంగోలు & ప్రకాశం జిల్లా',
        duration: 'మీ అవసరానికి అనుగుణంగా',
        vehicle: '12 & 14-సీటర్ టెంపో వాహనాలు',
        caption:
          'పెళ్లిళ్లు, రిసెప్షన్లు మరియు బంధువుల స్టేషన్ పికప్‌ల కోసం సమయానికి చేరుకునే టెంపో & కారు సేవలు.',
        highlights: [
          'బహుళ టెంపో & కార్ల సమన్వయం',
          'రైల్వే & బస్‌స్టాండ్ అతిథుల పికప్',
          'మర్యాదగల అనుభవజ్ఞులైన డ్రైవర్లు',
          'సమయానికి ఆఫీస్ కోఆర్డినేషన్',
        ],
      },
      8: {
        title: 'ఎయిర్‌పోర్ట్, రైల్వే & బస్‌స్టాండ్ పికప్',
        route: '24/7 సేవ · ఒంగోలు, విజయవాడ & హైదరాబాద్',
        duration: 'ఎప్పుడైనా సిద్ధం',
        vehicle: 'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్',
        caption:
          'తెల్లవారుజామున ఎయిర్‌పోర్ట్ డ్రాప్ లేదా రాత్రి రైల్వే స్టేషన్ పికప్ కోసం ఎప్పుడైనా సిద్ధంగా ఉండే ఏసీ కార్లు.',
        highlights: [
          'ఒంగోలు స్టేషన్ & బస్‌స్టాండ్ తక్షణ సేవ',
          'తెల్లవారుజామున 4 గంటల ఎయిర్‌పోర్ట్ డ్రాప్',
          'ఫ్లైట్/ట్రైన్ ఆలస్యమైనా వెయిటింగ్',
          'శుభ్రమైన చల్లని ఏసీ క్యాబిన్లు',
        ],
      },
    },
    highway: {
      eyebrow: 'రూట్ అట్లాస్',
      titleStart: 'ఒంగోలు నుండి',
      titleAccent: 'భారతదేశం నలుమూలలకు.',
      approaching: 'ప్రస్తుత గమ్యం',
      odometer: 'ప్రయాణ దూరం',
      stops: ['ఒంగోలు', 'విజయవాడ', 'శ్రీశైలం', 'తిరుపతి', 'అరుణాచలం', 'ఆల్ ఇండియా'],
      stopSubtitles: [
        '12 & 14-సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు మరియు ఏసీ కార్లతో రైల్వే స్టేషన్, బస్‌స్టాండ్ లేదా ఒంగోలులో ఎక్కడి నుండైనా తక్షణ సేవ.',
        'కృష్ణా నది తీరాన కనకదుర్గమ్మ ఆలయం, అమరావతి మరియు గన్నవరం ఎయిర్‌పోర్ట్ కోసం నేరుగా NH-16 సేవలు.',
        'అనుభవజ్ఞులైన ఘాట్-రోడ్ డ్రైవర్లతో నల్లమల అడవుల గుండా శ్రీశైలం, మహానంది & యాగంటి కుటుంబ యాత్ర.',
        'తిరుమల తిరుపతి, పద్మావతి అమ్మవారు & కాణిపాకం దర్శనం కోసం రాత్రి హాయిగా బయలుదేరే ఏసీ టెంపో సేవ.',
        'పౌర్ణమి గిరిప్రదక్షిణ, అరుణాచలేశ్వర ఆలయం, కాంచీపురం & వెల్లూరు గోల్డెన్ టెంపుల్ కోసం ఏసీ టెంపో యాత్రలు.',
        'కేరళ, షిర్డీ, కాశీ మరియు భారతదేశం అంతటా కుటుంబ యాత్రల కోసం ఆల్-ఇండియా పర్మిట్లు.',
      ],
      stopDurations: ['ప్రారంభ కేంద్రం', '~3 గంటలు', '~4.5 గంటలు', '~5 గంటలు', '~8.5 గంటలు', 'బహుళ రోజులు'],
      routeAction: 'రూట్ వివరాలు',
      quoteAction: 'ట్రిప్ ప్లాన్ చేయండి',
      scrollHint: 'మార్గాన్ని చూడటానికి స్క్రోల్ చేయండి',
    },
    timeline: {
      eyebrow: 'సులభమైన బుకింగ్',
      titleStart: 'మీ ప్రతి ప్రయాణం',
      titleAccent: 'మా బాధ్యత.',
      desc: 'ఒంగోలులో మీరు ఫోన్ చేసిన క్షణం నుండి యాత్ర ముగిసి సురక్షితంగా ఇంటికి చేరుకునే వరకు ప్రతి విషయాన్ని స్వయంగా పర్యవేక్షిస్తాము.',
      badge: '24/7 సేవ · వెంటనే కన్ఫర్మేషన్',
      steps: [
        {
          title: 'మీ రూట్ & ప్రయాణికుల సంఖ్య చెప్పండి',
          desc: '4 నుండి 14 మంది వరకు ఎక్కడికి, ఏ తేదీల్లో వెళ్లాలనుకుంటున్నారో కాల్ లేదా వాట్సాప్‌లో తెలియజేయండి.',
        },
        {
          title: 'శుభ్రమైన వాహనం & స్పష్టమైన ధర',
          desc: 'ఎటువంటి దాచిన ఛార్జీలు లేకుండా ఏసీ టెంపో లేదా కారుకు స్పష్టమైన రేటు వెంటనే చెబుతాము.',
        },
        {
          title: 'ఒంగోలులో సమయానికి పికప్',
          desc: 'అనుభవజ్ఞులైన డ్రైవర్ సమయానికి రైల్వే స్టేషన్, బస్‌స్టాండ్ లేదా ఒంగోలులో ఎక్కడి నుండైనా పికప్ చేస్తారు.',
        },
        {
          title: 'ఆనందకరమైన దర్శనం & సురక్షిత ప్రయాణం',
          desc: 'ఏసీ, టీవీ మరియు పుష్-బ్యాక్ సీట్లతో హాయిగా యాత్ర పూర్తి చేసి సురక్షితంగా ఇంటికి చేరుకోండి.',
        },
      ],
    },
    album: {
      eyebrowPrefix: 'పూర్తి ఫోటో గ్యాలరీ',
      photosWord: 'ఫోటోలు',
      titleStart: 'కస్టమర్ ట్రిప్స్ &',
      titleAccent: 'వాహనాల ఆల్బమ్.',
      desc: 'ప్రతి కొత్త ట్రిప్ ఫోటోలు ఇక్కడ చేరుతుంటాయి — పెద్దగా చూడటానికి ఏదైనా ఫోటోపై క్లిక్ చేయండి.',
      showing: (shown, total) => `${total} లో ${shown} ఫోటోలు చూపిస్తున్నాము`,
      loadMore: 'మరిన్ని ఫోటోలు చూడండి',
      showLess: 'తక్కువ ఫోటోలు చూపించు',
      openFilmstrip: 'పూర్తి ఆల్బమ్ తెరవండి',
    },
    fleet: {
      eyebrow: 'మా వాహనాలు',
      titleStart: 'సౌకర్యవంతమైన &',
      titleAccent: 'సురక్షిత',
      titleEnd: 'ప్రయాణాల కోసం.',
      idealForLabel: 'ఉత్తమమైనవి',
      items: {
        'tempo-14': {
          label: '14-సీటర్ టెంపో',
          capacity: '14 మంది + డ్రైవర్',
          tagline: 'ఫోర్స్ ట్రావెలర్ · ఏసీ + ఎల్‌ఈడీ టీవీ',
          description:
            'పుణ్యక్షేత్ర యాత్రలు, పెద్ద కుటుంబాలు మరియు ఆల్-ఇండియా టూర్ల కోసం విశాలమైన ఏసీ టెంపో ట్రావెలర్. మంచి లెగ్‌రూమ్ మరియు చల్లని ఏసీ సదుపాయం.',
          specs: [
            'డ్యూయల్-జోన్ రూఫ్ ఏసీ',
            'ఎల్‌ఈడీ టీవీ & మ్యూజిక్ సిస్టమ్',
            'పుష్-బ్యాక్ సీట్లు',
            'లగేజ్ క్యారియర్',
            'కిటికీలకు కర్టన్లు',
            'ఆల్-ఇండియా టూరిస్ట్ పర్మిట్',
          ],
          idealFor: 'శ్రీశైలం · తిరుపతి · అరుణాచలం · పెళ్లిళ్లు · ఆల్-ఇండియా టూర్స్',
        },
        'tempo-interior': {
          label: 'లగ్జరీ క్యాబిన్',
          capacity: '12 & 14 మంది',
          tagline: 'శుభ్రమైన లెదరెట్ ఇంటీరియర్ సీట్లు',
          description:
            'దూర ప్రయాణాలకు అలసట లేకుండా మెత్తని పుష్-బ్యాక్ సీట్లు, శుభ్రమైన కర్టన్లు మరియు పెద్దల సౌకర్యం కోసం సులభమైన ఎంట్రీ స్టెప్.',
          specs: [
            'రిక్లైనింగ్ పుష్-బ్యాక్ సీట్లు',
            'ప్రతి ట్రిప్‌కు శుభ్రపరచబడిన క్యాబిన్',
            'ప్రైవసీ విండో కర్టన్లు',
            'లగేజ్ ర్యాక్ సదుపాయం',
            'మొబైల్ ఛార్జింగ్ పాయింట్లు',
            'పెద్దలకు సులభమైన ఎంట్రీ',
          ],
          idealFor: 'కుటుంబ విహారయాత్రలు · పెద్దల తీర్థయాత్రలు',
        },
        cars: {
          label: 'ఏసీ కార్లు',
          capacity: '4 నుండి 7 మంది',
          tagline: 'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్',
          description:
            'విజయవాడ మరియు హైదరాబాద్ ఎయిర్‌పోర్ట్ డ్రాప్/పికప్, రైల్వే స్టేషన్ పికప్ మరియు బిజినెస్ ట్రిప్స్ కోసం 24 గంటలూ అందుబాటులో ఉండే కార్లు.',
          specs: [
            'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్',
            'చల్లని ఏసీ క్యాబిన్',
            '24/7 తెల్లవారుజామున పికప్',
            'ఎయిర్‌పోర్ట్ ట్రాకింగ్',
            'స్పష్టమైన కిలోమీటర్ రేటు',
            'మర్యాదగల డ్రైవర్లు',
          ],
          idealFor: 'ఎయిర్‌పోర్ట్ ట్రాన్స్‌ఫర్లు · బిజినెస్ ట్రిప్స్ · స్టేషన్ పికప్',
        },
      },
    },
    reviews: {
      eyebrow: 'కస్టమర్ల మాటల్లో',
      titleStart: 'మా ప్రయాణికుల',
      titleAccent: 'అభిప్రాయాలు',
      titleEnd: 'చూడండి.',
      verifiedGoogle: 'గూగుల్ మ్యాప్స్ వెరిఫైడ్',
      writeReview: 'రివ్యూ రాయండి',
      ownerBadge: 'వెరిఫైడ్ ఓనర్ & వాహనం',
      ownerEyebrow: 'యజమాని & ప్రధాన డ్రైవర్',
      ownerTitleStart: 'స్వయంగా',
      ownerTitleAccent: 'వాసు గారు',
      ownerTitleEnd: '& బృందం సేవలు.',
      ownerDesc:
        'ఒంగోలులో శ్రీ సాయి ట్రావెల్స్ బుక్ చేసినప్పుడు మీరు నేరుగా యజమానితోనే మాట్లాడతారు — ఎటువంటి మధ్యవర్తులు ఉండరు. శ్రీశైలం ఘాట్ రోడ్లు, తిరుపతి దర్శన సమయాలు మరియు ఆల్-ఇండియా రూట్లలో మాకు పూర్తి అనుభవం ఉంది.',
      ownerChips: [
        'నేరుగా ఓనర్ బుకింగ్',
        'ఘాట్-రోడ్ నిపుణులు',
        'అసలైన వాహనం — AP16 TQ 1010',
        'దాచిన ఛార్జీలు లేవు',
      ],
      tip: 'మొదటిసారి గూగుల్ రివ్యూ ఇస్తున్నారా? చిన్న సమాచారం బాక్స్ కనిపిస్తే దాని బయట ట్యాప్ చేసి 5 స్టార్స్ ఇచ్చి పోస్ట్ చేయండి.',
    },
    cta: {
      badge: '24 గంటలూ అందుబాటులో · ఒంగోలు నుండి ఆల్-ఇండియా',
      titleStart: 'మీరు ఎక్కడికి వెళ్లాలనుకున్నా,',
      titleAccent: 'మేము సురక్షితంగా చేరుస్తాము.',
      desc: 'తక్కువ ధర, తక్షణ టెంపో & కారు లభ్యత కోసం మా ఒంగోలు ఆఫీసుతో నేరుగా మాట్లాడండి.',
    },
    footer: {
      location: 'ఒంగోలు, ప్రకాశం జిల్లా, ఆంధ్రప్రదేశ్ · 24 గంటలూ తెరిచి ఉంటుంది',
      googleReviews: 'గూగుల్ రివ్యూస్',
      copyright:
        'శ్రీ సాయి ట్రావెల్స్, ఒంగోలు · 12 & 14-సీటర్ ఏసీ టెంపో ట్రావెలర్లు · ఏసీ కార్లు · ఆల్-ఇండియా పర్మిట్లు',
    },
    waMessages: {
      general:
        'నమస్కారం శ్రీ సాయి ట్రావెల్స్, నాకు టెంపో ట్రావెలర్ / కారు బుకింగ్ వివరాలు కావాలి.',
      fleet: (name) =>
        `నమస్కారం శ్రీ సాయి ట్రావెల్స్, ${name} కోసం ధర తెలుసుకోవాలి.`,
      owner:
        'నమస్కారం వాసు గారు / శ్రీ సాయి ట్రావెల్స్, నాకు టెంపో / కారు బుక్ చేయాలి.',
      photo: (title) =>
        `నమస్కారం శ్రీ సాయి ట్రావెల్స్, మీ గ్యాలరీలో "${title}" చూశాను, ధర వివరాలు చెప్పండి.`,
    },
    preloaderSub: 'భారతదేశం అంతటా ఏసీ టెంపో & కారు సేవలు',
    preloaderSkip: 'స్కిప్ చేయడానికి ఎక్కడైనా ట్యాప్ చేయండి',
  },

  hi: {
    brandName: 'श्री साईं ट्रैवल्स',
    brandSub: 'ओंगोल · 30+ साल का अनुभव',
    brandSubShort: 'ओंगोल · 30+ वर्ष',
    callNow: 'कॉल करें',
    whatsapp: 'व्हाट्सएप',
    whatsappQuote: 'व्हाट्सएप पर रेट पूछें',
    viewTrips: 'यात्राएँ देखें',
    explore: 'देखें',
    nav: {
      journeys: 'यात्राएँ',
      fleet: 'गाड़ियाँ',
      album: 'फोटो एल्बम',
      howItWorks: 'बुकिंग कैसे करें',
      reviews: 'रिव्यू',
    },
    mobileBadge: '5.0 गूगल रेटिंग',
    heroEyebrow: 'ओंगोल · आंध्र प्रदेश · ऑल-इंडिया परमिट',
    heroTitleStart: 'पूरे भारत में आपका भरोसेमंद',
    heroTitleAccent: 'टेम्पो और कार',
    heroTitleEnd: 'यात्रा साथी।',
    heroDescPrefix: 'ओंगोल से 30+ वर्षों की सुरक्षित और समय पर सेवा — ',
    heroDescBold: '12 और 14-सीटर एसी टेम्पो ट्रैवलर (टीवी के साथ)',
    heroDescSuffix:
      ' और आरामदायक एसी कारें। श्रीशैलम, तिरुपति, शादी, एयरपोर्ट पिकअप और ऑल-इंडिया टूर के लिए उपलब्ध।',
    marqueeLabel: 'प्रमुख रूट्स और यात्राएँ',
    marqueeHint: 'रोकने के लिए होवर करें · विवरण देखें',
    stats: [
      { value: '30+', label: 'वर्षों से ओंगोल में सेवा' },
      { value: '5.0 ★', label: 'गूगल वेरिफाइड रेटिंग' },
      { value: '12 & 14', label: 'सीटर एसी टेम्पो + कारें' },
      { value: '24 / 7', label: 'ऑल-इंडिया व एयरपोर्ट सेवा' },
    ],
    galleryEyebrow: 'हमारी यात्रा गैलरी',
    galleryTitleStart: 'हमारे प्रमुख और पसंदीदा',
    galleryTitleAccent: 'तीर्थ व टूर।',
    galleryDesc:
      'आंध्र प्रदेश, दक्षिण भारत और ऑल-इंडिया रूट्स की वास्तविक यात्राएँ। पूरी जानकारी और रेट के लिए किसी भी यात्रा पर टैप करें।',
    showFewer: 'कम यात्राएँ दिखाएँ',
    viewMorePrefix: 'और यात्राएँ देखें',
    viewMoreSuffix: 'और',
    categories: {
      All: 'सभी',
      Pilgrimage: 'तीर्थयात्रा',
      'All-India': 'ऑल-इंडिया',
      Events: 'शादी / फंक्शन',
      Transfers: 'एयरपोर्ट / स्टेशन',
      'Our Fleet': 'हमारी गाड़ियाँ',
      'Client Trips': 'कस्टमर ट्रिप्स',
    },
    journeys: {
      1: {
        title: 'श्रीशैलम, महानंदी और यागंती',
        route: 'ओंगोल → नल्लमला घाट सर्किट',
        duration: '2 – 3 दिन',
        vehicle: '14-सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'अनुभवी घाट-रोड ड्राइवरों के साथ नल्लमला पहाड़ियों से होकर सुरक्षित पारिवारिक तीर्थयात्रा।',
        highlights: [
          'मल्लिकार्जुन ज्योतिर्लिंग दर्शन',
          'महानंदी व यागंती मंदिर भ्रमण',
          'अनुभवी घाट-रोड ड्राइवर',
          'पुश-बैक एसी सीटें व एलईडी टीवी',
        ],
      },
      2: {
        title: 'तिरुमला तिरुपति और काणिपाकम',
        route: 'ओंगोल → सप्तगिरि दर्शन',
        duration: '1 – 2 दिन',
        vehicle: '14-सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'परिवार और बुजुर्गों के लिए ओंगोल से आरामदायक रात्रि प्रस्थान और समय पर मंदिर ड्रॉप।',
        highlights: [
          'तिरुमला व पद्मावती अम्मावारी दर्शन',
          'काणिपाकम विनायक ऐड-ऑन',
          'आरामदायक रात्रि एसी यात्रा',
          'दर्शन समय के अनुसार सुविधाजनक प्रतीक्षा',
        ],
      },
      3: {
        title: 'विजयवाड़ा कनकदुर्गा मंदिर',
        route: 'ओंगोल → इंद्रकीलाद्री व अमरावती',
        duration: 'उसी दिन वापसी',
        vehicle: '12-सीटर एसी टेम्पो व कारें',
        caption:
          'कृष्णा नदी किनारे कनकदुर्गा दर्शन के लिए साफ गाड़ियों के साथ सुबह जाना और शाम वापसी।',
        highlights: [
          'कनकदुर्गा हिलटॉप दर्शन',
          'प्रकाशम बैराज व अमरावती',
          'उसी दिन आरामदायक वापसी',
          'छोटे व बड़े परिवारों के लिए उपयुक्त',
        ],
      },
      4: {
        title: 'अरुणाचलम और कांचीपुरम यात्रा',
        route: 'ओंगोल → तमिलनाडु मंदिर सर्किट',
        duration: '3 – 4 दिन',
        vehicle: '14-सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'पूर्णिमा गिरिवलम और दक्षिण भारत मंदिर यात्रा के लिए ऑल-इंडिया परमिट वाली आरामदायक गाड़ियाँ।',
        highlights: [
          'अरुणाचलम मंदिर व गिरिवलम',
          'कांचीपुरम व वेल्लोर गोल्डन टेम्पल',
          'ऑल-इंडिया इंटरस्टेट परमिट शामिल',
          'लंबी यात्रा हेतु बड़ा लगेज कैरियर',
        ],
      },
      5: {
        title: 'हैदराबाद टूर और एयरपोर्ट',
        route: 'ओंगोल → चारमीनार व शमशाबाद एयरपोर्ट',
        duration: '1 – 3 दिन',
        vehicle: 'एसी टेम्पो व इनोवा क्रिस्टा',
        caption:
          'चारमीनार, रामोजी फिल्म सिटी, यादाद्री, बिजनेस ट्रिप और 24/7 एयरपोर्ट पिकअप/ड्रॉप।',
        highlights: [
          'चारमीनार, बिड़ला मंदिर व रामोजी',
          '24/7 शमशाबाद एयरपोर्ट ट्रांसफर',
          'समय पर भरोसेमंद पिकअप ट्रैकिंग',
          'सेडान, अर्टिगा, इनोवा व टेम्पो',
        ],
      },
      6: {
        title: 'केरल बैकवाटर्स और मुन्नार हिल्स',
        route: 'ओंगोल → कोच्चि · मुन्नार · अल्लेप्पी',
        duration: '5 – 7 दिन',
        vehicle: '14-सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'सही किराए और आरामदायक लंबी दूरी की गाड़ियों के साथ कस्टम ऑल-इंडिया फैमिली हॉलिडे टूर।',
        highlights: [
          'कस्टम मल्टी-स्टेट टूर प्लान',
          'विशाल रिक्लाइनिंग फैमिली केबिन',
          'रोजाना साफ-सुथरी सैनिटाइज्ड गाड़ी',
          'स्पष्ट ईंधन व टोल किराया',
        ],
      },
      7: {
        title: 'शादी और बड़े पारिवारिक समारोह',
        route: 'ओंगोल व प्रकाशम जिला',
        duration: 'जरूरत अनुसार बुकिंग',
        vehicle: '12 और 14-सीटर टेम्पो फ्लीट',
        caption:
          'शादी, रिसेप्शन और मेहमानों के स्टेशन पिकअप के लिए समय पर पहुँचने वाली गाड़ियाँ।',
        highlights: [
          'कई टेम्पो व कारों का समन्वय',
          'रेलवे व बस-स्टैंड मेहमान पिकअप',
          'विनम्र व अनुभवी ड्राइवर',
          'ऑन-कॉल इवेंट कोऑर्डिनेशन',
        ],
      },
      8: {
        title: 'एयरपोर्ट, रेलवे और बस-स्टैंड पिकअप',
        route: '24/7 सेवा · ओंगोल, विजयवाड़ा व हैदराबाद',
        duration: 'तुरंत उपलब्ध',
        vehicle: 'इनोवा क्रिस्टा · अर्टिगा · इटियोस',
        caption:
          'सुबह 4 बजे एयरपोर्ट ड्रॉप हो या रात को रेलवे स्टेशन पिकअप — हमेशा तैयार एसी कारें।',
        highlights: [
          'ओंगोल स्टेशन व बस-स्टैंड तुरंत सेवा',
          'सुबह 4 बजे एयरपोर्ट ड्रॉप',
          'फ्लाइट/ट्रेन देरी पर प्रतीक्षा',
          'साफ-सुथरा कूल एसी केबिन',
        ],
      },
    },
    highway: {
      eyebrow: 'रूट एटलस',
      titleStart: 'ओंगोल से',
      titleAccent: 'पूरे भारत के हर कोने तक।',
      approaching: 'सक्रिय पड़ाव',
      odometer: 'यात्रा दूरी',
      stops: ['ओंगोल', 'विजयवाड़ा', 'श्रीशैलम', 'तिरुपति', 'अरुणाचलम', 'ऑल इंडिया'],
      stopSubtitles: [
        '12 और 14-सीटर एसी फोर्स टेम्पो ट्रैवलर व एसी कारों के साथ रेलवे स्टेशन, बस-स्टैंड या ओंगोल में कहीं से भी तुरंत पिकअप।',
        'कृष्णा नदी किनारे कनकदुर्गा मंदिर, अमरावती और गन्नवरम एयरपोर्ट के लिए सीधी NH-16 सेवा।',
        'अनुभवी घाट-रोड ड्राइवरों के साथ नल्लमला पहाड़ियों से श्रीशैलम, महानंदी और यागंती की सुरक्षित तीर्थयात्रा।',
        'तिरुमला तिरुपति, पद्मावती अम्मावारी और काणिपाकम दर्शन के लिए आरामदायक रात्रि एसी यात्रा।',
        'पूर्णिमा गिरिवलम, अरुणाचलम मंदिर, कांचीपुरम व वेल्लोर गोल्डन टेम्पल के लिए इंटरस्टेट एसी टेम्पो यात्रा।',
        'केरल, शिरडी, वाराणसी और पूरे भारत के कस्टम फैमिली टूर के लिए ऑल-इंडिया परमिट।',
      ],
      stopDurations: ['प्रस्थान केंद्र', '~3 घंटे', '~4.5 घंटे', '~5 घंटे', '~8.5 घंटे', 'मल्टी-डे'],
      routeAction: 'रूट गाइड देखें',
      quoteAction: 'ट्रिप प्लान करें',
      scrollHint: 'रूट देखने के लिए स्क्रॉल करें',
    },
    timeline: {
      eyebrow: 'आसान बुकिंग प्रक्रिया',
      titleStart: 'आपकी हर यात्रा,',
      titleAccent: 'हमारी जिम्मेदारी।',
      desc: 'ओंगोल में पहले कॉल से लेकर दर्शन करके सुरक्षित घर वापसी तक, हर व्यवस्था हम स्वयं सँभालते हैं।',
      badge: '24/7 सेवा · तुरंत कन्फर्मेशन',
      steps: [
        {
          title: 'अपना रूट और यात्रियों की संख्या बताएँ',
          desc: '4 से 14 यात्रियों के लिए कहाँ और किस तारीख को जाना है, कॉल या व्हाट्सएप पर बताएँ।',
        },
        {
          title: 'साफ गाड़ी और स्पष्ट किराया',
          desc: 'बिना किसी छिपे चार्ज के एसी टेम्पो या कार का बिल्कुल सही प्रति-किमी रेट पाएँ।',
        },
        {
          title: 'ओंगोल में समय पर पिकअप',
          desc: 'अनुभवी और विनम्र ड्राइवर समय पर रेलवे स्टेशन, बस-स्टैंड या ओंगोल में कहीं से भी पिकअप करते हैं।',
        },
        {
          title: 'सुखद दर्शन और सुरक्षित वापसी',
          desc: 'एसी, टीवी और पुश-बैक सीटों के साथ आराम से सफर पूरा करें और खुशियाँ लेकर लौटें।',
        },
      ],
    },
    album: {
      eyebrowPrefix: 'पूरा फोटो संग्रह',
      photosWord: 'फोटो',
      titleStart: 'कस्टमर ट्रिप्स और',
      titleAccent: 'गाड़ियों का एल्बम।',
      desc: 'हर नई यात्रा की तस्वीरें यहाँ जुड़ती रहती हैं — बड़ा देखने के लिए किसी भी फोटो पर टैप करें।',
      showing: (shown, total) => `${total} में से ${shown} फोटो दिख रहे हैं`,
      loadMore: 'और फोटो देखें',
      showLess: 'कम फोटो दिखाएँ',
      openFilmstrip: 'पूरा एल्बम खोलें',
    },
    fleet: {
      eyebrow: 'हमारी गाड़ियाँ',
      titleStart: 'आरामदायक और',
      titleAccent: 'भरोसेमंद',
      titleEnd: 'सफर के लिए।',
      idealForLabel: 'उपयुक्त',
      items: {
        'tempo-14': {
          label: '14-सीटर टेम्पो',
          capacity: '14 यात्री + ड्राइवर',
          tagline: 'फोर्स ट्रैवलर · एसी + एलईडी टीवी',
          description:
            'तीर्थयात्रा, बड़े परिवार और ऑल-इंडिया टूर के लिए हमारी सबसे लोकप्रिय एसी टेम्पो ट्रैवलर। भरपूर लेगरूम और शानदार कूलिंग।',
          specs: [
            'डुअल-ज़ोन रूफ एसी',
            'एलईडी टीवी व म्यूजिक सिस्टम',
            'पुश-बैक लेदर सीटें',
            'मजबूत लगेज कैरियर',
            'पर्दे व रीडिंग लाइट्स',
            'ऑल-इंडिया टूरिस्ट परमिट',
          ],
          idealFor: 'श्रीशैलम · तिरुपति · अरुणाचलम · शादी · ऑल-इंडिया टूर',
        },
        'tempo-interior': {
          label: 'लक्ज़री केबिन',
          capacity: '12 और 14 यात्री',
          tagline: 'साफ-सुथरा टू-टोन लेदर इंटीरियर',
          description:
            'लंबी यात्राओं के लिए आरामदायक रिक्लाइनिंग सीटें, प्राइवेसी पर्दे, ऊपर सामान रखने की जगह और बुजुर्गों के लिए आसान एंट्री।',
          specs: [
            'रिक्लाइनिंग आरामदायक सीटें',
            'हर ट्रिप के बाद सैनिटाइज्ड केबिन',
            'प्राइवेसी विंडो पर्दे',
            'ऊपर लगेज रैक',
            'मोबाइल चार्जिंग सुविधा',
            'बुजुर्गों के लिए आसान स्टेप',
          ],
          idealFor: 'फैमिली हॉलिडे · वरिष्ठ तीर्थयात्रा · कॉर्पोरेट ट्रिप',
        },
        cars: {
          label: 'एसी कारें',
          capacity: '4 से 7 यात्री',
          tagline: 'इनोवा क्रिस्टा · अर्टिगा · इटियोस',
          description:
            'विजयवाड़ा और हैदराबाद एयरपोर्ट ड्रॉप/पिकअप, रेलवे स्टेशन सेवा और बिजनेस ट्रिप्स के लिए 24 घंटे उपलब्ध निजी कारें।',
          specs: [
            'इनोवा क्रिस्टा · अर्टिगा · इटियोस',
            'बढ़िया केबिन एसी',
            '24/7 सुबह जल्दी पिकअप',
            'एयरपोर्ट व ट्रेन ट्रैकिंग',
            'सही व स्पष्ट बिलिंग',
            'विनम्र हाईवे ड्राइवर',
          ],
          idealFor: 'एयरपोर्ट ट्रांसफर · बिजनेस ट्रिप · स्टेशन पिकअप',
        },
      },
    },
    reviews: {
      eyebrow: 'ग्राहकों की जुबानी',
      titleStart: 'देखिए हमारे',
      titleAccent: 'ग्राहक',
      titleEnd: 'क्या कहते हैं।',
      verifiedGoogle: 'गूगल मैप्स वेरिफाइड',
      writeReview: 'रिव्यू लिखें',
      ownerBadge: 'वेरिफाइड ओनर व गाड़ी',
      ownerEyebrow: 'मालिक व प्रमुख ड्राइवर',
      ownerTitleStart: 'स्वयं',
      ownerTitleAccent: 'वासु जी',
      ownerTitleEnd: 'और टीम द्वारा सेवा।',
      ownerDesc:
        'ओंगोल में श्री साईं ट्रैवल्स बुक करते समय आप सीधे मालिक से बात करते हैं — कोई बीच वाला ऐप नहीं। श्रीशैलम घाट रोड, तिरुपति दर्शन और ऑल-इंडिया रूट्स का हमें पूरा अनुभव है।',
      ownerChips: [
        'सीधे मालिक से बुकिंग',
        'घाट-रोड विशेषज्ञ',
        'असली गाड़ी — AP16 TQ 1010',
        'कोई छिपा चार्ज नहीं',
      ],
      tip: 'पहली बार गूगल रिव्यू दे रहे हैं? यदि छोटा जानकारी बॉक्स दिखे तो उसके बाहर टैप करके 5 स्टार चुनें और पोस्ट करें।',
    },
    cta: {
      badge: '24 घंटे उपलब्ध · ओंगोल से ऑल-इंडिया',
      titleStart: 'आप जहाँ भी जाना चाहें,',
      titleAccent: 'हम आपको सुरक्षित पहुँचाएँगे।',
      desc: 'सही किराया, तुरंत टेम्पो और कार उपलब्धता के लिए सीधे हमारे ओंगोल ऑफिस से बात करें।',
    },
    footer: {
      location: 'ओंगोल, प्रकाशम जिला, आंध्र प्रदेश · 24 घंटे खुला',
      googleReviews: 'गूगल रिव्यू',
      copyright:
        'श्री साईं ट्रैवल्स, ओंगोल · 12 और 14-सीटर एसी टेम्पो ट्रैवलर · एसी कारें · ऑल-इंडिया परमिट',
    },
    waMessages: {
      general:
        'नमस्ते श्री साईं ट्रैवल्स, मुझे टेम्पो ट्रैवलर / कार बुकिंग की जानकारी चाहिए।',
      fleet: (name) =>
        `नमस्ते श्री साईं ट्रैवल्स, मुझे ${name} का किराया जानना है।`,
      owner:
        'नमस्ते वासु जी / श्री साईं ट्रैवल्स, मुझे टेम्पो / कार बुक करनी है।',
      photo: (title) =>
        `नमस्ते श्री साईं ट्रैवल्स, मैंने आपकी गैलरी में "${title}" देखा, कृपया रेट बताएँ।`,
    },
    preloaderSub: 'पूरे भारत में एसी टेम्पो और कार सेवाएँ',
    preloaderSkip: 'स्किप करने के लिए कहीं भी टैप करें',
  },
};

