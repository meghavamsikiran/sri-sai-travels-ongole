export type Lang = 'en' | 'te' | 'ta' | 'hi';

export const LANG_OPTIONS: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'te', short: 'తె', label: 'తెలుగు' },
  { code: 'ta', short: 'த', label: 'தமிழ்' },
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
  viewStopsPhotos: string;
  placesCovered: string;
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
  viewMore: (count: number) => string;
  categories: Record<string, string>;
  journeys: Record<number, JourneyTranslation>;
  highway: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    approaching: string;
    odometer: string;
    kmUnit: string;
    stops: string[];
    stopRegions: string[];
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
    readReviews: string;
    writeReview: string;
    ownerBadge: string;
    ownerEyebrow: string;
    ownerTitleStart: string;
    ownerTitleAccent: string;
    ownerTitleEnd: string;
    ownerDesc: string;
    ownerChips: string[];
  };
  cta: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    desc: string;
  };
  waMessages: {
    general: string;
    fleet: (name: string) => string;
    owner: string;
    photo: (title: string) => string;
  };
  preloaderLocation: string;
  preloaderTrust: string;
  preloaderWelcome: string;
  preloaderCity: string;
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
    viewStopsPhotos: 'Stops & Photos',
    placesCovered: 'Places Covered',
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
    heroDescBold: '12+1 Seater AC Force Tempo Travellers with TV',
    heroDescSuffix:
      ' and chauffeur-driven AC cars for Srisailam, Tirupati, Dwaraka Tirumala, Arunachalam, Kerala, Karnataka, airport transfers & weddings.',
    marqueeLabel: 'Signature Routes & Organised Journeys',
    marqueeHint: 'Hover to pause · Tap to explore',
    stats: [
      { value: '30+', label: 'Years Serving Ongole' },
      { value: '5.0 ★', label: 'Google Verified Rating' },
      { value: '12+1', label: 'Seater AC Tempo + Cars' },
      { value: '24 / 7', label: 'All-India & Airport Dispatch' },
    ],
    galleryEyebrow: 'Journeys & Services',
    galleryTitleStart: 'Organised Journeys We Are',
    galleryTitleAccent: 'Known For.',
    galleryDesc:
      'Every destination below reflects our real Andhra Pradesh, Telangana, Tamil Nadu, Karnataka, Kerala & All-India routes. Tap any journey to inspect highlights and inquire instantly.',
    showFewer: 'Show Fewer Journeys',
    viewMore: (count) => `View ${count} More ${count === 1 ? 'Journey' : 'Journeys'}`,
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
        route: 'Ongole → Srisailam · Mantralayam · Ahobilam',
        duration: '2 – 3 Days',
        vehicle: '12+1 Seater AC Tempo Traveller',
        caption:
          'Our most requested family pilgrimage (~20 trips/month to Srisailam), covering Jogulamba Shakti Peetham (Alampur), Mantralayam, Yaganti, Mahanandi, Ahobilam & Brahmamgari Matham.',
      },
      2: {
        title: 'Tirumala Tirupati',
        route: 'Ongole → Tiruchanur · Tirumala · Talakona',
        duration: '1 – 2 Days',
        vehicle: '12+1 Seater AC Tempo Traveller',
        caption:
          'Peaceful overnight departures from Ongole covering Padmavathi Ammavari Temple (Tiruchanur), Tirumala Temple & nearby shrines, and Talakona Forest & Waterfalls.',
      },
      3: {
        title: 'Vijayawada Kanaka Durga Temple',
        route: 'Ongole → Amaravathi · Vijayawada · Penuganchiprolu',
        duration: 'Same-Day Return',
        vehicle: '12+1 Seater AC Tempo & Cars',
        caption:
          'Direct morning-to-evening darshan from Ongole covering Amaravathi Amaralingeswara Temple, Kanaka Durga Temple (Vijayawada), and Penuganchiprolu Lakshmi Tirupathamma Temple.',
      },
      4: {
        title: 'Dwaraka Tirumala & Annavaram',
        route: 'Ongole → Dwaraka Tirumala · Draksharamam · Annavaram',
        duration: '2 – 3 Days',
        vehicle: '12+1 Seater AC Tempo Traveller',
        caption:
          'Sacred Godavari-region pilgrimage covering Dwaraka Tirumala, Vadapalli Venkateswara Swamy, Draksharamam Temple, Pithapuram Datta Peetham & Annavaram.',
      },
      5: {
        title: 'Arunachalam & Kanchipuram Yatra',
        route: 'Ongole → Kanchipuram · Arunachalam · Kanyakumari · Palani',
        duration: '3 – 6 Days',
        vehicle: '12+1 Seater AC Tempo Traveller',
        caption:
          'Complete Tamil Nadu temple yatras covering Kanchipuram, Sripuram Golden Temple (Vellore), Arunachalam, Chidambaram, Rameswaram, Kanyakumari, Madurai Meenakshi & Palani.',
      },
      6: {
        title: 'Kerala Backwaters & Munnar Hills',
        route: 'Ongole → Wayanad · Munnar · Alleppey · Trivandrum',
        duration: '5 – 8 Days',
        vehicle: '12+1 Seater AC Tempo Traveller',
        caption:
          'Custom Kerala family holidays covering Wayanad, Guruvayur (Thrissur), Munnar Hills, Thekkady, Alleppey Backwaters, Varkala & Anantha Padmanabhaswamy Temple (Thiruvananthapuram).',
      },
      7: {
        title: 'Hyderabad Heritage & Airport',
        route: 'Primary: 24/7 RGIA Airport Pickup/Drop',
        duration: 'On-Demand / 1 – 2 Days',
        vehicle: 'Innova Crysta · Ertiga · Etios · Tempo',
        caption:
          'Primarily dedicated to 24/7 Shamshabad (RGIA) Airport pickups & drops from Ongole. Heritage sightseeing trips in Hyderabad are arranged on special request.',
      },
      8: {
        title: 'Bengaluru Airport & Karnataka Heritage',
        route: 'Primary: 24/7 BLR Airport Pickup/Drop',
        duration: 'On-Demand / 3 – 7 Days',
        vehicle: 'AC Cars & 12+1 Seater Tempo',
        caption:
          'Primarily for 24/7 Kempegowda Airport (BLR) pickups & drops. Custom Karnataka tours (on request) cover Mysuru, Coorg, Kukke Subrahmanya, Dharmasthala, Mangaluru, Udupi, Murudeshwar, Gokarna, Dandeli & Sringeri Peetham.',
      },
      9: {
        title: 'Pondicherry, Nagore & Velankanni',
        route: 'Ongole → Puducherry · Nagore · Velankanni',
        duration: '2 – 4 Days',
        vehicle: '12+1 Seater AC Tempo Traveller',
        caption:
          'Scenic coastal pilgrimages and getaways covering Puducherry (Pondicherry) & nearby tourist places, Nagore Dargah, Nagapattinam & Velankanni Shrine.',
      },
      10: {
        title: 'Weddings & Grand Celebrations',
        route: 'Ongole · Outstation · All Locations',
        duration: 'Custom Event Fleet',
        vehicle: '12+1 Seater AC Tempo & AC Cars',
        caption:
          'Tempo Traveller and chauffeur-driven AC car services for marriages, receptions, guest transfers, and any grand celebration — locally or outstation.',
      },
    },
    highway: {
      eyebrow: 'Interactive Route Atlas',
      titleStart: 'From Ongole to',
      titleAccent: 'Every Corner of India.',
      approaching: 'Active Chapter',
      odometer: 'Route Distance',
      kmUnit: 'KM',
      stops: [
        'Ongole',
        'Srisailam',
        'Tirupati',
        'Vijayawada',
        'Annavaram',
        'Arunachalam',
        'Kerala',
        'Hyderabad',
        'Bengaluru',
        'Pondicherry',
      ],
      stopRegions: [
        'Home Hub · Andhra Pradesh',
        'Nallamala & Rayalaseema',
        'Seven Hills · Andhra Pradesh',
        'Coastal Andhra Pradesh',
        'Dwaraka Tirumala & Annavaram',
        'Tamil Nadu Temple Circuit',
        'Kerala & All-India Permits',
        'Telangana · 24/7 RGIA Airport',
        '24/7 BLR Airport & Karnataka',
        'Coromandel Coast · TN & PY',
      ],
      stopSubtitles: [
        'Pickup anywhere in Ongole with 12+1 Seater AC Force Tempo Travellers and chauffeur-driven AC cars.',
        '~20 trips/month: Srisailam, Jogulamba (Alampur), Mantralayam, Yaganti, Mahanandi, Ahobilam & Brahmamgari Matham.',
        'Overnight AC departures for Padmavathi Ammavari Temple (Tiruchanur), Tirumala Temple & nearby places, and Talakona Forest.',
        'Direct darshan from Ongole covering Amaravathi Amaralingeswara, Kanaka Durga Temple (Vijayawada) & Penuganchiprolu.',
        'Sacred Godavari pilgrimage covering Dwaraka Tirumala, Vadapalli, Draksharamam, Pithapuram Datta Peetham & Annavaram.',
        'Tamil Nadu yatras covering Kanchipuram, Sripuram (Vellore), Arunachalam, Chidambaram, Rameswaram, Kanyakumari, Madurai & Palani.',
        'Custom Kerala family holidays covering Wayanad, Guruvayur (Thrissur), Munnar Hills, Thekkady, Alleppey Backwaters, Varkala & Thiruvananthapuram.',
        'Primary focus: 24/7 Shamshabad (RGIA) Airport pickups & drops. Hyderabad sightseeing on special request.',
        'Primary: 24/7 BLR Airport pickup/drop. Karnataka tours on request: Mysuru, Coorg, Kukke, Dharmasthala, Mangaluru, Udupi, Murudeshwar, Gokarna, Dandeli & Sringeri.',
        'Scenic coastal getaways covering Puducherry (Pondicherry) & nearby places, Nagore Dargah, Nagapattinam & Velankanni Shrine.',
      ],
      stopDurations: [
        'Origin Hub',
        '2 – 3 Days',
        '1 – 2 Days',
        'Same-Day',
        '2 – 3 Days',
        '3 – 6 Days',
        '5 – 8 Days',
        '24/7 Airport',
        '24/7 / 3 – 7 Days',
        '2 – 4 Days',
      ],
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
          desc: 'Call or message on WhatsApp with your destination, travel dates, and guest count — from 1 to 12 travellers.',
        },
        {
          title: 'Spotless Vehicle Assigned Instantly',
          desc: 'Receive a clean, chilled AC Force Tempo Traveller or sedan/MPV with clear per-km pricing and zero surprise charges.',
        },
        {
          title: 'Punctual Pickup Across Ongole',
          desc: 'Our experienced, courteous chauffeur arrives on time anywhere in Ongole for smooth departures.',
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
      desc: 'Explore photos from our pilgrimage tours, family holidays, and flagship fleet — tap any photo to open the fullscreen viewer with swipe and keyboard controls.',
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
        'tempo-12': {
          label: '12+1 Seater Tempo',
          capacity: '12 Guests + Driver',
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
          idealFor: 'Srisailam · Tirupati · Arunachalam · Kerala · Karnataka · Weddings',
        },
        'tempo-interior': {
          label: 'Luxury Cabin',
          capacity: '12 Guests + Driver',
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
            'Private, punctual sedans and premium MPVs for executive business visits, Vijayawada, Hyderabad (RGIA), and Bengaluru (BLR) airport transfers, and small-family darshan trips.',
          specs: [
            'Innova Crysta · Ertiga · Etios',
            'Chilled Cabin AC',
            '24/7 Early-Morning Dispatch',
            'Airport Pickup & Drop Tracking',
            'Transparent Per-Km Billing',
            'Courteous Highway Drivers',
          ],
          idealFor: 'Airport Transfers · Business Trips · Family Darshan',
        },
      },
    },
    reviews: {
      eyebrow: 'Voices From The Road',
      titleStart: 'Trusted by Families',
      titleAccent: 'Across',
      titleEnd: 'Ongole.',
      verifiedGoogle: 'Rated on Google Maps',
      readReviews: 'Read Reviews',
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
    },
    cta: {
      badge: 'Open 24 Hours · Ongole to All-India',
      titleStart: 'Wherever Your Heart Travels,',
      titleAccent: 'We Take You There.',
      desc: 'Speak directly with our Ongole office for honest rates, instant Tempo Traveller & car availability, and custom All-India itineraries.',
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
    preloaderLocation: 'Ongole · Andhra Pradesh',
    preloaderTrust: '30+ Years Trusted',
    preloaderWelcome: 'Welcome to',
    preloaderCity: 'Ongole',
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
    viewStopsPhotos: 'స్థలాలు & ఫోటోలు',
    placesCovered: 'కవర్ చేసే ప్రదేశాలు',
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
    heroDescBold: '12+1-సీటర్ ఏసీ టెంపో ట్రావెలర్లు (టీవీతో)',
    heroDescSuffix:
      ' మరియు ఏసీ కార్లు. శ్రీశైలం, తిరుపతి, ద్వారకా తిరుమల, అరుణాచలం, కేరళ, కర్ణాటక, ఎయిర్‌పోర్ట్ ట్రాన్స్‌ఫర్లు & పెళ్లిళ్ల కోసం అందుబాటులో ఉన్నాయి.',
    marqueeLabel: 'ప్రసిద్ధ మార్గాలు & యాత్రలు',
    marqueeHint: 'ఆపడానికి ట్యాప్ చేయండి · వివరాలు చూడండి',
    stats: [
      { value: '30+', label: 'ఏళ్లుగా ఒంగోలులో సేవలు' },
      { value: '5.0 ★', label: 'గూగుల్ వెరిఫైడ్ రేటింగ్' },
      { value: '12+1', label: 'సీటర్ ఏసీ టెంపో + కార్లు' },
      { value: '24 / 7', label: 'ఆల్-ఇండియా & ఎయిర్‌పోర్ట్ సేవలు' },
    ],
    galleryEyebrow: 'యాత్రలు & సేవలు',
    galleryTitleStart: 'మేము నిర్వహించే ప్రసిద్ధ',
    galleryTitleAccent: 'యాత్రలు & టూర్లు.',
    galleryDesc:
      'ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు, కర్ణాటక, కేరళ మరియు ఆల్-ఇండియా రూట్లలో మా వాహనాలు నడుస్తున్నాయి. వివరాలు చూడటానికి ఏదైనా యాత్రపై క్లిక్ చేయండి.',
    showFewer: 'తక్కువ యాత్రలు చూపించు',
    viewMore: (count) => `మరో ${count} యాత్రలు చూడండి`,
    categories: {
      All: 'అన్నీ',
      Pilgrimage: 'పుణ్యక్షేత్రాలు',
      'All-India': 'ఆల్-ఇండియా',
      Events: 'పెళ్లిళ్లు & ఫంక్షన్లు',
      Transfers: 'ఎయిర్‌పోర్ట్ సేవలు',
      'Our Fleet': 'మా వాహనాలు',
      'Client Trips': 'కస్టమర్ ట్రిప్స్',
    },
    journeys: {
      1: {
        title: 'శ్రీశైలం, మహానంది & యాగంటి',
        route: 'ఒంగోలు → శ్రీశైలం · మంత్రాలయం · అహోబిలం',
        duration: '2 – 3 రోజులు',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'నెలకు సుమారు 20 శ్రీశైలం ట్రిప్‌లు — జోగులాంబ శక్తి పీఠం (అలంపూర్), మంత్రాలయం, యాగంటి, మహానంది, అహోబిలం & బ్రహ్మంగారి మఠం దర్శనం.',
        highlights: [
          '1. శ్రీశైలం (నెలకు ~20 ట్రిప్‌లు)',
          '2. జోగులాంబ శక్తి పీఠం & 3. మంత్రాలయం',
          '4. యాగంటి & 5. మహానంది',
          '6. అహోబిలం & 7. బ్రహ్మంగారి మఠం',
        ],
      },
      2: {
        title: 'తిరుమల తిరుపతి',
        route: 'ఒంగోలు → తిరుచానూరు · తిరుమల · తలకోన',
        duration: '1 – 2 రోజులు',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'పద్మావతి అమ్మవారి ఆలయం (తిరుచానూరు), తిరుమల ఆలయం & సమీప క్షేత్రాలు, తలకోన అడవి & జలపాతం దర్శనానికి సౌకర్యవంతమైన ఏసీ ప్రయాణం.',
        highlights: [
          '1. పద్మావతి అమ్మవారి ఆలయం (తిరుచానూరు)',
          '2. తిరుమల ఆలయం & సమీప ప్రదేశాలు',
          '3. తలకోన అడవి & జలపాతం',
          'సౌకర్యవంతమైన రాత్రి ఏసీ ప్రయాణం',
        ],
      },
      3: {
        title: 'విజయవాడ కనకదుర్గమ్మ ఆలయం',
        route: 'ఒంగోలు → అమరావతి · విజయవాడ · పెనుగంచిప్రోలు',
        duration: 'ఒకే రోజులో తిరిగి రాక',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో & కార్లు',
        caption:
          'అమరావతి అమరలింగేశ్వర ఆలయం, విజయవాడ కనకదుర్గమ్మ ఆలయం & పెనుగంచిప్రోలు లక్ష్మీ తిరుపతమ్మ ఆలయం ఒకే రోజు దర్శనం.',
        highlights: [
          '1. అమరావతి అమరలింగేశ్వర ఆలయం',
          '2. విజయవాడ కనకదుర్గమ్మ ఆలయం',
          '3. పెనుగంచిప్రోలు లక్ష్మీ తిరుపతమ్మ ఆలయం',
          'ఒకే రోజులో హాయిగా తిరిగి రాక',
        ],
      },
      4: {
        title: 'ద్వారకా తిరుమల & అన్నవరం',
        route: 'ఒంగోలు → ద్వారకా తిరుమల · ద్రాక్షారామం · అన్నవరం',
        duration: '2 – 3 రోజులు',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'ద్వారకా తిరుమల, వాడపల్లి వేంకటేశ్వర స్వామి, ద్రాక్షారామం ఆలయం, పిఠాపురం దత్త పీఠం & అన్నవరం ఆలయాల పవిత్ర యాత్ర.',
        highlights: [
          '1. ద్వారకా తిరుమల',
          '2. వాడపల్లి వేంకటేశ్వర స్వామి ఆలయం',
          '3. ద్రాక్షారామం & 4. పిఠాపురం దత్త పీఠం',
          '5. అన్నవరం సత్యనారాయణ స్వామి ఆలయం',
        ],
      },
      5: {
        title: 'అరుణాచలం & కాంచీపురం యాత్ర',
        route: 'ఒంగోలు → కాంచీపురం · అరుణాచలం · కన్యాకుమారి · పళని',
        duration: '3 – 6 రోజులు',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'కాంచీపురం, శ్రీపురం గోల్డెన్ టెంపుల్ (వెల్లూరు), అరుణాచలం, చిదంబరం, రామేశ్వరం, కన్యాకుమారి, మధురై మీనాక్షి & పళని ఆలయ యాత్ర.',
        highlights: [
          '1. కాంచీపురం → 2. శ్రీపురం (వెల్లూరు) → 3. అరుణాచలం',
          '4. చిదంబరం → 5. రామేశ్వరం',
          '6. కన్యాకుమారి (సూర్యోదయం & త్రివేణి సంగమం)',
          '7. మధురై మీనాక్షి → 8. పళని',
        ],
      },
      6: {
        title: 'కేరళ బ్యాక్‌వాటర్స్ & మున్నార్ హిల్స్',
        route: 'ఒంగోలు → వయనాడ్ · మున్నార్ · అలెప్పీ · తిరువనంతపురం',
        duration: '5 – 8 రోజులు',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'వయనాడ్, గురువాయూరు (త్రిశ్శూర్), మున్నార్ హిల్స్, తెక్కడి, అలెప్పీ బ్యాక్‌వాటర్స్, వర్కల & అనంత పద్మనాభస్వామి ఆలయం (తిరువనంతపురం) కుటుంబ యాత్ర.',
        highlights: [
          '1. వయనాడ్ → 2. గురువాయూరు (త్రిశ్శూర్)',
          '3. మున్నార్ హిల్స్ → 4. తెక్కడి',
          '5. అలెప్పీ బ్యాక్‌వాటర్స్ → 6. వర్కల',
          '7. అనంత పద్మనాభస్వామి (తిరువనంతపురం)',
        ],
      },
      7: {
        title: 'హైదరాబాద్ హెరిటేజ్ & ఎయిర్‌పోర్ట్',
        route: 'ప్రధానం: 24/7 శంషాబాద్ ఎయిర్‌పోర్ట్ పికప్/డ్రాప్',
        duration: 'ఎప్పుడైనా / 1 – 2 రోజులు',
        vehicle: 'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్ · టెంపో',
        caption:
          'ప్రధానంగా 24/7 శంషాబాద్ (RGIA) ఎయిర్‌పోర్ట్ పికప్ & డ్రాప్ కోసం. ప్రత్యేక విజ్ఞప్తిపై హైదరాబాద్ సిటీ టూర్ కూడా ఏర్పాటు చేస్తాము.',
        highlights: [
          'ప్రధానం: 24/7 RGIA ఎయిర్‌పోర్ట్ పికప్/డ్రాప్',
          'ఫ్లైట్ ఆలస్యమైనా వెయిటింగ్ సదుపాయం',
          'ఏసీ కార్లు & 12+1 సీటర్ టెంపో',
          'విజ్ఞప్తిపై హైదరాబాద్ దర్శనం',
        ],
      },
      8: {
        title: 'బెంగళూరు ఎయిర్‌పోర్ట్ & కర్ణాటక టూర్',
        route: 'ప్రధానం: 24/7 కెంపేగౌడ (BLR) ఎయిర్‌పోర్ట్ సేవలు',
        duration: 'ఎప్పుడైనా / 3 – 7 రోజులు',
        vehicle: 'ఏసీ కార్లు & 12+1 సీటర్ టెంపో',
        caption:
          'ప్రధానంగా 24/7 BLR ఎయిర్‌పోర్ట్ పికప్/డ్రాప్. విజ్ఞప్తిపై మైసూరు, కూర్గ్, కుక్కే సుబ్రహ్మణ్యం, ధర్మస్థల, మంగళూరు, ఉడుపి, మురుడేశ్వర్, గోకర్ణ, దండేలి & శృంగేరి పీఠం టూర్.',
        highlights: [
          'ప్రధానం: 24/7 BLR ఎయిర్‌పోర్ట్ పికప్/డ్రాప్',
          '1. మైసూరు → 2. కూర్గ్ → 3. కుక్కే → 4. ధర్మస్థల',
          '5. మంగళూరు → 6. ఉడుపి → 7. మురుడేశ్వర్',
          '8. గోకర్ణ → 9. దండేలి → 10. శృంగేరి పీఠం',
        ],
      },
      9: {
        title: 'పాండిచ్చేరి, నాగూర్ & వేలాంకణ్ణి',
        route: 'ఒంగోలు → పుదుచ్చేరి · నాగూర్ · వేలాంకణ్ణి',
        duration: '2 – 4 రోజులు',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
        caption:
          'పుదుచ్చేరి (పాండిచ్చేరి) పర్యాటక ప్రదేశాలు, నాగూర్ దర్గా, నాగపట్నం & వేలాంకణ్ణి మాత ఆలయ తీర్థయాత్ర.',
        highlights: [
          '1. పుదుచ్చేరి (పాండిచ్చేరి) & సమీప ప్రాంతాలు',
          '2. నాగూర్ దర్గా',
          '3. నాగపట్నం తీర ప్రాంతం',
          '4. వేలాంకణ్ణి మాత ఆలయం',
        ],
      },
      10: {
        title: 'పెళ్లిళ్లు & శుభకార్యాలు',
        route: 'ఒంగోలు · ఔట్‌స్టేషన్ · అన్ని ప్రాంతాలకు',
        duration: 'మీ అవసరానికి అనుగుణంగా',
        vehicle: '12+1 సీటర్ ఏసీ టెంపో & ఏసీ కార్లు',
        caption:
          'పెళ్లిళ్లు, రిసెప్షన్లు, అతిథుల రాకపోకలు మరియు ఏ శుభకార్యానికైనా స్థానికంగా లేదా ఇతర ప్రాంతాలకు టెంపో & ఏసీ కారు సేవలు.',
        highlights: [
          '12+1 సీటర్ ఏసీ టెంపో & ఏసీ కార్లు',
          'పెళ్లిళ్లు, రిసెప్షన్లు & శుభకార్యాలు',
          'స్థానిక & ఔట్‌స్టేషన్ వేడుకలకు సేవ',
          'మర్యాదగల డ్రైవర్లు & సమన్వయ సేవ',
        ],
      },
    },
    highway: {
      eyebrow: 'రూట్ అట్లాస్',
      titleStart: 'ఒంగోలు నుండి',
      titleAccent: 'భారతదేశం నలుమూలలకు.',
      approaching: 'ప్రస్తుత గమ్యం',
      odometer: 'ప్రయాణ దూరం',
      kmUnit: 'కి.మీ',
      stops: [
        'ఒంగోలు',
        'శ్రీశైలం',
        'తిరుపతి',
        'విజయవాడ',
        'అన్నవరం',
        'అరుణాచలం',
        'కేరళ',
        'హైదరాబాద్',
        'బెంగళూరు',
        'పాండిచ్చేరి',
      ],
      stopRegions: [
        'ప్రారంభ కేంద్రం · ఆంధ్రప్రదేశ్',
        'నల్లమల & రాయలసీమ',
        'ఏడు కొండలు · ఆంధ్రప్రదేశ్',
        'కోస్తా ఆంధ్రప్రదేశ్',
        'ద్వారకా తిరుమల & అన్నవరం',
        'తమిళనాడు ఆలయ యాత్ర',
        'కేరళ & ఆల్-ఇండియా పర్మిట్లు',
        'తెలంగాణ · 24/7 RGIA ఎయిర్‌పోర్ట్',
        '24/7 BLR ఎయిర్‌పోర్ట్ & కర్ణాటక',
        'పుదుచ్చేరి & తమిళనాడు తీరం',
      ],
      stopSubtitles: [
        '12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు మరియు ఏసీ కార్లతో ఒంగోలులో ఎక్కడి నుండైనా తక్షణ సేవ.',
        'నెలకు ~20 ట్రిప్‌లు: శ్రీశైలం, జోగులాంబ, మంత్రాలయం, యాగంటి, మహానంది, అహోబిలం & బ్రహ్మంగారి మఠం.',
        'పద్మావతి అమ్మవారి ఆలయం (తిరుచానూరు), తిరుమల ఆలయం & తలకోన అడవి దర్శనానికి ఏసీ టెంపో సేవ.',
        'అమరావతి అమరలింగేశ్వర, విజయవాడ కనకదుర్గమ్మ & పెనుగంచిప్రోలు లక్ష్మీ తిరుపతమ్మ ఒకే రోజు దర్శనం.',
        'ద్వారకా తిరుమల, వాడపల్లి, ద్రాక్షారామం, పిఠాపురం దత్త పీఠం & అన్నవరం ఆలయాల యాత్ర.',
        'కాంచీపురం, శ్రీపురం, అరుణాచలం, చిదంబరం, రామేశ్వరం, కన్యాకుమారి, మధురై & పళని ఆలయ యాత్ర.',
        'వయనాడ్, గురువాయూరు, మున్నార్, తెక్కడి, అలెప్పీ, వర్కల & తిరువనంతపురం కుటుంబ యాత్ర.',
        'ప్రధానం: 24/7 శంషాబాద్ (RGIA) ఎయిర్‌పోర్ట్ పికప్/డ్రాప్. విజ్ఞప్తిపై హైదరాబాద్ దర్శనం.',
        'ప్రధానం: 24/7 BLR ఎయిర్‌పోర్ట్. కర్ణాటక టూర్: మైసూరు, కూర్గ్, కుక్కే, ధర్మస్థల, మంగళూరు, ఉడుపి, మురుడేశ్వర్, గోకర్ణ, దండేలి & శృంగేరి.',
        'పుదుచ్చేరి (పాండిచ్చేరి), నాగూర్ దర్గా, నాగపట్నం & వేలాంకణ్ణి మాత ఆలయ తీర్థయాత్ర.',
      ],
      stopDurations: [
        'ప్రారంభ కేంద్రం',
        '2 – 3 రోజులు',
        '1 – 2 రోజులు',
        'ఒకే రోజు',
        '2 – 3 రోజులు',
        '3 – 6 రోజులు',
        '5 – 8 రోజులు',
        '24/7 ఎయిర్‌పోర్ట్',
        '24/7 / 3 – 7 రోజులు',
        '2 – 4 రోజులు',
      ],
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
          desc: '1 నుండి 12 మంది వరకు ఎక్కడికి, ఏ తేదీల్లో వెళ్లాలనుకుంటున్నారో కాల్ లేదా వాట్సాప్‌లో తెలియజేయండి.',
        },
        {
          title: 'శుభ్రమైన వాహనం & స్పష్టమైన ధర',
          desc: 'ఎటువంటి దాచిన ఛార్జీలు లేకుండా ఏసీ టెంపో లేదా కారుకు స్పష్టమైన రేటు వెంటనే చెబుతాము.',
        },
        {
          title: 'ఒంగోలులో సమయానికి పికప్',
          desc: 'అనుభవజ్ఞులైన డ్రైవర్ సమయానికి ఒంగోలులో ఎక్కడి నుండైనా పికప్ చేస్తారు.',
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
      desc: 'మా తీర్థయాత్రలు, కుటుంబ విహారయాత్రలు మరియు వాహనాల ఫోటోలను చూడండి — పెద్దగా చూడటానికి ఏదైనా ఫోటోపై ట్యాప్ చేయండి.',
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
        'tempo-12': {
          label: '12+1 సీటర్ టెంపో',
          capacity: '12 మంది + డ్రైవర్',
          tagline: 'ఫోర్స్ ట్రావెలర్ · ఏసీ + ఎల్‌ఈడీ టీవీ',
          description:
            'పుణ్యక్షేత్ర యాత్రలు, పెద్ద కుటుంబాలు మరియు ఆల్-ఇండియా టూర్ల కోసం విశాలమైన ఏసీ టెంపో ట్రావెలర్.',
          specs: [
            'డ్యూయల్-జోన్ రూఫ్ ఏసీ',
            'ఎల్‌ఈడీ టీవీ & మ్యూజిక్ సిస్టమ్',
            'పుష్-బ్యాక్ సీట్లు',
            'లగేజ్ క్యారియర్',
            'కిటికీలకు కర్టన్లు',
            'ఆల్-ఇండియా టూరిస్ట్ పర్మిట్',
          ],
          idealFor: 'శ్రీశైలం · తిరుపతి · అరుణాచలం · కేరళ · కర్ణాటక · పెళ్లిళ్లు',
        },
        'tempo-interior': {
          label: 'లగ్జరీ క్యాబిన్',
          capacity: '12 మంది + డ్రైవర్',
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
            'విజయవాడ, హైదరాబాద్ (RGIA) మరియు బెంగళూరు (BLR) ఎయిర్‌పోర్ట్ డ్రాప్/పికప్ మరియు బిజినెస్ ట్రిప్స్ కోసం 24 గంటలూ అందుబాటులో ఉండే కార్లు.',
          specs: [
            'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్',
            'చల్లని ఏసీ క్యాబిన్',
            '24/7 తెల్లవారుజామున పికప్',
            'ఎయిర్‌పోర్ట్ ట్రాకింగ్',
            'స్పష్టమైన కిలోమీటర్ రేటు',
            'మర్యాదగల డ్రైవర్లు',
          ],
          idealFor: 'ఎయిర్‌పోర్ట్ ట్రాన్స్‌ఫర్లు · బిజినెస్ ట్రిప్స్ · దర్శనం',
        },
      },
    },
    reviews: {
      eyebrow: 'కస్టమర్ల నమ్మకం',
      titleStart: 'ఒంగోలు కుటుంబాల',
      titleAccent: 'నమ్మకమైన',
      titleEnd: 'ప్రయాణ సేవ.',
      verifiedGoogle: 'గూగుల్ మ్యాప్స్ రేటింగ్',
      readReviews: 'రివ్యూలు చదవండి',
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
    },
    cta: {
      badge: '24 గంటలూ అందుబాటులో · ఒంగోలు నుండి ఆల్-ఇండియా',
      titleStart: 'మీరు ఎక్కడికి వెళ్లాలనుకున్నా,',
      titleAccent: 'మేము సురక్షితంగా చేరుస్తాము.',
      desc: 'తక్కువ ధర, తక్షణ టెంపో & కారు లభ్యత కోసం మా ఒంగోలు ఆఫీసుతో నేరుగా మాట్లాడండి.',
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
    preloaderLocation: 'ఒంగోలు · ఆంధ్రప్రదేశ్',
    preloaderTrust: '30+ ఏళ్ల నమ్మకం',
    preloaderWelcome: 'స్వాగతం',
    preloaderCity: 'ఒంగోలు',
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
    viewStopsPhotos: 'स्थान व फ़ोटो',
    placesCovered: 'कवर किए जाने वाले स्थान',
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
    heroDescPrefix: 'ओंगोल से 30+ वर्षों की सुरक्षित सेवा — ',
    heroDescBold: '12+1 सीटर एसी टेम्पो ट्रैवलर (टीवी के साथ)',
    heroDescSuffix:
      ' और एसी कारें। श्रीशैलम, तिरुपति, द्वारका तिरुमला, अरुणाचलम, केरल, कर्नाटक, एयरपोर्ट पिकअप व शादी के लिए उपलब्ध।',
    marqueeLabel: 'प्रमुख रूट्स और यात्राएँ',
    marqueeHint: 'रोकने के लिए होवर करें · विवरण देखें',
    stats: [
      { value: '30+', label: 'वर्षों से ओंगोल में सेवा' },
      { value: '5.0 ★', label: 'गूगल वेरिफाइड रेटिंग' },
      { value: '12+1', label: 'सीटर एसी टेम्पो + कारें' },
      { value: '24 / 7', label: 'ऑल-इंडिया व एयरपोर्ट सेवा' },
    ],
    galleryEyebrow: 'यात्राएँ व सेवाएँ',
    galleryTitleStart: 'हमारे प्रमुख और पसंदीदा',
    galleryTitleAccent: 'तीर्थ व टूर।',
    galleryDesc:
      'आंध्र प्रदेश, तेलंगाना, तमिलनाडु, कर्नाटक, केरल और ऑल-इंडिया रूट्स की वास्तविक यात्राएँ। विवरण देखने के लिए किसी भी यात्रा पर टैप करें।',
    showFewer: 'कम यात्राएँ दिखाएँ',
    viewMore: (count) => `${count} और यात्राएँ देखें`,
    categories: {
      All: 'सभी',
      Pilgrimage: 'तीर्थयात्रा',
      'All-India': 'ऑल-इंडिया',
      Events: 'शादी / फंक्शन',
      Transfers: 'एयरपोर्ट सेवा',
      'Our Fleet': 'हमारी गाड़ियाँ',
      'Client Trips': 'कस्टमर ट्रिप्स',
    },
    journeys: {
      1: {
        title: 'श्रीशैलम, महानंदी और यागंती',
        route: 'ओंगोल → श्रीशैलम · मंत्रालयम · अहोबिलम',
        duration: '2 – 3 दिन',
        vehicle: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'हर महीने लगभग 20 श्रीशैलम यात्राएँ — जोगुलम्बा शक्ति पीठ (आलमपुर), मंत्रालयम, यागंती, महानंदी, अहोबिलम और ब्रह्ममगारी मठ दर्शन।',
        highlights: [
          '1. श्रीशैलम (~20 यात्राएँ/माह)',
          '2. जोगुलम्बा शक्ति पीठ व 3. मंत्रालयम',
          '4. यागंती व 5. महानंदी',
          '6. अहोबिलम व 7. ब्रह्ममगारी मठ',
        ],
      },
      2: {
        title: 'तिरुमला तिरुपति',
        route: 'ओंगोल → तिरुचनूर · तिरुमला · तलकोना',
        duration: '1 – 2 दिन',
        vehicle: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'पद्मावती अम्मावारी मंदिर (तिरुचनूर), तिरुमला मंदिर व आसपास के स्थल, और तलकोना जंगल व झरना की आरामदायक रात्रि एसी यात्रा।',
        highlights: [
          '1. पद्मावती अम्मावारी मंदिर (तिरुचनूर)',
          '2. तिरुमला मंदिर व नजदीकी स्थल',
          '3. तलकोना जंगल व झरना',
          'आरामदायक रात्रि एसी यात्रा',
        ],
      },
      3: {
        title: 'विजयवाड़ा कनकदुर्गा मंदिर',
        route: 'ओंगोल → अमरावती · विजयवाड़ा · पेनुगंचिप्रोलु',
        duration: 'उसी दिन वापसी',
        vehicle: '12+1 सीटर एसी टेम्पो व कारें',
        caption:
          'अमरावती अमरलिंगेश्वर मंदिर, कनकदुर्गा मंदिर (विजयवाड़ा) और पेनुगंचिप्रोलु लक्ष्मी तिरुपतम्मा मंदिर के लिए एक-दिवसीय दर्शन।',
        highlights: [
          '1. अमरावती अमरलिंगेश्वर मंदिर',
          '2. विजयवाड़ा कनकदुर्गा मंदिर',
          '3. पेनुगंचिप्रोलु लक्ष्मी तिरुपतम्मा मंदिर',
          'उसी दिन आरामदायक वापसी',
        ],
      },
      4: {
        title: 'द्वारका तिरुमला और अन्नवरम',
        route: 'ओंगोल → द्वारका तिरुमला · द्राक्षारामम · अन्नवरम',
        duration: '2 – 3 दिन',
        vehicle: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'द्वारका तिरुमला, वाडपल्ली वेंकटेश्वर स्वामी, द्राक्षारामम मंदिर, पीठापुरम दत्त पीठम और अन्नवरम की पवित्र तीर्थयात्रा।',
        highlights: [
          '1. द्वारका तिरुमला',
          '2. वाडपल्ली वेंकटेश्वर स्वामी मंदिर',
          '3. द्राक्षारामम व 4. पीठापुरम दत्त पीठम',
          '5. अन्नवरम सत्यनारायण स्वामी मंदिर',
        ],
      },
      5: {
        title: 'अरुणाचलम और कांचीपुरम यात्रा',
        route: 'ओंगोल → कांचीपुरम · अरुणाचलम · कन्याकुमारी · पलानी',
        duration: '3 – 6 दिन',
        vehicle: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'कांचीपुरम, श्रीपुरम गोल्डन टेम्पल (वेल्लोर), अरुणाचलम, चिदंबरम, रामेश्वरम, कन्याकुमारी, मदुरै मीनाक्षी और पलानी मंदिर यात्रा।',
        highlights: [
          '1. कांचीपुरम → 2. श्रीपुरम (वेल्लोर) → 3. अरुणाचलम',
          '4. चिदंबरम → 5. रामेश्वरम',
          '6. कन्याकुमारी (सूर्योदय व त्रिवेणी संगम)',
          '7. मदुरै मीनाक्षी → 8. पलानी',
        ],
      },
      6: {
        title: 'केरल बैकवाटर्स और मुन्नार हिल्स',
        route: 'ओंगोल → वायनाड · मुन्नार · अल्लेप्पी · तिरुवनंतपुरम',
        duration: '5 – 8 दिन',
        vehicle: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'वायनाड, गुरुवायूर (त्रिशूर), मुन्नार हिल्स, थेक्कडी, अल्लेप्पी बैकवाटर्स, वर्कला और अनंत पद्मनाभस्वामी मंदिर (तिरुवनंतपुरम) की फैमिली ट्रिप।',
        highlights: [
          '1. वायनाड → 2. गुरुवायूर (त्रिशूर)',
          '3. मुन्नार हिल्स → 4. थेक्कडी',
          '5. अल्लेप्पी बैकवाटर्स → 6. वर्कला',
          '7. अनंत पद्मनाभस्वामी (तिरुवनंतपुरम)',
        ],
      },
      7: {
        title: 'हैदराबाद हेरिटेज और एयरपोर्ट',
        route: 'मुख्य: 24/7 RGIA एयरपोर्ट पिकअप/ड्रॉप',
        duration: 'तुरंत / 1 – 2 दिन',
        vehicle: 'इनोवा क्रिस्टा · अर्टिगा · इटियोस · टेम्पो',
        caption:
          'मुख्य रूप से 24/7 शमशाबाद (RGIA) एयरपोर्ट पिकअप व ड्रॉप सेवा। अनुरोध पर हैदराबाद शहर दर्शन भी उपलब्ध।',
        highlights: [
          'मुख्य सेवा: 24/7 RGIA एयरपोर्ट पिकअप/ड्रॉप',
          'फ्लाइट देरी पर प्रतीक्षा सुविधा',
          'एसी कारें व 12+1 सीटर टेम्पो',
          'अनुरोध पर हैदराबाद दर्शनीय स्थल',
        ],
      },
      8: {
        title: 'बेंगलुरु एयरपोर्ट और कर्नाटक हेरिटेज',
        route: 'मुख्य: 24/7 BLR एयरपोर्ट पिकअप/ड्रॉप',
        duration: 'तुरंत / 3 – 7 दिन',
        vehicle: 'एसी कारें व 12+1 सीटर टेम्पो',
        caption:
          'मुख्य रूप से 24/7 BLR एयरपोर्ट पिकअप/ड्रॉप। अनुरोध पर मैसूर, कूर्ग, कुक्के सुब्रमण्य, धर्मस्थल, मंगलुरु, उडुपी, मुरुदेश्वर, गोकर्ण, डांडेली और श्रृंगेरी पीठ टूर।',
        highlights: [
          'मुख्य सेवा: 24/7 BLR एयरपोर्ट पिकअप/ड्रॉप',
          '1. मैसूर → 2. कूर्ग → 3. कुक्के → 4. धर्मस्थल',
          '5. मंगलुरु → 6. उडुपी → 7. मुरुदेश्वर',
          '8. गोकर्ण → 9. डांडेली → 10. श्रृंगेरी पीठ',
        ],
      },
      9: {
        title: 'पुडुचेरी, नागोर और वेलंकन्नी',
        route: 'ओंगोल → पुडुचेरी · नागोर · वेलंकन्नी',
        duration: '2 – 4 दिन',
        vehicle: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        caption:
          'पुडुचेरी (पांडिचेरी) के पर्यटन स्थल, नागोर दरगाह, नागपट्टिनम और वेलंकन्नी तीर्थस्थल की तटीय यात्रा।',
        highlights: [
          '1. पुडुचेरी (पांडिचेरी) व आसपास के स्थल',
          '2. नागोर दरगाह',
          '3. नागपट्टिनम तटीय क्षेत्र',
          '4. वेलंकन्नी माता तीर्थस्थल',
        ],
      },
      10: {
        title: 'शादी व भव्य समारोह',
        route: 'ओंगोल · आउटस्टेशन · सभी स्थानों के लिए',
        duration: 'जरूरत अनुसार बुकिंग',
        vehicle: '12+1 सीटर एसी टेम्पो व एसी कारें',
        caption:
          'शादी, रिसेप्शन, मेहमानों के आने-जाने और किसी भी बड़े समारोह के लिए स्थानीय या आउटस्टेशन टेम्पो व एसी कार सेवाएँ।',
        highlights: [
          '12+1 सीटर एसी टेम्पो व एसी कारें',
          'शादी, रिसेप्शन व सभी समारोह',
          'स्थानीय व आउटस्टेशन कार्यक्रमों के लिए',
          'विनम्र ड्राइवर व इवेंट कोऑर्डिनेशन',
        ],
      },
    },
    highway: {
      eyebrow: 'रूट एटलस',
      titleStart: 'ओंगोल से',
      titleAccent: 'पूरे भारत के हर कोने तक।',
      approaching: 'सक्रिय पड़ाव',
      odometer: 'यात्रा दूरी',
      kmUnit: 'किमी',
      stops: [
        'ओंगोल',
        'श्रीशैलम',
        'तिरुपति',
        'विजयवाड़ा',
        'अन्नवरम',
        'अरुणाचलम',
        'केरल',
        'हैदराबाद',
        'बेंगलुरु',
        'पुडुचेरी',
      ],
      stopRegions: [
        'प्रस्थान केंद्र · आंध्र प्रदेश',
        'नल्लमला व रायलसीमा',
        'सात पहाड़ियाँ · आंध्र प्रदेश',
        'तटीय आंध्र प्रदेश',
        'द्वारका तिरुमला व अन्नवरम',
        'तमिलनाडु मंदिर सर्किट',
        'केरल व ऑल-इंडिया परमिट',
        'तेलंगाना · 24/7 RGIA एयरपोर्ट',
        '24/7 BLR एयरपोर्ट व कर्नाटक',
        'पुडुचेरी व तमिलनाडु तट',
      ],
      stopSubtitles: [
        '12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर व एसी कारों के साथ ओंगोल में कहीं से भी तुरंत पिकअप।',
        '~20 यात्राएँ/माह: श्रीशैलम, जोगुलम्बा, मंत्रालयम, यागंती, महानंदी, अहोबिलम और ब्रह्ममगारी मठ।',
        'पद्मावती अम्मावारी (तिरुचनूर), तिरुमला मंदिर और तलकोना जंगल दर्शन के लिए एसी टेम्पो यात्रा।',
        'अमरावती अमरलिंगेश्वर, विजयवाड़ा कनकदुर्गा मंदिर और पेनुगंचिप्रोलु के लिए सीधी सेवा।',
        'द्वारका तिरुमला, वाडपल्ली, द्राक्षारामम, पीठापुरम दत्त पीठम और अन्नवरम की तीर्थयात्रा।',
        'कांचीपुरम, श्रीपुरम, अरुणाचलम, चिदंबरम, रामेश्वरम, कन्याकुमारी, मदुरै व पलानी मंदिर यात्रा।',
        'वायनाड, गुरुवायूर, मुन्नार, थेक्कडी, अल्लेप्पी, वर्कला और तिरुवनंतपुरम की पारिवारिक यात्रा।',
        'मुख्य: 24/7 शमशाबाद (RGIA) एयरपोर्ट पिकअप/ड्रॉप। अनुरोध पर हैदराबाद दर्शन।',
        'मुख्य: 24/7 BLR एयरपोर्ट। कर्नाटक टूर: मैसूर, कूर्ग, कुक्के, धर्मस्थल, मंगलुरु, उडुपी, मुरुदेश्वर, गोकर्ण, डांडेली व श्रृंगेरी।',
        'पुडुचेरी (पांडिचेरी), नागोर दरगाह, नागपट्टिनम और वेलंकन्नी तीर्थस्थल की तटीय यात्रा।',
      ],
      stopDurations: [
        'प्रस्थान केंद्र',
        '2 – 3 दिन',
        '1 – 2 दिन',
        'उसी दिन',
        '2 – 3 दिन',
        '3 – 6 दिन',
        '5 – 8 दिन',
        '24/7 एयरपोर्ट',
        '24/7 / 3 – 7 दिन',
        '2 – 4 दिन',
      ],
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
          desc: '1 से 12 यात्रियों के लिए कहाँ और किस तारीख को जाना है, कॉल या व्हाट्सएप पर बताएँ।',
        },
        {
          title: 'साफ गाड़ी और स्पष्ट किराया',
          desc: 'बिना किसी छिपे चार्ज के एसी टेम्पो या कार का बिल्कुल सही प्रति-किमी रेट पाएँ।',
        },
        {
          title: 'ओंगोल में समय पर पिकअप',
          desc: 'अनुभवी और विनम्र ड्राइवर समय पर ओंगोल में कहीं से भी पिकअप करते हैं।',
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
      desc: 'हमारी तीर्थयात्राओं, पारिवारिक टूर और गाड़ियों की तस्वीरें देखें — बड़ा देखने के लिए किसी भी फोटो पर टैप करें।',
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
        'tempo-12': {
          label: '12+1 सीटर टेम्पो',
          capacity: '12 यात्री + ड्राइवर',
          tagline: 'फोर्स ट्रैवलर · एसी + एलईडी टीवी',
          description:
            'तीर्थयात्रा, बड़े परिवार और ऑल-इंडिया टूर के लिए हमारी सबसे लोकप्रिय एसी टेम्पो ट्रैवलर।',
          specs: [
            'डुअल-ज़ोन रूफ एसी',
            'एलईडी टीवी व म्यूजिक सिस्टम',
            'पुश-बैक लेदर सीटें',
            'मजबूत लगेज कैरियर',
            'पर्दे व रीडिंग लाइट्स',
            'ऑल-इंडिया टूरिस्ट परमिट',
          ],
          idealFor: 'श्रीशैलम · तिरुपति · अरुणाचलम · केरल · कर्नाटक · शादी',
        },
        'tempo-interior': {
          label: 'लक्ज़री केबिन',
          capacity: '12 यात्री + ड्राइवर',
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
            'विजयवाड़ा, हैदराबाद (RGIA) और बेंगलुरु (BLR) एयरपोर्ट ड्रॉप/पिकअप व बिजनेस ट्रिप्स के लिए 24 घंटे उपलब्ध निजी कारें।',
          specs: [
            'इनोवा क्रिस्टा · अर्टिगा · इटियोस',
            'बढ़िया केबिन एसी',
            '24/7 सुबह जल्दी पिकअप',
            'एयरपोर्ट ट्रैकिंग',
            'सही व स्पष्ट बिलिंग',
            'विनम्र हाईवे ड्राइवर',
          ],
          idealFor: 'एयरपोर्ट ट्रांसफर · बिजनेस ट्रिप · दर्शन',
        },
      },
    },
    reviews: {
      eyebrow: 'ग्राहकों का विश्वास',
      titleStart: 'ओंगोल के परिवारों की',
      titleAccent: 'भरोसेमंद',
      titleEnd: 'यात्रा सेवा।',
      verifiedGoogle: 'गूगल मैप्स रेटिंग',
      readReviews: 'रिव्यू पढ़ें',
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
    },
    cta: {
      badge: '24 घंटे उपलब्ध · ओंगोल से ऑल-इंडिया',
      titleStart: 'आप जहाँ भी जाना चाहें,',
      titleAccent: 'हम आपको सुरक्षित पहुँचाएँगे।',
      desc: 'सही किराया, तुरंत टेम्पो और कार उपलब्धता के लिए सीधे हमारे ओंगोल ऑफिस से बात करें।',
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
    preloaderLocation: 'ओंगोल · आंध्र प्रदेश',
    preloaderTrust: '30+ वर्षों का विश्वास',
    preloaderWelcome: 'स्वागत है',
    preloaderCity: 'ओंगोल',
    preloaderSub: 'पूरे भारत में एसी टेम्पो और कार सेवाएँ',
    preloaderSkip: 'स्किप करने के लिए कहीं भी टैप करें',
  },

  ta: {
    brandName: 'ஸ்ரீ சாய் டிராவல்ஸ்',
    brandSub: 'ஓங்கோல் · 30+ ஆண்டுகள் அனுபவம்',
    brandSubShort: 'ஓங்கோல் · 30+ ஆண்டுகள்',
    callNow: 'அழைக்கவும்',
    whatsapp: 'வாட்ஸ்அப்',
    whatsappQuote: 'வாட்ஸ்அப்பில் விலை கேட்க',
    viewTrips: 'பயணங்களைப் பார்க்க',
    explore: 'பார்க்க',
    viewStopsPhotos: 'இடங்கள் & படங்கள்',
    placesCovered: 'கவர் செய்யப்படும் இடங்கள்',
    nav: {
      journeys: 'பயணங்கள்',
      fleet: 'வாகனங்கள்',
      album: 'புகைப்பட ஆல்பம்',
      howItWorks: 'முன்பதிவு முறை',
      reviews: 'மதிப்புரைகள்',
    },
    mobileBadge: '5.0 கூகுள் மதிப்பீடு',
    heroEyebrow: 'ஓங்கோல் · ஆந்திர பிரதேசம் · ஆல்-இந்தியா பர்மிட்',
    heroTitleStart: 'இந்தியா முழுவதும் உங்கள் நம்பகமான',
    heroTitleAccent: 'டெம்போ & கார்',
    heroTitleEnd: 'பயணத் துணை.',
    heroDescPrefix: 'ஓங்கோலில் இருந்து 30+ ஆண்டுகள் நம்பகமான பயணம் — ',
    heroDescBold: '12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர் (டிவியுடன்)',
    heroDescSuffix:
      ' மற்றும் ஏசி கார்கள். ஸ்ரீசைலம், திருப்பதி, அருணாசலம், புதுச்சேரி, நாகூர்–வேளாங்கண்ணி, கேரளா, கர்நாடகா, விமான நிலைய பிக்கப் & திருமணங்களுக்கு கிடைக்கும்.',
    marqueeLabel: 'முக்கிய வழிகள் & பயணங்கள்',
    marqueeHint: 'நிறுத்த தொட்டுப் பார்க்கவும்',
    stats: [
      { value: '30+', label: 'ஆண்டுகள் ஓங்கோல் சேவை' },
      { value: '5.0 ★', label: 'கூகுள் மதிப்பீடு' },
      { value: '12+1', label: 'சீட்டர் ஏசி டெம்போ + கார்கள்' },
      { value: '24 / 7', label: 'ஆல்-இந்தியா & விமான நிலைய சேவை' },
    ],
    galleryEyebrow: 'பயணங்கள் & சேவைகள்',
    galleryTitleStart: 'நாங்கள் நடத்தும் முக்கிய',
    galleryTitleAccent: 'யாத்திரை & சுற்றுலாக்கள்.',
    galleryDesc:
      'ஆந்திரா, தெலங்கானா, தமிழ்நாடு, கர்நாடகா, கேரளா & ஆல்-இந்தியா வழிகளின் விவரங்களை அறிய எந்தப் பயணத்தையும் தட்டவும்.',
    showFewer: 'குறைவாகக் காட்டு',
    viewMore: (count) => `மேலும் ${count} பயணங்களைக் காட்டு`,
    categories: {
      All: 'அனைத்தும்',
      Pilgrimage: 'புனித யாத்திரை',
      'All-India': 'ஆல்-இந்தியா',
      Events: 'திருமணங்கள் & விழாக்கள்',
      Transfers: 'விமான நிலைய சேவை',
      'Our Fleet': 'எங்கள் வாகனங்கள்',
      'Client Trips': 'வாடிக்கையாளர் பயணங்கள்',
    },
    journeys: {
      1: {
        title: 'ஸ்ரீசைலம், மகாநந்தி & யாகந்தி',
        route: 'ஓங்கோல் → ஸ்ரீசைலம் · மந்திராலயம் · அஹோபிலம்',
        duration: '2 – 3 நாட்கள்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
        caption:
          'மாதம் ~20 ஸ்ரீசைலம் பயணங்கள் — ஜோகுலாம்பா சக்தி பீடம் (ஆலம்பூர்), மந்திராலயம், யாகந்தி, மகாநந்தி, அஹோபிலம் & பிரம்மம்காரி மடம் தரிசனம்.',
        highlights: [
          '1. ஸ்ரீசைலம் (மாதம் ~20 பயணங்கள்)',
          '2. ஜோகுலாம்பா சக்தி பீடம் & 3. மந்திராலயம்',
          '4. யாகந்தி & 5. மகாநந்தி',
          '6. அஹோபிலம் & 7. பிரம்மம்காரி மடம்',
        ],
      },
      2: {
        title: 'திருமலை திருப்பதி',
        route: 'ஓங்கோல் → திருச்சானூர் · திருமலை · தலகோனா',
        duration: '1 – 2 நாட்கள்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
        caption:
          'பத்மாவதி அம்மன் கோவில் (திருச்சானூர்), திருமலை கோவில் & அருகிலுள்ள இடங்கள், மற்றும் தலகோனா வனம் & நீர்வீழ்ச்சிக்கு வசதியான ஏசி பயணம்.',
        highlights: [
          '1. பத்மாவதி அம்மன் கோவில் (திருச்சானூர்)',
          '2. திருமலை கோவில் & அருகிலுள்ள இடங்கள்',
          '3. தலகோனா வனம் & நீர்வீழ்ச்சி',
          'சவுகரியமான இரவு ஏசி பயணம்',
        ],
      },
      3: {
        title: 'விஜயவாடா கனகதுர்க்கை கோவில்',
        route: 'ஓங்கோல் → அமராவதி · விஜயவாடா · பெனுகஞ்சிப்ரோலு',
        duration: 'ஒரே நாளில் திரும்புதல்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ & கார்கள்',
        caption:
          'அமராவதி அமரலிங்கேஸ்வரர் கோவில், விஜயவாடா கனகதுர்க்கை கோவில் & பெனுகஞ்சிப்ரோலு லட்சுமி திருபதம்மா கோவில் ஒரு நாள் தரிசனம்.',
        highlights: [
          '1. அமராவதி அமரலிங்கேஸ்வரர் கோவில்',
          '2. விஜயவாடா கனகதுர்க்கை கோவில்',
          '3. பெனுகஞ்சிப்ரோலு லட்சுமி திருபதம்மா கோவில்',
          'ஒரே நாளில் வசதியாக திரும்புதல்',
        ],
      },
      4: {
        title: 'துவாரகா திருமலை & அன்னவரம்',
        route: 'ஓங்கோல் → துவாரகா திருமலை · திராக்ஷாராமம் · அன்னவரம்',
        duration: '2 – 3 நாட்கள்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
        caption:
          'துவாரகா திருமலை, வாடபள்ளி வெங்கடேஸ்வரர், திராக்ஷாராமம் கோவில், பிதாபுரம் தத்த பீடம் & அன்னவரம் கோவில் புனித யாத்திரை.',
        highlights: [
          '1. துவாரகா திருமலை',
          '2. வாடபள்ளி வெங்கடேஸ்வரர் கோவில்',
          '3. திராக்ஷாராமம் & 4. பிதாபுரம் தத்த பீடம்',
          '5. அன்னவரம் சத்யநாராயண சுவாமி கோவில்',
        ],
      },
      5: {
        title: 'அருணாசலம் & காஞ்சிபுரம் யாத்திரை',
        route: 'ஓங்கோல் → காஞ்சிபுரம் · அருணாசலம் · கன்னியாகுமரி · பழனி',
        duration: '3 – 6 நாட்கள்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
        caption:
          'காஞ்சிபுரம், ஸ்ரீபுரம் தங்கக் கோவில் (வேலூர்), அருணாசலம், சிதம்பரம், ராமேஸ்வரம், கன்னியாகுமரி, மதுரை மீனாட்சி & பழனி கோவில் யாத்திரை.',
        highlights: [
          '1. காஞ்சிபுரம் → 2. ஸ்ரீபுரம் (வேலூர்) → 3. அருணாசலம்',
          '4. சிதம்பரம் → 5. ராமேஸ்வரம்',
          '6. கன்னியாகுமரி (சூரிய உதயம் & முக்கடல் சங்கமம்)',
          '7. மதுரை மீனாட்சி → 8. பழனி',
        ],
      },
      6: {
        title: 'கேரளா பேக்வாட்டர்ஸ் & மூணார்',
        route: 'ஓங்கோல் → வயநாடு · மூணார் · ஆலப்புழா · திருவனந்தபுரம்',
        duration: '5 – 8 நாட்கள்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
        caption:
          'வயநாடு, குருவாயூர் (திருச்சூர்), மூணார் மலை, தேக்கடி, ஆலப்புழா பேக்வாட்டர்ஸ், வர்கலா & அனந்த பத்மநாபசுவாமி கோவில் (திருவனந்தபுரம்) குடும்ப சுற்றுலா.',
        highlights: [
          '1. வயநாடு → 2. குருவாயூர் (திருச்சூர்)',
          '3. மூணார் மலை → 4. தேக்கடி',
          '5. ஆலப்புழா பேக்வாட்டர்ஸ் → 6. வர்கலா',
          '7. அனந்த பத்மநாபசுவாமி (திருவனந்தபுரம்)',
        ],
      },
      7: {
        title: 'ஹைதராபாத் & விமான நிலையம்',
        route: 'முதன்மை: 24/7 RGIA விமான நிலைய பிக்கப்/டிராப்',
        duration: 'எப்போதும் / 1 – 2 நாட்கள்',
        vehicle: 'இன்னோவா கிரிஸ்டா · எர்டிகா · எட்டியோஸ் · டெம்போ',
        caption:
          'முதன்மையாக 24/7 ஷம்ஷாபாத் (RGIA) விமான நிலைய பிக்கப் & டிராப். கோரிக்கையின் பேரில் ஹைதராபாத் சுற்றுலாவும் ஏற்பாடு செய்யப்படும்.',
        highlights: [
          'முதன்மை: 24/7 RGIA விமான நிலைய பிக்கப்/டிராப்',
          'விமான தாமதத்திற்கும் காத்திருப்பு வசதி',
          'ஏசி கார்கள் & 12+1 சீட்டர் டெம்போ',
          'கோரிக்கையின் பேரில் ஹைதராபாத் சுற்றுலா',
        ],
      },
      8: {
        title: 'பெங்களூரு விமான நிலையம் & கர்நாடகா',
        route: 'முதன்மை: 24/7 BLR விமான நிலைய பிக்கப்/டிராப்',
        duration: 'எப்போதும் / 3 – 7 நாட்கள்',
        vehicle: 'ஏசி கார்கள் & 12+1 சீட்டர் டெம்போ',
        caption:
          'முதன்மையாக 24/7 BLR விமான நிலைய பிக்கப்/டிராப். கோரிக்கையின் பேரில் மைசூர், கூர்க், குக்கே சுப்ரமண்யா, தர்மஸ்தலா, மங்களூரு, உடுப்பி, முருதேஷ்வர், கோகர்ணா, தண்டேலி & சிருங்கேரி பீடம் சுற்றுலா.',
        highlights: [
          'முதன்மை: 24/7 BLR விமான நிலைய பிக்கப்/டிராப்',
          '1. மைசூர் → 2. கூர்க் → 3. குக்கே → 4. தர்மஸ்தலா',
          '5. மங்களூரு → 6. உடுப்பி → 7. முருதேஷ்வர்',
          '8. கோகர்ணா → 9. தண்டேலி → 10. சிருங்கேரி பீடம்',
        ],
      },
      9: {
        title: 'புதுச்சேரி, நாகூர் & வேளாங்கண்ணி',
        route: 'ஓங்கோல் → புதுச்சேரி · நாகூர் · வேளாங்கண்ணி',
        duration: '2 – 4 நாட்கள்',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
        caption:
          'புதுச்சேரி (பாண்டிச்சேரி) & அருகிலுள்ள இடங்கள், நாகூர் தர்கா, நாகப்பட்டினம் & வேளாங்கண்ணி மாதா ஆலயக் கடற்கரைப் பயணம்.',
        highlights: [
          '1. புதுச்சேரி (பாண்டிச்சேரி) & அருகிலுள்ள இடங்கள்',
          '2. நாகூர் தர்கா',
          '3. நாகப்பட்டினம் கடற்கரை',
          '4. வேளாங்கண்ணி மாதா ஆலயம்',
        ],
      },
      10: {
        title: 'திருமணங்கள் & விசேஷ விழாக்கள்',
        route: 'ஓங்கோல் · வெளியூர் · அனைத்து இடங்களுக்கும்',
        duration: 'தேவைக்கேற்ப',
        vehicle: '12+1 சீட்டர் ஏசி டெம்போ & ஏசி கார்கள்',
        caption:
          'திருமணம், வரவேற்பு, விருந்தினர் அழைத்துவர மற்றும் அனைத்து விசேஷ விழாக்களுக்கும் உள்ளூர் மற்றும் வெளியூர் டெம்போ & ஏசி கார் சேவைகள்.',
        highlights: [
          '12+1 சீட்டர் ஏசி டெம்போ & ஏசி கார்கள்',
          'திருமணம், வரவேற்பு & விசேஷ விழாக்கள்',
          'உள்ளூர் & வெளியூர் நிகழ்வுகளுக்கு சேவை',
          'பணிவான ஓட்டுநர்கள் & ஒருங்கிணைப்பு',
        ],
      },
    },
    highway: {
      eyebrow: 'வழித்தட வரைபடம்',
      titleStart: 'ஓங்கோலில் இருந்து',
      titleAccent: 'இந்தியா முழுவதும்.',
      approaching: 'தற்போதைய இடம்',
      odometer: 'பயண தூரம்',
      kmUnit: 'கி.மீ',
      stops: [
        'ஓங்கோல்',
        'ஸ்ரீசைலம்',
        'திருப்பதி',
        'விஜயவாடா',
        'அன்னவரம்',
        'அருணாசலம்',
        'கேரளா',
        'ஹைதராபாத்',
        'பெங்களூரு',
        'புதுச்சேரி',
      ],
      stopRegions: [
        'தொடக்க மையம் · ஆந்திரா',
        'நல்லமலை & ராயலசீமா',
        'ஏழு மலை · ஆந்திர பிரதேசம்',
        'கடலோர ஆந்திர பிரதேசம்',
        'துவாரகா திருமலை & அன்னவரம்',
        'தமிழ்நாடு கோவில் சுற்றுலா',
        'கேரளா & ஆல்-இந்தியா பர்மிட்',
        'தெலங்கானா · 24/7 RGIA விமான நிலையம்',
        '24/7 BLR விமான நிலையம் & கர்நாடகா',
        'புதுச்சேரி & கடற்கரை',
      ],
      stopSubtitles: [
        '12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர் மற்றும் ஏசி கார்களுடன் ஓங்கோலில் எங்கிருந்தும் உடனடி சேவை.',
        'மாதம் ~20 பயணங்கள்: ஸ்ரீசைலம், ஜோகுலாம்பா, மந்திராலயம், யாகந்தி, மகாநந்தி, அஹோபிலம் & பிரம்மம்காரி மடம்.',
        'பத்மாவதி அம்மன் (திருச்சானூர்), திருமலை கோவில் & தலகோனா வனப்பகுதி தரிசனத்திற்கு ஏசி டெம்போ.',
        'அமராவதி அமரலிங்கேஸ்வரர், விஜயவாடா கனகதுர்க்கை & பெனுகஞ்சிப்ரோலு ஒரு நாள் தரிசனம்.',
        'துவாரகா திருமலை, வாடபள்ளி, திராக்ஷாராமம், பிதாபுரம் தத்த பீடம் & அன்னவரம் புனித யாத்திரை.',
        'காஞ்சிபுரம், ஸ்ரீபுரம், அருணாசலம், சிதம்பரம், ராமேஸ்வரம், கன்னியாகுமரி, மதுரை & பழனி கோவில் யாத்திரை.',
        'வயநாடு, குருவாயூர், மூணார், தேக்கடி, ஆலப்புழா, வர்கலா & திருவனந்தபுரம் குடும்ப சுற்றுலா.',
        'முதன்மை: 24/7 ஷம்ஷாபாத் (RGIA) விமான நிலைய பிக்கப்/டிராப். கோரிக்கையின் பேரில் சுற்றுலா.',
        'முதன்மை: 24/7 BLR விமான நிலையம். கர்நாடகா: மைசூர், கூர்க், குக்கே, தர்மஸ்தலா, மங்களூரு, உடுப்பி, முருதேஷ்வர், கோகர்ணா, தண்டேலி & சிருங்கேரி.',
        'புதுச்சேரி (பாண்டிச்சேரி), நாகூர் தர்கா, நாகப்பட்டினம் & வேளாங்கண்ணி மாதா ஆலயப் பயணம்.',
      ],
      stopDurations: [
        'தொடக்கம்',
        '2 – 3 நாட்கள்',
        '1 – 2 நாட்கள்',
        'ஒரே நாள்',
        '2 – 3 நாட்கள்',
        '3 – 6 நாட்கள்',
        '5 – 8 நாட்கள்',
        '24/7 விமானம்',
        '24/7 / 3 – 7 நாட்கள்',
        '2 – 4 நாட்கள்',
      ],
      routeAction: 'வழி விவரம்',
      quoteAction: 'பயணம் திட்டமிடு',
      scrollHint: 'வழியைக் காண ஸ்க்ரோல் செய்யவும்',
    },
    timeline: {
      eyebrow: 'எளிய முன்பதிவு',
      titleStart: 'உங்கள் ஒவ்வொரு பயணமும்',
      titleAccent: 'எங்கள் பொறுப்பு.',
      desc: 'ஓங்கோலில் உங்கள் முதல் அழைப்பிலிருந்து பாதுகாப்பாக வீடு திரும்பும் வரை அனைத்தும் நேரடியாக கவனிக்கப்படும்.',
      badge: '24/7 சேவை · உடனடி உறுதிப்படுத்தல்',
      steps: [
        {
          title: 'உங்கள் வழி மற்றும் எண்ணிக்கையைச் சொல்லுங்கள்',
          desc: '1 முதல் 12 பயணிகளுக்கு எங்கு, எப்போது செல்ல வேண்டும் என அழைப்பு அல்லது வாட்ஸ்அப்பில் கூறுங்கள்.',
        },
        {
          title: 'சுத்தமான வாகனம் & தெளிவான விலை',
          desc: 'மறைமுகக் கட்டணம் ஏதுமின்றி ஏசி டெம்போ அல்லது காருக்கு வெளிப்படையான கட்டணம் உடனடியாக வழங்கப்படும்.',
        },
        {
          title: 'ஓங்கோலில் நேரத்திற்கு பிக்கப்',
          desc: 'அனுபவம் வாய்ந்த ஓட்டுநர் ஓங்கோலில் நீங்கள் சொல்லும் இடத்திற்கு நேரத்திற்கு வருவார்.',
        },
        {
          title: 'மகிழ்ச்சியான தரிசனம் & பாதுகாப்பான திரும்புதல்',
          desc: 'ஏசி, டிவி மற்றும் சாய்வு இருக்கைகளுடன் நிம்மதியான பயணம் மேற்கொண்டு வீடு திரும்புங்கள்.',
        },
      ],
    },
    album: {
      eyebrowPrefix: 'முழு புகைப்படத் தொகுப்பு',
      photosWord: 'புகைப்படங்கள்',
      titleStart: 'வாடிக்கையாளர் பயணங்கள் &',
      titleAccent: 'வாகன ஆல்பம்.',
      desc: 'எங்கள் புனித யாத்திரைகள், குடும்ப சுற்றுலாக்கள் மற்றும் வாகனப் புகைப்படங்களைப் பாருங்கள்.',
      showing: (shown, total) => `${total} இல் ${shown} புகைப்படங்கள்`,
      loadMore: 'மேலும் புகைப்படங்கள்',
      showLess: 'குறைவாகக் காட்டு',
      openFilmstrip: 'முழு ஆல்பம் திறக்க',
    },
    fleet: {
      eyebrow: 'எங்கள் வாகனங்கள்',
      titleStart: 'வசதியான &',
      titleAccent: 'பாதுகாப்பான',
      titleEnd: 'பயணத்திற்கு.',
      idealForLabel: 'ஏற்றவை',
      items: {
        'tempo-12': {
          label: '12+1 சீட்டர் டெம்போ',
          capacity: '12 பயணிகள் + ஓட்டுநர்',
          tagline: 'போர்ஸ் டிராவலர் · ஏசி + எல்இடி டிவி',
          description:
            'புனித யாத்திரைகள், பெரிய குடும்பங்கள் மற்றும் ஆல்-இந்தியா சுற்றுலாக்களுக்கான விசாலமான ஏசி டெம்போ டிராவலர்.',
          specs: [
            'டூயல்-ஸோன் ரூஃப் ஏசி',
            'எல்இடி டிவி & ஆடியோ',
            'புஷ்-பேக் இருக்கைகள்',
            'லக்கேஜ் கேரியர்',
            'திரைச்சீலைகள் & விளக்குகள்',
            'ஆல்-இந்தியா டூரிஸ்ட் பர்மிட்',
          ],
          idealFor: 'ஸ்ரீசைலம் · திருப்பதி · அருணாசலம் · கேரளா · கர்நாடகா · திருமணம்',
        },
        'tempo-interior': {
          label: 'சொகுசு கேபின்',
          capacity: '12 பயணிகள் + ஓட்டுநர்',
          tagline: 'சுத்தமான டூ-டோன் லெதர் இருக்கைகள்',
          description:
            'நீண்ட பயணங்களில் சோர்வின்றி செல்ல வசதியான சாய்வு இருக்கைகள், திரைச்சீலைகள் மற்றும் மூத்தோருக்கு எளிதான நுழைவுப் படி.',
          specs: [
            'சாய்வு இருக்கைகள்',
            'சுத்தப்படுத்தப்பட்ட கேபின்',
            'ஜன்னல் திரைச்சீலைகள்',
            'லக்கேஜ் ரேக்',
            'மொபைல் சார்ஜிங்',
            'மூத்தோருக்கு எளிய நுழைவு',
          ],
          idealFor: 'குடும்ப சுற்றுலா · மூத்தோர் யாத்திரை',
        },
        cars: {
          label: 'ஏசி கார்கள்',
          capacity: '4 முதல் 7 பயணிகள்',
          tagline: 'இன்னோவா கிரிஸ்டா · எர்டிகா · எட்டியோஸ்',
          description:
            'விஜயவாடா, ஹைதராபாத் (RGIA) மற்றும் பெங்களூரு (BLR) விமான நிலைய பிக்கப்/டிராப் மற்றும் குடும்பப் பயணங்களுக்கு 24/7 கார்கள்.',
          specs: [
            'இன்னோவா கிரிஸ்டா · எர்டிகா · எட்டியோஸ்',
            'குளிர்ந்த ஏசி கேபின்',
            '24/7 அதிகாலை சேவை',
            'விமான நிலைய கண்காணிப்பு',
            'வெளிப்படையான கட்டணம்',
            'அனுபவமான ஓட்டுநர்கள்',
          ],
          idealFor: 'விமான நிலையம் · வணிகப் பயணம் · தரிசனம்',
        },
      },
    },
    reviews: {
      eyebrow: 'வாடிக்கையாளர் நம்பிக்கை',
      titleStart: 'ஓங்கோல் குடும்பங்களின்',
      titleAccent: 'நம்பகமான',
      titleEnd: 'பயணச் சேவை.',
      verifiedGoogle: 'கூகுள் மேப்ஸ் மதிப்பீடு',
      readReviews: 'மதிப்புரைகள்',
      writeReview: 'மதிப்புரை எழுத',
      ownerBadge: 'உரிமையாளர் & வாகனம்',
      ownerEyebrow: 'உரிமையாளர் & தலைமை ஓட்டுநர்',
      ownerTitleStart: 'நேரடியாக',
      ownerTitleAccent: 'வாசு அவர்கள்',
      ownerTitleEnd: '& குழுவினர் சேவை.',
      ownerDesc:
        'ஓங்கோலில் ஸ்ரீ சாய் டிராவல்ஸ் முன்பதிவு செய்யும்போது இடைத்தரகர்கள் இன்றி நேரடியாக உரிமையாளரிடமே பேசுகிறீர்கள்.',
      ownerChips: [
        'நேரடி உரிமையாளர் முன்பதிவு',
        'மலைப்பாதை நிபுணர்கள்',
        'உண்மையான வாகனம் — AP16 TQ 1010',
        'மறைமுகக் கட்டணம் இல்லை',
      ],
    },
    cta: {
      badge: '24 மணி நேரமும் திறந்திருக்கும் · ஓங்கோல் முதல் இந்தியா முழுவதும்',
      titleStart: 'நீங்கள் எங்கு செல்ல விரும்பினாலும்,',
      titleAccent: 'பாதுகாப்பாக அழைத்துச் செல்வோம்.',
      desc: 'நேர்மையான கட்டணம் மற்றும் உடனடி வாகன விவரங்களுக்கு எங்கள் ஓங்கோல் அலுவலகத்தைத் தொடர்பு கொள்ளவும்.',
    },
    waMessages: {
      general:
        'வணக்கம் ஸ்ரீ சாய் டிராவல்ஸ், டெம்போ டிராவலர் / கார் முன்பதிவு விவரம் வேண்டும்.',
      fleet: (name) =>
        `வணக்கம் ஸ்ரீ சாய் டிராவல்ஸ், ${name} கட்டண விவரம் வேண்டும்.`,
      owner:
        'வணக்கம் வாசு / ஸ்ரீ சாய் டிராவல்ஸ், டெம்போ / கார் முன்பதிவு செய்ய வேண்டும்.',
      photo: (title) =>
        `வணக்கம் ஸ்ரீ சாய் டிராவல்ஸ், உங்கள் ஆல்பத்தில் "${title}" பார்த்தேன், கட்டணம் தெரிவிக்கவும்.`,
    },
    preloaderLocation: 'ஓங்கோல் · ஆந்திர பிரதேசம்',
    preloaderTrust: '30+ ஆண்டுகள் நம்பிக்கை',
    preloaderWelcome: 'வரவேற்கிறோம்',
    preloaderCity: 'ஓங்கோல்',
    preloaderSub: 'இந்தியா முழுவதும் ஏசி டெம்போ & கார் சேவைகள்',
    preloaderSkip: 'தவிர்க்க எங்கும் தட்டவும்',
  },
};
