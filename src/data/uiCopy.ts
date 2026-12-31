import type { Lang } from './translations';

export const UI_COPY: Record<
  Lang,
  {
    seo: {
      homeTitle: string;
      homeDesc: string;
      ogLocale: string;
      pages: Record<
        '/about' | '/services' | '/gallery' | '/contact' | '/book',
        { title: string; desc: string }
      >;
    };
    aria: {
      chooseLanguage: string;
      primaryNav: string;
      toggleMenu: string;
      closeMenu: string;
      backToHome: string;
      closeGallery: string;
      prevPhoto: string;
      nextPhoto: string;
      viewPhoto: (index: number, title: string) => string;
      jumpToStop: (stop: string) => string;
      routeMap: string;
      facebook: string;
      instagram: string;
      googleMaps: string;
      email: string;
      backToTop: string;
      mapIframeTitle: string;
      selectVehicle: string;
      selectGuests: string;
      heroDesktopAlt: string;
      heroMobileAlt: string;
      ownerAlt: string;
      ctaHighwayAlt: string;
      routeDirections: string;
      mapsMobileNote: string;
      openDirectionsFor: (title: string) => string;
    };
    search: {
      openLabel: string;
      buttonText: string;
      dialogLabel: string;
      closeLabel: string;
      clearLabel: string;
      placeholder: string;
      helperTip: string;
      popularTitle: string;
      closestMatches: string;
      resultCount: (n: number) => string;
      noResultsTitle: string;
      noResultsDesc: (query: string) => string;
      askWhatsappCta: string;
      askWhatsappShort: (place: string) => string;
      askWhatsappCustom: (query: string) => string;
      waQueryTemplate: (place: string) => string;
      keyMove: string;
      keyOpen: string;
      keyClose: string;
      shortcutHint: string;
    };
    nav: {
      services: string;
      bookNow: string;
      rateUs: string;
      home: string;
      about: string;
      gallery: string;
      contact: string;
      regions: {
        ongole: string;
        ap: string;
        tg: string;
        tn: string;
        kaKl: string;
        india: string;
      };
      items: {
        tempo12: string;
        airport: string;
        cars: string;
        wedding: string;
        srisailam: string;
        tirupati: string;
        vijayawada: string;
        godavari: string;
        hyderabad: string;
        arunachalam: string;
        southTn: string;
        pondicherry: string;
        bengaluru: string;
        permits: string;
        kerala: string;
        custom: string;
      };
    };
    routePage: {
      whatsIncluded: string;
      otherRoutes: string;
    };
    notFound: {
      eyebrow: string;
      title: string;
      desc: string;
      backHome: string;
    };
    footer: {
      brandName: string;
      brandSub: string;
      tagline: string;
      quickLinks: string;
      popularRoutes: string;
      directDesk: string;
      home: string;
      aboutCompany: string;
      services: string;
      gallery: string;
      contactUs: string;
      routeSrisailam: string;
      routeTirupati: string;
      routeVjaHyd: string;
      routeAllIndia: string;
      address: string;
      hours: string;
      readReviews: string;
      writeReview: string;
      bookNow: string;
      copyright: string;
      proprietor: string;
    };
    pages: {
      '/about': { eyebrow: string; title: string; subtitle: string };
      '/services': { eyebrow: string; title: string; subtitle: string };
      '/gallery': { eyebrow: string; title: string; subtitle: string };
      '/contact': { eyebrow: string; title: string; subtitle: string };
      '/book': { eyebrow: string; title: string; subtitle: string };
      aboutCards: { title: string; desc: string }[];
      serviceCards: { title: string; desc: string }[];
      routeSectionTitle: string;
      directContact: string;
      viewOnMaps: string;
    };
    form: {
      eyebrow: string;
      title: string;
      badge: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      pickupLabel: string;
      pickupPlaceholder: string;
      defaultPickup: string;
      destLabel: string;
      destPlaceholder: string;
      defaultDest: string;
      destSuggestions: string[];
      dateLabel: string;
      returnDateLabel: string;
      stopsLabel: string;
      stopsPlaceholder: string;
      luggageLabel: string;
      luggagePlaceholder: string;
      today: string;
      tomorrow: string;
      vehicleGuestsLabel: string;
      customCarLabel: string;
      customCarPlaceholder: string;
      vehicleOptions: {
        tempo: string;
        innova: string;
        ertiga: string;
        etios: string;
        other: string;
      };
      guestOne: string;
      guestMany: (n: number) => string;
      submit: string;
      errName: string;
      errPhone: string;
      errDest: string;
      errDate: string;
      errReturnDate: string;
      readyTitle: string;
      openWhatsapp: string;
      sendInstruction: string;
      waLabels: {
        greeting: string;
        heading: string;
        name: string;
        phone: string;
        pickup: string;
        destination: string;
        date: string;
        returnDate: string;
        stops: string;
        luggage: string;
        vehicle: string;
        passengers: string;
      };
    };
  }
> = {
  en: {
    seo: {
      homeTitle: 'Sri Sai Travels Ongole - Tempo Travels & AC Cars',
      homeDesc:
        '30+ years trusted Ongole Tempo Travels & AC cars. 12+1 Seater Force Tempo Traveller & Innova/Ertiga/Etios for Srisailam, Tirupati & All-India. Call +91 94925 49639.',
      ogLocale: 'en_IN',
      pages: {
        '/about': {
          title: 'About Us - Sri Sai Travels Ongole',
          desc: 'Three decades of punctual pilgrimage and family travel from Ongole across AP, Telangana & All-India. Call +91 94925 49639.',
        },
        '/services': {
          title: 'Tempo Travels in Ongole & AC Cars - Sri Sai Travels',
          desc: 'Tempo Travels in Ongole with 24/7 chauffeur-driven 12+1 Seater AC Force Tempo Travellers (LED TV) and Innova Crysta, Ertiga & Etios cars.',
        },
        '/gallery': {
          title: 'Fleet & Trip Gallery - Sri Sai Travels Ongole',
          desc: 'Browse family trips, pilgrimage tours, and our 12+1 Seater AC Force Tempo Traveller fleet from Ongole.',
        },
        '/contact': {
          title: 'Contact Us - Sri Sai Travels Ongole',
          desc: 'Call +91 94925 49639 or WhatsApp Sri Sai Travels Ongole for 12+1 Seater AC Tempo Travellers and chauffeur-driven cars.',
        },
        '/book': {
          title: 'Book a Ride - Sri Sai Travels Ongole',
          desc: 'Share your date, destination, vehicle and guest count to ask Sri Sai Travels Ongole for a quote on WhatsApp.',
        },
      },
    },
    aria: {
      chooseLanguage: 'Choose language',
      primaryNav: 'Primary navigation',
      toggleMenu: 'Toggle navigation menu',
      closeMenu: 'Close navigation menu',
      backToHome: 'Back to home',
      closeGallery: 'Close gallery',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      viewPhoto: (index, title) => `View photo ${index}: ${title}`,
      jumpToStop: (stop) => `Jump to ${stop}`,
      routeMap: 'Route map from Ongole to Vijayawada, Srisailam, Tirupati and All India',
      facebook: 'Sri Sai Travels on Facebook',
      instagram: 'Sri Sai Travels on Instagram',
      googleMaps: 'Sri Sai Travels on Google Maps',
      email: 'Email Sri Sai Travels',
      backToTop: 'Back to top',
      mapIframeTitle: 'Sri Sai Travels Ongole Location Map',
      selectVehicle: 'Select vehicle type',
      selectGuests: 'Select number of passengers',
      heroDesktopAlt: 'Sri Sai Travels Force Tempo Traveller on Nallamala Ghat Highway',
      heroMobileAlt: 'Sri Sai Travels AC Force Tempo Traveller',
      ownerAlt: 'Vasu - Proprietor and Lead Driver, Sri Sai Travels Ongole',
      ctaHighwayAlt: 'Scenic South Indian ghat highway leading toward a hilltop temple at dusk',
      routeDirections: 'Route Directions',
      mapsMobileNote: 'Mobile Maps shows first 3 stops - full list above',
      openDirectionsFor: (title) => `Open Google Maps route directions for ${title}`,
    },
    search: {
      openLabel: 'Search places & destinations',
      buttonText: 'Search',
      dialogLabel: 'Search destinations, temples & airports',
      closeLabel: 'Close search',
      clearLabel: 'Clear',
      placeholder: 'Search place (e.g. Srisailam, తిరుపతి, அருணாசலம், श्रीशैलम)…',
      helperTip: 'Search in English, తెలుగు, தமிழ், or हिंदी',
      popularTitle: 'Top Picks',
      closestMatches: 'Showing closest matches',
      resultCount: (n) => `${n} ${n === 1 ? 'match' : 'matches'}`,
      noResultsTitle: 'Place not listed yet?',
      noResultsDesc: (q) => `We cover All-India custom trips from Ongole. Ask Vasu directly on WhatsApp for "${q}".`,
      askWhatsappCta: 'Ask on WhatsApp',
      askWhatsappShort: (p) => `Ask quote for ${p} on WhatsApp`,
      askWhatsappCustom: (q) => `Ask about "${q}" on WhatsApp`,
      waQueryTemplate: (p) => `Hello Sri Sai Travels, I want a trip quote from Ongole to ${p}.`,
      keyMove: 'Navigate',
      keyOpen: 'Open',
      keyClose: 'Close',
      shortcutHint: 'Press Ctrl+K / ⌘K anytime',
    },
    nav: {
      services: 'Services',
      bookNow: 'Book Now',
      rateUs: 'Rate Us',
      home: 'Home',
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
      regions: {
        ongole: 'Ongole & Prakasam',
        ap: 'Andhra Pradesh',
        tg: 'Telangana',
        tn: 'Tamil Nadu & Puducherry',
        kaKl: 'Karnataka & Kerala',
        india: 'All India',
      },
      items: {
        tempo12: '12+1 AC Tempo Traveller',
        airport: 'Airport Pickups & Drops (RGIA / BLR)',
        cars: 'AC Cars (Innova / Ertiga / Etios)',
        wedding: 'Weddings & Grand Celebrations',
        srisailam: 'Srisailam, Mantralayam & Ahobilam',
        tirupati: 'Tirumala Tirupati & Talakona',
        vijayawada: 'Amaravathi, Vijayawada & Penuganchiprolu',
        godavari: 'Dwaraka Tirumala, Draksharamam & Annavaram',
        hyderabad: 'Hyderabad Airport (RGIA) & Heritage',
        arunachalam: 'Kanchipuram, Sripuram & Arunachalam',
        southTn: 'Chidambaram, Rameswaram, Kanyakumari & Madurai',
        pondicherry: 'Puducherry, Nagore & Velankanni',
        bengaluru: 'Bengaluru Airport (BLR) & Karnataka Heritage',
        permits: 'All-India 12+1 Tempo Permits',
        kerala: 'Wayanad, Munnar, Alleppey & Trivandrum',
        custom: 'Custom Family & Pilgrimage Tours',
      },
    },
    routePage: {
      whatsIncluded: 'What’s Included',
      otherRoutes: 'Explore Other Route Guides',
    },
    notFound: {
      eyebrow: '404 · Route Not Found',
      title: 'This page took a wrong turn.',
      desc: 'Return to Sri Sai Travels Ongole to explore our 12+1 Seater AC Tempo Travellers, AC cars, and pilgrimage tours.',
      backHome: 'Back to Home',
    },
    footer: {
      brandName: 'Sri Sai Travels',
      brandSub: 'Ongole · 30+ Years',
      tagline:
        'Trusted 12+1 Seater AC Force Tempo Travellers & chauffeur-driven AC cars for pilgrimage, family, wedding & All-India journeys.',
      quickLinks: 'Quick Links',
      popularRoutes: 'Popular Routes',
      directDesk: 'Direct Desk',
      home: 'Home',
      aboutCompany: 'About Company',
      services: 'Services',
      gallery: 'Gallery',
      contactUs: 'Contact Us',
      routeSrisailam: 'Srisailam, Mantralayam & Ahobilam',
      routeTirupati: 'Tirumala Tirupati & Talakona',
      routeVjaHyd: 'Vijayawada, Annavaram & HYD Airport',
      routeAllIndia: 'TN, Puducherry, Kerala & Karnataka',
      address: '37-1-407/10/3, 1st Cross Road, Bhagyanagar 1st Line, Ongole, Andhra Pradesh 523001, India',
      hours: 'Open 24 Hours · 7 Days',
      readReviews: 'Google Maps Listing ↗',
      writeReview: 'Write a Review ↗',
      bookNow: 'Book Now →',
      copyright: 'Sri Sai Travels, Ongole. All rights reserved.',
      proprietor: 'Proprietor: Vasu · Direct Owner Service',
    },
    pages: {
      '/about': {
        eyebrow: 'About Company · 30+ Years in Ongole',
        title: 'Sri Sai Travels, Ongole',
        subtitle:
          'Three decades of calm, punctual pilgrimage and family travel across Andhra Pradesh, Telangana, Tamil Nadu & All-India - led directly by proprietor Vasu.',
      },
      '/services': {
        eyebrow: 'Our Services · 24/7 Chauffeur-Driven',
        title: 'Tempo Travellers, AC Cars & Airport Transfers',
        subtitle:
          '12+1 Seater AC Force Tempo Travellers with LED TV and chauffeur-driven Innova Crysta, Ertiga & Etios cars for temples, weddings, and outstation tours.',
      },
      '/gallery': {
        eyebrow: 'Client Trips & Fleet Album',
        title: 'Real Journeys From Ongole',
        subtitle:
          'Browse our 12+1 Seater AC Force Tempo Traveller, interiors, and recent family & pilgrimage trips across South & North India.',
      },
      '/contact': {
        eyebrow: 'Contact Us · Open 24 Hours',
        title: 'Direct Owner Booking Desk',
        subtitle:
          'Speak directly with Vasu on +91 94925 49639 or send your trip details on WhatsApp for transparent per-km rates.',
      },
      '/book': {
        eyebrow: 'Online Trip Inquiry · WhatsApp',
        title: 'Book Your Tempo or Car',
        subtitle:
          'Enter your trip details, then open WhatsApp and press Send to ask our owner for a quote.',
      },
      aboutCards: [
        {
          title: '30+ Years Experience',
          desc: 'Serving Ongole, Chirala, Kandukur & Prakasam District families with spotless vehicles and courteous, highway-experienced drivers.',
        },
        {
          title: 'Direct Owner Accountability',
          desc: 'No call centers or middlemen. You speak directly with proprietor Vasu for clear per-km billing and zero hidden charges.',
        },
        {
          title: 'All-India Tourist Permits',
          desc: '12+1 Seater AC Force Tempo Traveller with LED TV plus Innova Crysta, Ertiga & Etios ready 24/7 for inter-state pilgrimages.',
        },
      ],
      serviceCards: [
        {
          title: '12+1 AC Force Tempo Traveller',
          desc: 'Push-back leatherette seats, dual-zone roof AC, LED TV, privacy curtains & luggage carrier - ideal for family yatras and group tours.',
        },
        {
          title: 'Chauffeur-Driven AC Cars',
          desc: 'Spotless Toyota Innova Crysta, Maruti Ertiga & Toyota Etios for Hyderabad & Vijayawada airport pickups, station drops, and outstation visits.',
        },
        {
          title: 'Wedding & Event Shuttles',
          desc: 'Coordinated Tempo Travellers and AC cars for marriages, receptions, and guest transfers - locally in Ongole and for outstation venues.',
        },
      ],
      routeSectionTitle: 'Signature Route Packages',
      directContact: 'Direct Contact',
      viewOnMaps: 'View on Google Maps ↗',
    },
    form: {
      eyebrow: 'WhatsApp Trip Inquiry',
      title: 'Request Your Trip Fare',
      badge: '24/7 Direct Owner Desk',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Ramesh',
      phoneLabel: 'Mobile Number *',
      phonePlaceholder: 'e.g. 98480 12345',
      pickupLabel: 'Pickup Location',
      pickupPlaceholder: 'e.g. Ongole (area / landmark)',
      defaultPickup: 'Ongole',
      destLabel: 'Destination *',
      destPlaceholder: 'Type destination (e.g. Srisailam, Tirupati, Kerala)',
      defaultDest: 'Srisailam / Mahanandi / Yaganti',
      destSuggestions: [
        'Srisailam → Jogulamba → Mantralayam → Yaganti → Mahanandi → Ahobilam',
        'Padmavathi (Tiruchanur) → Tirumala Tirupati → Talakona',
        'Amaravathi → Vijayawada Kanaka Durga → Penuganchiprolu',
        'Dwaraka Tirumala → Vadapalli → Draksharamam → Pithapuram → Annavaram',
        'Kanchipuram → Sripuram → Arunachalam → Rameswaram → Kanyakumari → Madurai',
        'Wayanad → Guruvayur → Munnar → Thekkady → Alleppey → Varkala → Trivandrum',
        'Hyderabad Airport (RGIA)',
        'Bengaluru Airport (BLR) / Mysuru → Coorg → Udupi → Gokarna → Sringeri',
        'Puducherry → Nagore → Nagapattinam → Velankanni',
      ],
      dateLabel: 'Travel Date *',
      returnDateLabel: 'Return Date (if applicable)',
      stopsLabel: 'Planned Stops (optional)',
      stopsPlaceholder: 'e.g. Srisailam, Mahanandi, Yaganti',
      luggageLabel: 'Luggage (optional)',
      luggagePlaceholder: 'e.g. 5 large suitcases and 3 small bags',
      today: 'Today',
      tomorrow: 'Tomorrow',
      vehicleGuestsLabel: 'Vehicle & Guests',
      customCarLabel: 'Preferred Car / Vehicle Name',
      customCarPlaceholder: 'e.g. Dzire, Crysta Hycross, SUV, or 2 cars together',
      vehicleOptions: {
        tempo: '12+1 AC Tempo',
        innova: 'Innova Crysta',
        ertiga: 'Maruti Ertiga',
        etios: 'Toyota Etios',
        other: 'Other Vehicle (ask availability)',
      },
      guestOne: '1 Guest',
      guestMany: (n) => `${n} Guests`,
      submit: 'Continue in WhatsApp',
      errName: 'Please enter your name.',
      errPhone: 'Please enter a valid 10-digit Indian mobile number.',
      errDest: 'Please enter your destination.',
      errDate: 'Please choose today or a future travel date.',
      errReturnDate: 'Return date must be on or after the travel date.',
      readyTitle: 'Your WhatsApp request is ready.',
      openWhatsapp: 'Open WhatsApp Now',
      sendInstruction: 'Press Send in WhatsApp to contact us. Your request is not sent yet.',
      waLabels: {
        greeting: 'Om Sai Ram 🙏',
        heading: '*New Trip Quote Request - Sri Sai Travels*',
        name: 'Name',
        phone: 'Phone',
        pickup: 'Pickup',
        destination: 'Destination',
        date: 'Travel Date',
        returnDate: 'Return Date',
        stops: 'Planned Stops',
        luggage: 'Luggage',
        vehicle: 'Vehicle',
        passengers: 'Passengers',
      },
    },
  },
  te: {
    seo: {
      homeTitle: 'శ్రీ సాయి ట్రావెల్స్ ఒంగోలు - టెంపో ట్రావెల్స్ & ఏసీ కార్లు',
      homeDesc:
        'ఒంగోలు టెంపో ట్రావెల్స్ - 30+ ఏళ్ల నమ్మకమైన 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు & ఏసీ కార్లు. శ్రీశైలం, తిరుపతి, హైదరాబాద్ & ఆల్-ఇండియా టూర్లకు +91 94925 49639.',
      ogLocale: 'te_IN',
      pages: {
        '/about': {
          title: 'మా గురించి | శ్రీ సాయి ట్రావెల్స్ ఒంగోలు',
          desc: 'ఒంగోలులో 30+ ఏళ్ల అనుభవంతో నమ్మకమైన కుటుంబ & పుణ్యక్షేత్ర ప్రయాణ సేవలు. కాల్: +91 94925 49639.',
        },
        '/services': {
          title: 'ఒంగోలు టెంపో ట్రావెల్స్ & ఏసీ కార్ల సేవలు - శ్రీ సాయి ట్రావెల్స్',
          desc: 'ఒంగోలులో 24/7 డ్రైవర్‌తో కూడిన 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు, ఇన్నోవా క్రిస్టా, ఎర్టిగా & ఇటియోస్ కార్లు.',
        },
        '/gallery': {
          title: 'ఫోటో ఆల్బమ్ | శ్రీ సాయి ట్రావెల్స్ ఒంగోలు',
          desc: 'మా 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్, ఇంటీరియర్ మరియు నిజమైన కుటుంబ యాత్రల ఫోటోలు చూడండి.',
        },
        '/contact': {
          title: 'సంప్రదించండి | శ్రీ సాయి ట్రావెల్స్ ఒంగోలు',
          desc: '24/7 బుకింగ్ డెస్క్ +91 94925 49639 లేదా వాట్సాప్‌లో టెంపో & కార్ల ధరలను తెలుసుకోండి.',
        },
        '/book': {
          title: 'ప్రయాణ ధర అడగండి | శ్రీ సాయి ట్రావెల్స్',
          desc: 'మీ ప్రయాణ వివరాలను నమోదు చేసి వాట్సాప్‌లో Send నొక్కి ధర అడగండి.',
        },
      },
    },
    aria: {
      chooseLanguage: 'భాషను ఎంచుకోండి',
      primaryNav: 'ప్రధాన మెనూ',
      toggleMenu: 'మెనూను తెరవండి లేదా మూయండి',
      closeMenu: 'మెనూను మూయండి',
      backToHome: 'హోమ్ పేజీకి తిరిగి వెళ్లండి',
      closeGallery: 'గ్యాలరీని మూయండి',
      prevPhoto: 'మునుపటి ఫోటో',
      nextPhoto: 'తరువాతి ఫోటో',
      viewPhoto: (index, title) => `ఫోటో ${index}: ${title} చూడండి`,
      jumpToStop: (stop) => `${stop} కు వెళ్లండి`,
      routeMap: 'ఒంగోలు నుండి విజయవాడ, శ్రీశైలం, తిరుపతి మరియు ఆల్-ఇండియా రూట్ మ్యాప్',
      facebook: 'ఫేస్‌బుక్‌లో శ్రీ సాయి ట్రావెల్స్',
      instagram: 'ఇన్‌స్టాగ్రామ్‌లో శ్రీ సాయి ట్రావెల్స్',
      googleMaps: 'గూగుల్ మ్యాప్స్‌లో శ్రీ సాయి ట్రావెల్స్',
      email: 'శ్రీ సాయి ట్రావెల్స్‌కు ఈమెయిల్ చేయండి',
      backToTop: 'పైకి వెళ్లండి',
      mapIframeTitle: 'శ్రీ సాయి ట్రావెల్స్ ఒంగోలు లొకేషన్ మ్యాప్',
      selectVehicle: 'వాహనం రకాన్ని ఎంచుకోండి',
      selectGuests: 'ప్రయాణికుల సంఖ్యను ఎంచుకోండి',
      heroDesktopAlt: 'నల్లమల ఘాట్ రోడ్డులో శ్రీ సాయి ట్రావెల్స్ ఫోర్స్ టెంపో ట్రావెలర్',
      heroMobileAlt: 'శ్రీ సాయి ట్రావెల్స్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్',
      ownerAlt: 'వాసు - శ్రీ సాయి ట్రావెల్స్ ఒంగోలు యజమాని & డ్రైవర్',
      ctaHighwayAlt: 'సాయంత్రం వేళ కొండ ఆలయం వైపు వెళ్లే దక్షిణ భారత ఘాట్ రోడ్డు',
      routeDirections: 'రూట్ మ్యాప్ దిశలు',
      mapsMobileNote: 'మొబైల్ మ్యాప్స్ మొదటి 3 స్టాప్‌లనే చూపిస్తుంది',
      openDirectionsFor: (title) => `${title} కోసం గూగుల్ మ్యాప్స్ రూట్ దిశలు తెరవండి`,
    },
    search: {
      openLabel: 'ప్రదేశాలను శోధించండి',
      buttonText: 'శోధన',
      dialogLabel: 'గమ్యస్థానాలు, ఆలయాలు & ఎయిర్‌పోర్ట్‌లను శోధించండి',
      closeLabel: 'శోధన మూయండి',
      clearLabel: 'క్లియర్',
      placeholder: 'ప్రదేశం పేరు టైప్ చేయండి (ఉదా: శ్రీశైలం, తిరుపతి, అరుణాచలం)…',
      helperTip: 'తెలుగు, ఇంగ్లీష్, తమిళం లేదా హిందీలో శోధించండి',
      popularTitle: 'ప్రముఖ ఎంపికలు',
      closestMatches: 'సమీప ఫలితాలు చూపుతున్నాము',
      resultCount: (n) => `${n} ఫలితాలు`,
      noResultsTitle: 'ఈ ప్రదేశం జాబితాలో లేదా?',
      noResultsDesc: (q) => `ఒంగోలు నుండి ఆల్-ఇండియా ట్రిప్‌లు అందుబాటులో ఉన్నాయి. "${q}" గురించి వాట్సాప్‌లో అడగండి.`,
      askWhatsappCta: 'వాట్సాప్‌లో అడగండి',
      askWhatsappShort: (p) => `${p} ధర వాట్సాప్‌లో అడగండి`,
      askWhatsappCustom: (q) => `"${q}" గురించి వాట్సాప్‌లో అడగండి`,
      waQueryTemplate: (p) => `నమస్కారం శ్రీ సాయి ట్రావెల్స్, ఒంగోలు నుండి ${p} ప్రయాణం ధర కావాలి.`,
      keyMove: 'ఎంపిక',
      keyOpen: 'తెరవండి',
      keyClose: 'మూయండి',
      shortcutHint: 'Ctrl+K / ⌘K నొక్కండి',
    },
    nav: {
      services: 'సేవలు',
      bookNow: 'బుక్ చేయండి',
      rateUs: 'రేటింగ్ ఇవ్వండి',
      home: 'హోమ్',
      about: 'మా గురించి',
      gallery: 'గ్యాలరీ',
      contact: 'సంప్రదించండి',
      regions: {
        ongole: 'ఒంగోలు & ప్రకాశం',
        ap: 'ఆంధ్రప్రదేశ్',
        tg: 'తెలంగాణ',
        tn: 'తమిళనాడు & పుదుచ్చేరి',
        kaKl: 'కర్ణాటక & కేరళ',
        india: 'ఆల్-ఇండియా',
      },
      items: {
        tempo12: '12+1 ఏసీ టెంపో ట్రావెలర్',
        airport: 'ఎయిర్‌పోర్ట్ పికప్/డ్రాప్ (RGIA / BLR)',
        cars: 'ఏసీ కార్లు (ఇన్నోవా / ఎర్టిగా / ఇటియోస్)',
        wedding: 'పెళ్లిళ్లు & శుభకార్యాలు',
        srisailam: 'శ్రీశైలం, మంత్రాలయం & అహోబిలం',
        tirupati: 'తిరుమల తిరుపతి & తలకోన',
        vijayawada: 'అమరావతి, విజయవాడ & పెనుగంచిప్రోలు',
        godavari: 'ద్వారకా తిరుమల, ద్రాక్షారామం & అన్నవరం',
        hyderabad: 'హైదరాబాద్ ఎయిర్‌పోర్ట్ (RGIA) & దర్శనం',
        arunachalam: 'కాంచీపురం, శ్రీపురం & అరుణాచలం',
        southTn: 'చిదంబరం, రామేశ్వరం, కన్యాకుమారి & మధురై',
        pondicherry: 'పుదుచ్చేరి, నాగూర్ & వేలాంకణ్ణి',
        bengaluru: 'బెంగళూరు ఎయిర్‌పోర్ట్ (BLR) & కర్ణాటక',
        permits: 'ఆల్-ఇండియా 12+1 టెంపో పర్మిట్లు',
        kerala: 'వయనాడ్, మున్నార్, అలెప్పీ & తిరువనంతపురం',
        custom: 'కస్టమ్ ఫ్యామిలీ & తీర్థయాత్రలు',
      },
    },
    routePage: {
      whatsIncluded: 'మా సేవలో ఉండేవి',
      otherRoutes: 'ఇతర ప్రసిద్ధ మార్గాలు',
    },
    notFound: {
      eyebrow: '404 · పేజీ కనుగొనబడలేదు',
      title: 'ఈ పేజీ అందుబాటులో లేదు.',
      desc: 'మా 12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్లు, ఏసీ కార్లు మరియు పుణ్యక్షేత్ర యాత్రల కోసం హోమ్ పేజీకి వెళ్లండి.',
      backHome: 'హోమ్‌కు తిరిగి వెళ్లండి',
    },
    footer: {
      brandName: 'శ్రీ సాయి ట్రావెల్స్',
      brandSub: 'ఒంగోలు · 30+ ఏళ్ల అనుభవం',
      tagline:
        'పుణ్యక్షేత్రాలు, కుటుంబ ప్రయాణాలు, పెళ్లిళ్లు మరియు ఆల్-ఇండియా యాత్రలకు నమ్మకమైన 12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్లు & డ్రైవర్‌తో కూడిన ఏసీ కార్లు.',
      quickLinks: 'త్వరిత లింకులు',
      popularRoutes: 'ప్రముఖ రూట్లు',
      directDesk: 'డైరెక్ట్ బుకింగ్ డెస్క్',
      home: 'హోమ్',
      aboutCompany: 'మా గురించి',
      services: 'సేవలు',
      gallery: 'గ్యాలరీ',
      contactUs: 'సంప్రదించండి',
      routeSrisailam: 'శ్రీశైలం, మంత్రాలయం & అహోబిలం',
      routeTirupati: 'తిరుమల తిరుపతి & తలకోన',
      routeVjaHyd: 'విజయవాడ, అన్నవరం & హైదరాబాద్ ఎయిర్‌పోర్ట్',
      routeAllIndia: 'తమిళనాడు, పుదుచ్చేరి, కేరళ & కర్ణాటక',
      address: '37-1-407/10/3, 1st క్రాస్ రోడ్, భాగ్యనగర్ 1st లైన్, ఒంగోలు, ఆంధ్రప్రదేశ్ 523001, ఇండియా',
      hours: '24 గంటలూ · 7 రోజులు అందుబాటులో',
      readReviews: 'గూగుల్ మ్యాప్స్ లిస్టింగ్ ↗',
      writeReview: 'రివ్యూ రాయండి ↗',
      bookNow: 'బుక్ చేయండి →',
      copyright: 'శ్రీ సాయి ట్రావెల్స్, ఒంగోలు. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      proprietor: 'యజమాని: వాసు · నేరుగా యజమాని సేవ',
    },
    pages: {
      '/about': {
        eyebrow: 'మా సంస్థ గురించి · ఒంగోలులో 30+ ఏళ్ల అనుభవం',
        title: 'శ్రీ సాయి ట్రావెల్స్, ఒంగోలు',
        subtitle:
          'ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు మరియు ఆల్-ఇండియా అంతటా 30 ఏళ్లకు పైగా నమ్మకమైన, సమయపాలనతో కూడిన కుటుంబ మరియు పుణ్యక్షేత్ర ప్రయాణాలు - యజమాని వాసు పర్యవేక్షణలో.',
      },
      '/services': {
        eyebrow: 'మా సేవలు · 24/7 డ్రైవర్‌తో కూడిన వాహనాలు',
        title: 'టెంపో ట్రావెలర్లు, ఏసీ కార్లు & ఎయిర్‌పోర్ట్ సేవలు',
        subtitle:
          'దేవాలయ యాత్రలు, పెళ్లిళ్లు మరియు అవుట్‌స్టేషన్ టూర్ల కోసం ఎల్‌ఈడీ టీవీతో కూడిన 12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్లు, ఇన్నోవా క్రిస్టా, ఎర్టిగా & ఇటియోస్ కార్లు.',
      },
      '/gallery': {
        eyebrow: 'కస్టమర్ ప్రయాణాలు & వాహనాల ఆల్బమ్',
        title: 'ఒంగోలు నుండి మా నిజమైన ప్రయాణాలు',
        subtitle:
          'మా 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్, ఇంటీరియర్ మరియు కుటుంబ, పుణ్యక్షేత్ర యాత్రల ఫోటోలను చూడండి.',
      },
      '/contact': {
        eyebrow: 'సంప్రదించండి · 24 గంటలూ అందుబాటులో',
        title: 'డైరెక్ట్ ఓనర్ బుకింగ్ డెస్క్',
        subtitle:
          'స్పష్టమైన కిలోమీటర్ ధరల కోసం నేరుగా వాసు గారికి +91 94925 49639 లో కాల్ చేయండి లేదా వాట్సాప్‌లో వివరాలు పంపండి.',
      },
      '/book': {
        eyebrow: 'ఆన్‌లైన్ ప్రయాణ వివరాలు · వాట్సాప్',
        title: 'మీ టెంపో లేదా కారును బుక్ చేయండి',
        subtitle:
          'ప్రయాణ వివరాలను నమోదు చేసి వాట్సాప్ తెరిచి Send నొక్కండి. అప్పుడే మీ విజ్ఞప్తి మాకు చేరుతుంది.',
      },
      aboutCards: [
        {
          title: '30+ ఏళ్ల అనుభవం',
          desc: 'శుభ్రమైన వాహనాలు మరియు అనుభవజ్ఞులైన డ్రైవర్లతో ఒంగోలు, చీరాల, కందుకూరు మరియు ప్రకాశం జిల్లా కుటుంబాలకు నిరంతర సేవ.',
        },
        {
          title: 'నేరుగా యజమాని బాధ్యత',
          desc: 'కాల్ సెంటర్లు లేదా మధ్యవర్తులు లేరు. స్పష్టమైన బిల్లింగ్ మరియు దాచిన ఛార్జీలు లేకుండా నేరుగా వాసు గారితో మాట్లాడండి.',
        },
        {
          title: 'ఆల్-ఇండియా టూరిస్ట్ పర్మిట్లు',
          desc: 'అంతర్రాష్ట్ర తీర్థయాత్రల కోసం ఎల్‌ఈడీ టీవీతో కూడిన 12+1 ఏసీ టెంపో ట్రావెలర్, ఇన్నోవా క్రిస్టా, ఎర్టిగా & ఇటియోస్ 24/7 సిద్ధం.',
        },
      ],
      serviceCards: [
        {
          title: '12+1 ఏసీ ఫోర్స్ టెంపో ట్రావెలర్',
          desc: 'పుష్-బ్యాక్ సీట్లు, డ్యూయల్-జోన్ ఏసీ, ఎల్‌ఈడీ టీవీ, కర్టెన్లు & లగేజ్ క్యారియర్ - కుటుంబ యాత్రలు, గ్రూప్ టూర్లకు ఉత్తమం.',
        },
        {
          title: 'డ్రైవర్‌తో కూడిన ఏసీ కార్లు',
          desc: 'హైదరాబాద్ (RGIA), విజయవాడ & బెంగళూరు (BLR) ఎయిర్‌పోర్ట్ పికప్‌లు మరియు అవుట్‌స్టేషన్ ప్రయాణాలకు ఇన్నోవా క్రిస్టా, ఎర్టిగా & ఇటియోస్.',
        },
        {
          title: 'పెళ్లిళ్లు & ఫంక్షన్ షటిల్ సేవలు',
          desc: 'పెళ్లిళ్లు, రిసెప్షన్లు మరియు శుభకార్యాల అతిథుల రాకపోకలకు ఒంగోలులో మరియు అవుట్‌స్టేషన్ వేదికలకు వాహనాల సమన్వయ సేవ.',
        },
      ],
      routeSectionTitle: 'ప్రముఖ రూట్ ప్యాకేజీలు',
      directContact: 'నేరుగా సంప్రదించండి',
      viewOnMaps: 'గూగుల్ మ్యాప్స్‌లో చూడండి ↗',
    },
    form: {
      eyebrow: 'వాట్సాప్ ప్రయాణ వివరాలు',
      title: 'మీ ప్రయాణ ధరను తెలుసుకోండి',
      badge: '24/7 డైరెక్ట్ ఓనర్ డెస్క్',
      nameLabel: 'మీ పేరు *',
      namePlaceholder: 'ఉదా: రమేష్',
      phoneLabel: 'మొబైల్ నంబర్ *',
      phonePlaceholder: 'ఉదా: 98480 12345',
      pickupLabel: 'పికప్ ప్రాంతం',
      pickupPlaceholder: 'ఉదా: ఒంగోలు (ప్రాంతం / ల్యాండ్‌మార్క్)',
      defaultPickup: 'ఒంగోలు',
      destLabel: 'గమ్యస్థానం *',
      destPlaceholder: 'గమ్యస్థానం టైప్ చేయండి (ఉదా: శ్రీశైలం, తిరుపతి)',
      defaultDest: 'శ్రీశైలం / మహానంది / యాగంటి',
      destSuggestions: [
        'శ్రీశైలం → జోగులాంబ → మంత్రాలయం → యాగంటి → మహానంది → అహోబిలం',
        'పద్మావతి (తిరుచానూరు) → తిరుమల తిరుపతి → తలకోన',
        'అమరావతి → విజయవాడ కనకదుర్గమ్మ → పెనుగంచిప్రోలు',
        'ద్వారకా తిరుమల → వాడపల్లి → ద్రాక్షారామం → పిఠాపురం → అన్నవరం',
        'కాంచీపురం → శ్రీపురం → అరుణాచలం → రామేశ్వరం → కన్యాకుమారి → మధురై',
        'వయనాడ్ → గురువాయూరు → మున్నార్ → తెక్కడి → అలెప్పీ → వర్కల → తిరువనంతపురం',
        'హైదరాబాద్ ఎయిర్‌పోర్ట్ (RGIA)',
        'బెంగళూరు ఎయిర్‌పోర్ట్ (BLR) / మైసూరు → కూర్గ్ → ఉడుపి → గోకర్ణ → శృంగేరి',
        'పుదుచ్చేరి → నాగూర్ → నాగపట్నం → వేలాంకణ్ణి',
      ],
      dateLabel: 'ప్రయాణ తేదీ *',
      returnDateLabel: 'తిరుగు తేదీ (ఉంటే)',
      stopsLabel: 'మధ్యలో ఆగే ప్రదేశాలు (ఐచ్ఛికం)',
      stopsPlaceholder: 'ఉదా: శ్రీశైలం, మహానంది, యాగంటి',
      luggageLabel: 'సామాను (ఐచ్ఛికం)',
      luggagePlaceholder: 'ఉదా: 5 పెద్ద సూట్‌కేసులు, 3 చిన్న బ్యాగులు',
      today: 'ఈరోజు',
      tomorrow: 'రేపు',
      vehicleGuestsLabel: 'వాహనం & ప్రయాణికులు',
      customCarLabel: 'మీకు కావలసిన కారు / వాహనం పేరు',
      customCarPlaceholder: 'ఉదా: డిజైర్, హైక్రాస్, ఎస్‌యూవీ లేదా 2 కార్లు',
      vehicleOptions: {
        tempo: '12+1 ఏసీ టెంపో',
        innova: 'ఇన్నోవా క్రిస్టా',
        ertiga: 'మారుతి ఎర్టిగా',
        etios: 'టయోటా ఇటియోస్',
        other: 'ఇతర వాహనం (లభ్యత అడగండి)',
      },
      guestOne: '1 వ్యక్తి',
      guestMany: (n) => `${n} మంది`,
      submit: 'వాట్సాప్‌లో కొనసాగండి',
      errName: 'దయచేసి మీ పేరును నమోదు చేయండి.',
      errPhone: 'దయచేసి సరైన 10-అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి.',
      errDest: 'దయచేసి గమ్యస్థానాన్ని నమోదు చేయండి.',
      errDate: 'దయచేసి ఈరోజు లేదా భవిష్యత్ తేదీని ఎంచుకోండి.',
      errReturnDate: 'తిరుగు తేదీ ప్రయాణ తేదీకి ముందు ఉండకూడదు.',
      readyTitle: 'మీ వాట్సాప్ సందేశం సిద్ధమైంది.',
      openWhatsapp: 'ఇప్పుడే వాట్సాప్ తెరవండి',
      sendInstruction: 'మమ్మల్ని సంప్రదించడానికి వాట్సాప్‌లో Send నొక్కండి. సందేశం ఇంకా పంపబడలేదు.',
      waLabels: {
        greeting: 'ఓం సాయి రామ్ 🙏',
        heading: '*కొత్త ప్రయాణ ధర విజ్ఞప్తి - శ్రీ సాయి ట్రావెల్స్*',
        name: 'పేరు',
        phone: 'మొబైల్ నంబర్',
        pickup: 'పికప్',
        destination: 'గమ్యస్థానం',
        date: 'ప్రయాణ తేదీ',
        returnDate: 'తిరుగు తేదీ',
        stops: 'ఆగే ప్రదేశాలు',
        luggage: 'సామాను',
        vehicle: 'వాహనం',
        passengers: 'ప్రయాణికులు',
      },
    },
  },
  hi: {
    seo: {
      homeTitle: 'श्री साईं ट्रैवल्स ओंगोल - टेम्पो ट्रैवल्स और एसी कारें',
      homeDesc:
        'ओंगोल टेम्पो ट्रैवल्स - 30+ वर्षों से भरोसेमंद 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर और एसी कारें। श्रीशैलम, तिरुपति, हैदराबाद व ऑल-इंडिया टूर के लिए +91 94925 49639।',
      ogLocale: 'hi_IN',
      pages: {
        '/about': {
          title: 'हमारे बारे में | श्री साईं ट्रैवल्स ओंगोल',
          desc: 'ओंगोल में 30+ वर्षों के अनुभव के साथ भरोसेमंद पारिवारिक और तीर्थयात्रा सेवाएँ। कॉल: +91 94925 49639।',
        },
        '/services': {
          title: 'ओंगोल टेम्पो ट्रैवल्स और एसी कार सेवाएँ - श्री साईं ट्रैवल्स',
          desc: 'ओंगोल में 24/7 ड्राइवर सहित 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर, इनोवा क्रिस्टा, अर्टिगा और इटियोस कारें।',
        },
        '/gallery': {
          title: 'फोटो एल्बम | श्री साईं ट्रैवल्स ओंगोल',
          desc: 'हमारी 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर, इंटीरियर और वास्तविक पारिवारिक यात्राओं की तस्वीरें देखें।',
        },
        '/contact': {
          title: 'संपर्क करें | श्री साईं ट्रैवल्स ओंगोल',
          desc: '24/7 बुकिंग डेस्क +91 94925 49639 या व्हाट्सएप पर टेम्पो व कार का किराया जानें।',
        },
        '/book': {
          title: 'यात्रा का किराया पूछें | श्री साईं ट्रैवल्स',
          desc: 'यात्रा विवरण भरें और व्हाट्सएप में Send दबाकर किराया पूछें।',
        },
      },
    },
    aria: {
      chooseLanguage: 'भाषा चुनें',
      primaryNav: 'मुख्य मेनू',
      toggleMenu: 'मेनू खोलें या बंद करें',
      closeMenu: 'मेनू बंद करें',
      backToHome: 'होम पेज पर लौटें',
      closeGallery: 'गैलरी बंद करें',
      prevPhoto: 'पिछली फोटो',
      nextPhoto: 'अगली फोटो',
      viewPhoto: (index, title) => `फोटो ${index}: ${title} देखें`,
      jumpToStop: (stop) => `${stop} पर जाएँ`,
      routeMap: 'ओंगोल से विजयवाड़ा, श्रीशैलम, तिरुपति और ऑल-इंडिया रूट मैप',
      facebook: 'फेसबुक पर श्री साईं ट्रैवल्स',
      instagram: 'इंस्टाग्राम पर श्री साईं ट्रैवल्स',
      googleMaps: 'गूगल मैप्स पर श्री साईं ट्रैवल्स',
      email: 'श्री साईं ट्रैवल्स को ईमेल करें',
      backToTop: 'ऊपर जाएँ',
      mapIframeTitle: 'श्री साईं ट्रैवल्स ओंगोल लोकेशन मैप',
      selectVehicle: 'वाहन चुनें',
      selectGuests: 'यात्रियों की संख्या चुनें',
      heroDesktopAlt: 'नल्लमला घाट हाईवे पर श्री साईं ट्रैवल्स फोर्स टेम्पो ट्रैवलर',
      heroMobileAlt: 'श्री साईं ट्रैवल्स एसी फोर्स टेम्पो ट्रैवलर',
      ownerAlt: 'वासु - श्री साईं ट्रैवल्स ओंगोल स्वामी व प्रमुख ड्राइवर',
      ctaHighwayAlt: 'शाम के समय पहाड़ी मंदिर की ओर जाती दक्षिण भारत की घाट सड़क',
      routeDirections: 'रूट दिशा-निर्देश',
      mapsMobileNote: 'मोबाइल मैप्स पहले 3 पड़ाव दिखाता है',
      openDirectionsFor: (title) => `${title} के लिए गूगल मैप्स रूट खोलें`,
    },
    search: {
      openLabel: 'जगहें खोजें',
      buttonText: 'खोजें',
      dialogLabel: 'मंदिर, शहर व एयरपोर्ट खोजें',
      closeLabel: 'खोज बंद करें',
      clearLabel: 'साफ करें',
      placeholder: 'जगह का नाम लिखें (जैसे: श्रीशैलम, तिरुपति, अरुणाचलम)…',
      helperTip: 'हिंदी, अंग्रेजी, तेलुगु या तमिल में खोजें',
      popularTitle: 'प्रमुख पसंद',
      closestMatches: 'सबसे मिलते-जुलते परिणाम',
      resultCount: (n) => `${n} परिणाम`,
      noResultsTitle: 'यह जगह सूची में नहीं मिली?',
      noResultsDesc: (q) => `ओंगोल से पूरे भारत के कस्टम टूर उपलब्ध हैं। "${q}" के लिए व्हाट्सएप पर पूछें।`,
      askWhatsappCta: 'व्हाट्सएप पर पूछें',
      askWhatsappShort: (p) => `${p} का किराया व्हाट्सएप पर पूछें`,
      askWhatsappCustom: (q) => `"${q}" के बारे में व्हाट्सएप पर पूछें`,
      waQueryTemplate: (p) => `नमस्ते श्री साईं ट्रैवल्स, मुझे ओंगोल से ${p} का किराया जानना है।`,
      keyMove: 'चुनें',
      keyOpen: 'खोलें',
      keyClose: 'बंद',
      shortcutHint: 'कभी भी Ctrl+K / ⌘K दबाएँ',
    },
    nav: {
      services: 'सेवाएँ',
      bookNow: 'बुक करें',
      rateUs: 'रेटिंग दें',
      home: 'होम',
      about: 'हमारे बारे में',
      gallery: 'गैलरी',
      contact: 'संपर्क करें',
      regions: {
        ongole: 'ओंगोल व प्रकाशम',
        ap: 'आंध्र प्रदेश',
        tg: 'तेलंगाना',
        tn: 'तमिलनाडु व पुडुचेरी',
        kaKl: 'कर्नाटक व केरल',
        india: 'ऑल इंडिया',
      },
      items: {
        tempo12: '12+1 एसी टेम्पो ट्रैवलर',
        airport: 'एयरपोर्ट पिकअप/ड्रॉप (RGIA / BLR)',
        cars: 'एसी कारें (इनोवा / अर्टिगा / इटियोस)',
        wedding: 'शादी व समारोह सेवा',
        srisailam: 'श्रीशैलम, मंत्रालयम व अहोबिलम',
        tirupati: 'तिरुमला तिरुपति व तलकोना',
        vijayawada: 'अमरावती, विजयवाड़ा व पेनुगंचिप्रोलु',
        godavari: 'द्वारका तिरुमला, द्राक्षारामम व अन्नवरम',
        hyderabad: 'हैदराबाद एयरपोर्ट (RGIA) व दर्शन',
        arunachalam: 'कांचीपुरम, श्रीपुरम व अरुणाचलम',
        southTn: 'चिदंबरम, रामेश्वरम, कन्याकुमारी व मदुरै',
        pondicherry: 'पुडुचेरी, नागोर व वेलंकन्नी',
        bengaluru: 'बेंगलुरु एयरपोर्ट (BLR) व कर्नाटक',
        permits: 'ऑल-इंडिया 12+1 टेम्पो परमिट',
        kerala: 'वायनाड, मुन्नार, अल्लेप्पी व तिरुवनंतपुरम',
        custom: 'कस्टम फैमिली व तीर्थयात्राएँ',
      },
    },
    routePage: {
      whatsIncluded: 'सेवा में शामिल',
      otherRoutes: 'अन्य प्रमुख रूट्स',
    },
    notFound: {
      eyebrow: '404 · पेज नहीं मिला',
      title: 'यह पेज उपलब्ध नहीं है।',
      desc: 'हमारी 12+1 सीटर एसी टेम्पो ट्रैवलर, एसी कारें और तीर्थयात्राएँ देखने के लिए होम पेज पर लौटें।',
      backHome: 'होम पर वापस जाएँ',
    },
    footer: {
      brandName: 'श्री साईं ट्रैवल्स',
      brandSub: 'ओंगोल · 30+ साल का अनुभव',
      tagline:
        'तीर्थयात्रा, पारिवारिक सफर, शादी व ऑल-इंडिया टूर के लिए भरोसेमंद 12+1 सीटर एसी टेम्पो ट्रैवलर और ड्राइवर सहित एसी कारें।',
      quickLinks: 'त्वरित लिंक',
      popularRoutes: 'प्रमुख रूट',
      directDesk: 'सीधा बुकिंग डेस्क',
      home: 'होम',
      aboutCompany: 'हमारे बारे में',
      services: 'सेवाएँ',
      gallery: 'गैलरी',
      contactUs: 'संपर्क करें',
      routeSrisailam: 'श्रीशैलम, मंत्रालयम व अहोबिलम',
      routeTirupati: 'तिरुमला तिरुपति व तलकोना',
      routeVjaHyd: 'विजयवाड़ा, अन्नवरम व हैदराबाद एयरपोर्ट',
      routeAllIndia: 'तमिलनाडु, पुडुचेरी, केरल व कर्नाटक',
      address: '37-1-407/10/3, 1st क्रॉस रोड, भाग्यनगर 1st लाइन, ओंगोल, आंध्र प्रदेश 523001, भारत',
      hours: '24 घंटे · सातों दिन उपलब्ध',
      readReviews: 'गूगल मैप्स लिस्टिंग ↗',
      writeReview: 'रिव्यू लिखें ↗',
      bookNow: 'बुक करें →',
      copyright: 'श्री साईं ट्रैवल्स, ओंगोल। सर्वाधिकार सुरक्षित।',
      proprietor: 'स्वामी: वासु · सीधे मालिक द्वारा सेवा',
    },
    pages: {
      '/about': {
        eyebrow: 'हमारे बारे में · ओंगोल में 30+ वर्षों का विश्वास',
        title: 'श्री साईं ट्रैवल्स, ओंगोल',
        subtitle:
          'आंध्र प्रदेश, तेलंगाना, तमिलनाडु और पूरे भारत में तीन दशकों से सुरक्षित, समय पर तीर्थ व पारिवारिक यात्राएँ - स्वामी वासु के सीधे मार्गदर्शन में।',
      },
      '/services': {
        eyebrow: 'हमारी सेवाएँ · 24/7 ड्राइवर सहित वाहन',
        title: 'टेम्पो ट्रैवलर, एसी कारें व एयरपोर्ट सेवाएँ',
        subtitle:
          'मंदिर दर्शन, शादी और आउटस्टेशन टूर के लिए एलईडी टीवी सहित 12+1 सीटर एसी टेम्पो ट्रैवलर, इनोवा क्रिस्टा, अर्टिगा और इटियोस कारें।',
      },
      '/gallery': {
        eyebrow: 'ग्राहक यात्राएँ व वाहन एल्बम',
        title: 'ओंगोल से हमारी वास्तविक यात्राएँ',
        subtitle:
          'हमारी 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर, इंटीरियर और परिवार व तीर्थ यात्राओं की तस्वीरें देखें।',
      },
      '/contact': {
        eyebrow: 'संपर्क करें · 24 घंटे उपलब्ध',
        title: 'डायरेक्ट ऑनर बुकिंग डेस्क',
        subtitle:
          'सही प्रति-किमी किराए के लिए सीधे वासु से +91 94925 49639 पर बात करें या व्हाट्सएप पर यात्रा विवरण भेजें।',
      },
      '/book': {
        eyebrow: 'ऑनलाइन यात्रा अनुरोध · व्हाट्सएप',
        title: 'अपना टेम्पो या कार बुक करें',
        subtitle:
          'यात्रा विवरण भरें, व्हाट्सएप खोलें और Send दबाएँ। तभी आपका अनुरोध हम तक पहुँचेगा।',
      },
      aboutCards: [
        {
          title: '30+ वर्षों का अनुभव',
          desc: 'साफ-सुथरे वाहनों और अनुभवी ड्राइवरों के साथ ओंगोल, चिराला, कंदुकुर और प्रकाशम जिले के परिवारों की विश्वसनीय सेवा।',
        },
        {
          title: 'सीधे मालिक की जिम्मेदारी',
          desc: 'कोई कॉल सेंटर या बिचौलिया नहीं। पारदर्शी बिलिंग और बिना छिपे शुल्क के सीधे वासु जी से बात करें।',
        },
        {
          title: 'ऑल-इंडिया टूरिस्ट परमिट',
          desc: 'अंतरराज्यीय तीर्थयात्राओं के लिए एलईडी टीवी सहित 12+1 एसी टेम्पो ट्रैवलर, इनोवा क्रिस्टा, अर्टिगा और इटियोस 24/7 तैयार।',
        },
      ],
      serviceCards: [
        {
          title: '12+1 एसी फोर्स टेम्पो ट्रैवलर',
          desc: 'पुश-बैक सीटें, डुअल-ज़ोन एसी, एलईडी टीवी, पर्दे और लगेज कैरियर - पारिवारिक व ग्रुप यात्राओं के लिए सर्वोत्तम।',
        },
        {
          title: 'ड्राइवर सहित एसी कारें',
          desc: 'हैदराबाद (RGIA), विजयवाड़ा व बेंगलुरु (BLR) एयरपोर्ट पिकअप और आउटस्टेशन सफर के लिए इनोवा क्रिस्टा, अर्टिगा व इटियोस।',
        },
        {
          title: 'शादी व फंक्शन शटल सेवा',
          desc: 'शादी, रिसेप्शन और समारोह मेहमानों के आने-जाने के लिए ओंगोल व आउटस्टेशन वेन्यू हेतु समयबद्ध वाहन व्यवस्था।',
        },
      ],
      routeSectionTitle: 'प्रमुख रूट पैकेज',
      directContact: 'सीधा संपर्क',
      viewOnMaps: 'गूगल मैप्स पर देखें ↗',
    },
    form: {
      eyebrow: 'व्हाट्सएप यात्रा अनुरोध',
      title: 'अपनी यात्रा का किराया जानें',
      badge: '24/7 सीधा बुकिंग डेस्क',
      nameLabel: 'आपका नाम *',
      namePlaceholder: 'उदा: रमेश',
      phoneLabel: 'मोबाइल नंबर *',
      phonePlaceholder: 'उदा: 98480 12345',
      pickupLabel: 'पिकअप स्थान',
      pickupPlaceholder: 'उदा: ओंगोल (इलाका / लैंडमार्क)',
      defaultPickup: 'ओंगोल',
      destLabel: 'गंतव्य *',
      destPlaceholder: 'गंतव्य लिखें (उदा: श्रीशैलम, तिरुपति, केरल)',
      defaultDest: 'श्रीशैलम / महानंदी / यागंती',
      destSuggestions: [
        'श्रीशैलम → जोगुलम्बा → मंत्रालयम → यागंती → महानंदी → अहोबिलम',
        'पद्मावती (तिरुचनूर) → तिरुमला तिरुपति → तलकोना',
        'अमरावती → विजयवाड़ा कनकदुर्गा → पेनुगंचिप्रोलु',
        'द्वारका तिरुमला → वाडपल्ली → द्राक्षारामम → पीठापुरम → अन्नवरम',
        'कांचीपुरम → श्रीपुरम → अरुणाचलम → रामेश्वरम → कन्याकुमारी → मदुरै',
        'वायनाड → गुरुवायूर → मुन्नार → थेक्कडी → अल्लेप्पी → वर्कला → तिरुवनंतपुरम',
        'हैदराबाद एयरपोर्ट (RGIA)',
        'बेंगलुरु एयरपोर्ट (BLR) / मैसूर → कूर्ग → उडुपी → गोकर्ण → श्रृंगेरी',
        'पुडुचेरी → नागोर → नागपट्टिनम → वेलंकन्नी',
      ],
      dateLabel: 'यात्रा की तारीख *',
      returnDateLabel: 'वापसी की तारीख (यदि लागू हो)',
      stopsLabel: 'रास्ते के पड़ाव (वैकल्पिक)',
      stopsPlaceholder: 'उदा: श्रीशैलम, महानंदी, यागंती',
      luggageLabel: 'सामान (वैकल्पिक)',
      luggagePlaceholder: 'उदा: 5 बड़े सूटकेस और 3 छोटे बैग',
      today: 'आज',
      tomorrow: 'कल',
      vehicleGuestsLabel: 'वाहन व यात्री',
      customCarLabel: 'पसंदीदा कार / वाहन का नाम',
      customCarPlaceholder: 'उदा: डिजायर, हाइक्रॉस, एसयूवी या 2 कारें',
      vehicleOptions: {
        tempo: '12+1 एसी टेम्पो',
        innova: 'इनोवा क्रिस्टा',
        ertiga: 'मारुति अर्टिगा',
        etios: 'टोयोटा इटियोस',
        other: 'अन्य वाहन (उपलब्धता पूछें)',
      },
      guestOne: '1 यात्री',
      guestMany: (n) => `${n} यात्री`,
      submit: 'व्हाट्सएप पर जारी रखें',
      errName: 'कृपया अपना नाम दर्ज करें।',
      errPhone: 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।',
      errDest: 'कृपया गंतव्य दर्ज करें।',
      errDate: 'कृपया आज या आने वाली तारीख चुनें।',
      errReturnDate: 'वापसी की तारीख यात्रा की तारीख से पहले नहीं हो सकती।',
      readyTitle: 'आपका व्हाट्सएप अनुरोध तैयार है।',
      openWhatsapp: 'अभी व्हाट्सएप खोलें',
      sendInstruction: 'हमसे संपर्क करने के लिए व्हाट्सएप में Send दबाएँ। अनुरोध अभी भेजा नहीं गया है।',
      waLabels: {
        greeting: 'ॐ साईं राम 🙏',
        heading: '*नई यात्रा किराया पूछताछ - श्री साईं ट्रैवल्स*',
        name: 'नाम',
        phone: 'मोबाइल नंबर',
        pickup: 'पिकअप',
        destination: 'गंतव्य',
        date: 'यात्रा की तारीख',
        returnDate: 'वापसी की तारीख',
        stops: 'पड़ाव',
        luggage: 'सामान',
        vehicle: 'वाहन',
        passengers: 'यात्री',
      },
    },
  },
  ta: {
    seo: {
      homeTitle: 'ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல் - டெம்போ டிராவல்ஸ் & ஏசி கார்கள்',
      homeDesc:
        'ஓங்கோல் டெம்போ டிராவல்ஸ் - 30+ ஆண்டுகள் நம்பகமான 12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர் & ஏசி கார்கள். ஸ்ரீசைலம், திருப்பதி, அருணாசலம், புதுச்சேரி, கேரளா & கர்நாடகா. +91 94925 49639.',
      ogLocale: 'ta_IN',
      pages: {
        '/about': {
          title: 'எங்களைப் பற்றி - ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல்',
          desc: 'ஓங்கோலில் 30+ ஆண்டுகள் அனுபவத்துடன் நம்பகமான குடும்ப & புனித யாத்திரை சேவைகள். அழைக்க: +91 94925 49639.',
        },
        '/services': {
          title: 'ஓங்கோல் டெம்போ டிராவல்ஸ் & ஏசி கார்கள் - ஸ்ரீ சாய் டிராவல்ஸ்',
          desc: 'ஓங்கோலில் 24/7 ஓட்டுநருடன் 12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர், இன்னோவா கிரிஸ்டா, எர்டிகா & எட்டியோஸ் கார்கள்.',
        },
        '/gallery': {
          title: 'புகைப்பட ஆல்பம் - ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல்',
          desc: 'எங்கள் 12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர் மற்றும் உண்மையான குடும்ப யாத்திரைப் படங்களைப் பாருங்கள்.',
        },
        '/contact': {
          title: 'தொடர்பு கொள்ள - ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல்',
          desc: '24/7 முன்பதிவு எண் +91 94925 49639 அல்லது வாட்ஸ்அப்பில் டெம்போ & கார் கட்டணம் கேட்கவும்.',
        },
        '/book': {
          title: 'முன்பதிவு செய்க - ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல்',
          desc: 'பயண விவரங்களை நிரப்பி வாட்ஸ்அப்பில் Send அழுத்திக் கட்டணம் கேளுங்கள்.',
        },
      },
    },
    aria: {
      chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
      primaryNav: 'முதன்மை மெனு',
      toggleMenu: 'மெனுவைத் திறக்கவும் அல்லது மூடவும்',
      closeMenu: 'மெனுவை மூடவும்',
      backToHome: 'முகப்புப் பக்கத்திற்குத் திரும்பவும்',
      closeGallery: 'கேலரியை மூடவும்',
      prevPhoto: 'முந்தைய புகைப்படம்',
      nextPhoto: 'அடுத்த புகைப்படம்',
      viewPhoto: (index, title) => `புகைப்படம் ${index}: ${title} பார்க்கவும்`,
      jumpToStop: (stop) => `${stop}க்கு செல்லவும்`,
      routeMap: 'ஓங்கோலில் இருந்து விஜயவாடா, ஸ்ரீசைலம், திருப்பதி மற்றும் ஆல்-இந்தியா வரைபடம்',
      facebook: 'பேஸ்புக்கில் ஸ்ரீ சாய் டிராவல்ஸ்',
      instagram: 'இன்ஸ்டாகிராமில் ஸ்ரீ சாய் டிராவல்ஸ்',
      googleMaps: 'கூகுள் மேப்ஸில் ஸ்ரீ சாய் டிராவல்ஸ்',
      email: 'ஸ்ரீ சாய் டிராவல்ஸிற்கு மின்னஞ்சல் அனுப்பவும்',
      backToTop: 'மேலே செல்ல',
      mapIframeTitle: 'ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல் வரைபடம்',
      selectVehicle: 'வாகனத்தைத் தேர்ந்தெடுக்கவும்',
      selectGuests: 'பயணிகள் எண்ணிக்கையைத் தேர்ந்தெடுக்கவும்',
      heroDesktopAlt: 'நல்லமலை மலைப்பாதையில் ஸ்ரீ சாய் டிராவல்ஸ் போர்ஸ் டெம்போ டிராவலர்',
      heroMobileAlt: 'ஸ்ரீ சாய் டிராவல்ஸ் ஏசி போர்ஸ் டெம்போ டிராவலர்',
      ownerAlt: 'வாசு - ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல் உரிமையாளர் மற்றும் ஓட்டுநர்',
      ctaHighwayAlt: 'மாலை நேரத்தில் மலைக் கோவிலுக்குச் செல்லும் தென்னிந்திய நெடுஞ்சாலை',
      routeDirections: 'வழி வரைபடம்',
      mapsMobileNote: 'மொபைல் மேப்ஸ் முதல் 3 இடங்களைக் காட்டும்',
      openDirectionsFor: (title) => `${title}க்கான கூகுள் மேப்ஸ் வழியைத் திறக்கவும்`,
    },
    search: {
      openLabel: 'இடங்களைத் தேடுங்கள்',
      buttonText: 'தேடு',
      dialogLabel: 'இடங்கள், கோவில்கள் & விமான நிலையங்களைத் தேடுங்கள்',
      closeLabel: 'தேடலை மூடு',
      clearLabel: 'அழி',
      placeholder: 'இடத்தின் பெயரைத் தட்டச்சு செய்க (உதா: அருணாசலம், திருப்பதி, ஸ்ரீசைலம்)…',
      helperTip: 'தமிழ், ஆங்கிலம், தெலுங்கு அல்லது இந்தியில் தேடுங்கள்',
      popularTitle: 'முக்கியத் தேர்வுகள்',
      closestMatches: 'அருகிலுள்ள முடிவுகள்',
      resultCount: (n) => `${n} முடிவுகள்`,
      noResultsTitle: 'இந்த இடம் பட்டியலில் இல்லையா?',
      noResultsDesc: (q) => `ஓங்கோலில் இருந்து ஆல்-இந்தியா பயணங்கள் உள்ளன. "${q}" பற்றி வாட்ஸ்அப்பில் கேளுங்கள்.`,
      askWhatsappCta: 'வாட்ஸ்அப்பில் கேளுங்கள்',
      askWhatsappShort: (p) => `${p} கட்டணம் வாட்ஸ்அப்பில் கேட்க`,
      askWhatsappCustom: (q) => `"${q}" பற்றி வாட்ஸ்அப்பில் கேளுங்கள்`,
      waQueryTemplate: (p) => `வணக்கம் ஸ்ரீ சாய் டிராவல்ஸ், ஓங்கோல் முதல் ${p} பயணக் கட்டணம் வேண்டும்.`,
      keyMove: 'நகர்',
      keyOpen: 'திற',
      keyClose: 'மூடு',
      shortcutHint: 'எப்போதும் Ctrl+K / ⌘K அழுத்தலாம்',
    },
    nav: {
      services: 'சேவைகள்',
      bookNow: 'முன்பதிவு',
      rateUs: 'மதிப்பிடவும்',
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      gallery: 'ஆல்பம்',
      contact: 'தொடர்பு',
      regions: {
        ongole: 'ஓங்கோல் & பிரகாசம்',
        ap: 'ஆந்திர பிரதேசம்',
        tg: 'தெலங்கானா',
        tn: 'தமிழ்நாடு & புதுச்சேரி',
        kaKl: 'கர்நாடகா & கேரளா',
        india: 'ஆல் இந்தியா',
      },
      items: {
        tempo12: '12+1 ஏசி டெம்போ டிராவலர்',
        airport: 'விமான நிலைய சேவை (RGIA / BLR)',
        cars: 'ஏசி கார்கள் (இன்னோவா / எர்டிகா / எட்டியோஸ்)',
        wedding: 'திருமண & விழாப் பயணங்கள்',
        srisailam: 'ஸ்ரீசைலம், மந்திராலயம் & அஹோபிலம்',
        tirupati: 'திருமலை திருப்பதி & தலகோனா',
        vijayawada: 'அமராவதி, விஜயவாடா & பெனுகஞ்சிப்ரோலு',
        godavari: 'துவாரகா திருமலை, திராக்ஷாராமம் & அன்னவரம்',
        hyderabad: 'ஹைதராபாத் விமான நிலையம் (RGIA)',
        arunachalam: 'காஞ்சிபுரம், ஸ்ரீபுரம் & அருணாசலம்',
        southTn: 'சிதம்பரம், ராமேஸ்வரம், கன்னியாகுமரி & மதுரை',
        pondicherry: 'புதுச்சேரி, நாகூர் & வேளாங்கண்ணி',
        bengaluru: 'பெங்களூரு விமான நிலையம் (BLR) & கர்நாடகா',
        permits: 'ஆல்-இந்தியா 12+1 டெம்போ பர்மிட்',
        kerala: 'வயநாடு, மூணார், ஆலப்புழா & திருவனந்தபுரம்',
        custom: 'தனிப்பயன் குடும்ப யாத்திரைகள்',
      },
    },
    routePage: {
      whatsIncluded: 'சேவையில் உள்ளவை',
      otherRoutes: 'மற்ற முக்கிய வழிகள்',
    },
    notFound: {
      eyebrow: '404 · பக்கம் கிடைக்கவில்லை',
      title: 'இந்தப் பக்கம் கிடைக்கவில்லை.',
      desc: 'எங்கள் 12+1 சீட்டர் ஏசி டெம்போ டிராவலர்கள் மற்றும் யாத்திரைகளைப் பார்க்க முகப்புப் பக்கத்திற்குச் செல்லவும்.',
      backHome: 'முகப்புக்குத் திரும்பு',
    },
    footer: {
      brandName: 'ஸ்ரீ சாய் டிராவல்ஸ்',
      brandSub: 'ஓங்கோல் · 30+ ஆண்டுகள்',
      tagline:
        'புனித யாத்திரைகள், குடும்பப் பயணங்கள், திருமணங்கள் & ஆல்-இந்தியா சுற்றுலாக்களுக்கான நம்பகமான 12+1 சீட்டர் ஏசி டெம்போ & கார்கள்.',
      quickLinks: 'விரைவு இணைப்புகள்',
      popularRoutes: 'முக்கிய வழிகள்',
      directDesk: 'நேரடி முன்பதிவு',
      home: 'முகப்பு',
      aboutCompany: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      gallery: 'ஆல்பம்',
      contactUs: 'தொடர்பு',
      routeSrisailam: 'ஸ்ரீசைலம் & மகாநந்தி',
      routeTirupati: 'திருமலை திருப்பதி & தலகோனா',
      routeVjaHyd: 'விஜயவாடா, அன்னவரம் & HYD',
      routeAllIndia: 'தமிழ்நாடு, கேரளா & கர்நாடகா',
      address: '37-1-407/10/3, 1st கிராஸ் ரோடு, பாக்யநகர் 1st லைன், ஓங்கோல், ஆந்திரப் பிரதேசம் 523001, இந்தியா',
      hours: '24 மணி நேரமும் · 7 நாட்களும்',
      readReviews: 'கூகுள் மேப்ஸ் பக்கம் ↗',
      writeReview: 'மதிப்புரை எழுத ↗',
      bookNow: 'முன்பதிவு →',
      copyright: 'ஸ்ரீ சாய் டிராவல்ஸ், ஓங்கோல். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      proprietor: 'உரிமையாளர்: வாசு · நேரடி சேவை',
    },
    pages: {
      '/about': {
        eyebrow: 'எங்களைப் பற்றி · ஓங்கோலில் 30+ ஆண்டுகள்',
        title: 'ஸ்ரீ சாய் டிராவல்ஸ், ஓங்கோல்',
        subtitle:
          'ஆந்திரா, தெலங்கானா, தமிழ்நாடு, கர்நாடகா, கேரளா மற்றும் இந்தியா முழுவதும் 30+ ஆண்டுகளாக பாதுகாப்பான, நேரத்திற்கு சரியான குடும்ப & யாத்திரைப் பயணங்கள்.',
      },
      '/services': {
        eyebrow: 'எங்கள் சேவைகள் · 24/7 ஓட்டுநருடன்',
        title: 'டெம்போ டிராவலர்கள், ஏசி கார்கள் & விமான நிலைய சேவைகள்',
        subtitle:
          'கோவில் யாத்திரைகள், திருமணங்கள் & சுற்றுலாக்களுக்கு எல்இடி டிவியுடன் 12+1 சீட்டர் ஏசி டெம்போ டிராவலர், இன்னோவா கிரிஸ்டா, எர்டிகா & எட்டியோஸ் கார்கள்.',
      },
      '/gallery': {
        eyebrow: 'பயணங்கள் & வாகன ஆல்பம்',
        title: 'ஓங்கோலில் இருந்து எங்கள் உண்மையான பயணங்கள்',
        subtitle:
          'எங்கள் 12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர், உட்புறம் மற்றும் குடும்ப யாத்திரைப் படங்களைப் பாருங்கள்.',
      },
      '/contact': {
        eyebrow: 'தொடர்பு · 24 மணி நேரமும்',
        title: 'நேரடி உரிமையாளர் முன்பதிவு',
        subtitle:
          'தெளிவான கட்டணத்திற்கு நேரடியாக வாசு அவர்களை +91 94925 49639 என்ற எண்ணில் அழைக்கவும் அல்லது வாட்ஸ்அப் அனுப்பவும்.',
      },
      '/book': {
        eyebrow: 'ஆன்லைன் பயணக் கோரிக்கை · வாட்ஸ்அப்',
        title: 'டெம்போ அல்லது கார் முன்பதிவு செய்யுங்கள்',
        subtitle:
          'பயண விவரங்களை நிரப்பி வாட்ஸ்அப்பைத் திறந்து Send அழுத்தவும். அப்போதுதான் கோரிக்கை எங்களிடம் வரும்.',
      },
      aboutCards: [
        {
          title: '30+ ஆண்டுகள் அனுபவம்',
          desc: 'சுத்தமான வாகனங்கள் மற்றும் அனுபவமான ஓட்டுநர்களுடன் ஓங்கோல் மற்றும் பிரகாசம் மாவட்ட குடும்பங்களுக்குத் தொடர்ந்து சேவை.',
        },
        {
          title: 'நேரடி உரிமையாளர் பொறுப்பு',
          desc: 'இடைத்தரகர்கள் இல்லை. வெளிப்படையான கட்டணத்திற்கு நேரடியாக உரிமையாளர் வாசு அவர்களிடம் பேசுங்கள்.',
        },
        {
          title: 'ஆல்-இந்தியா டூரிஸ்ட் பர்மிட்',
          desc: 'மாநிலங்களுக்கிடையேயான யாத்திரைகளுக்கு 12+1 ஏசி டெம்போ டிராவலர், இன்னோவா கிரிஸ்டா, எர்டிகா & எட்டியோஸ் 24/7 தயார்.',
        },
      ],
      serviceCards: [
        {
          title: '12+1 ஏசி போர்ஸ் டெம்போ டிராவலர்',
          desc: 'புஷ்-பேக் இருக்கைகள், டூயல்-ஸோன் ஏசி, எல்இடி டிவி, திரைச்சீலைகள் & லக்கேஜ் கேரியர் - குடும்ப யாத்திரைகளுக்குச் சிறந்தது.',
        },
        {
          title: 'ஓட்டுநருடன் ஏசி கார்கள்',
          desc: 'ஹைதராபாத் (RGIA), விஜயவாடா & பெங்களூரு (BLR) விமான நிலைய பிக்கப்/டிராப் மற்றும் வெளியூர் பயணங்களுக்கு இன்னோவா கிரிஸ்டா, எர்டிகா & எட்டியோஸ்.',
        },
        {
          title: 'திருமண & விழா ஷட்டில் சேவை',
          desc: 'திருமணங்கள், வரவேற்புகள் மற்றும் விருந்தினர் அழைத்துவர ஒருங்கிணைக்கப்பட்ட டெம்போ மற்றும் கார் சேவைகள்.',
        },
      ],
      routeSectionTitle: 'முக்கிய வழித்தடத் தொகுப்புகள்',
      directContact: 'நேரடித் தொடர்பு',
      viewOnMaps: 'கூகுள் மேப்ஸில் பார்க்க ↗',
    },
    form: {
      eyebrow: 'வாட்ஸ்அப் பயணக் கோரிக்கை',
      title: 'பயணக் கட்டணத்தைக் கேளுங்கள்',
      badge: '24/7 நேரடி முன்பதிவு',
      nameLabel: 'உங்கள் பெயர் *',
      namePlaceholder: 'உதா: ரமேஷ்',
      phoneLabel: 'மொபைல் எண் *',
      phonePlaceholder: 'உதா: 98480 12345',
      pickupLabel: 'பிக்கப் இடம்',
      pickupPlaceholder: 'ஓங்கோல்',
      defaultPickup: 'ஓங்கோல்',
      destLabel: 'செல்லும் இடம் *',
      destPlaceholder: 'இடத்தைத் தட்டச்சு செய்க (உதா: ஸ்ரீசைலம், அருணாசலம்)',
      defaultDest: 'ஸ்ரீசைலம் / மகாநந்தி / யாகந்தி',
      destSuggestions: [
        'ஸ்ரீசைலம் → ஜோகுலாம்பா → மந்திராலயம் → யாகந்தி → மகாநந்தி → அஹோபிலம்',
        'பத்மாவதி (திருச்சானூர்) → திருமலை திருப்பதி → தலகோனா',
        'அமராவதி → விஜயவாடா கனகதுர்க்கை → பெனுகஞ்சிப்ரோலு',
        'துவாரகா திருமலை → வாடபள்ளி → திராக்ஷாராமம் → பிதாபுரம் → அன்னவரம்',
        'காஞ்சிபுரம் → ஸ்ரீபுரம் → அருணாசலம் → ராமேஸ்வரம் → கன்னியாகுமரி → மதுரை',
        'வயநாடு → குருவாயூர் → மூணார் → தேக்கடி → ஆலப்புழா → வர்கலா → திருவனந்தபுரம்',
        'ஹைதராபாத் விமான நிலையம் (RGIA)',
        'பெங்களூரு விமான நிலையம் (BLR) / மைசூர் → கூர்க் → உடுப்பி → கோகர்ணா → சிருங்கேரி',
        'புதுச்சேரி → நாகூர் → நாகப்பட்டினம் → வேளாங்கண்ணி',
      ],
      dateLabel: 'பயணத் தேதி *',
      returnDateLabel: 'திரும்பும் தேதி (இருந்தால்)',
      stopsLabel: 'வழியில் நிறுத்தங்கள் (விருப்பம்)',
      stopsPlaceholder: 'உதா: ஸ்ரீசைலம், மகாநந்தி, யாகந்தி',
      luggageLabel: 'பைகள் (விருப்பம்)',
      luggagePlaceholder: 'உதா: 5 பெரிய பெட்டிகள், 3 சிறிய பைகள்',
      today: 'இன்று',
      tomorrow: 'நாளை',
      vehicleGuestsLabel: 'வாகனம் & பயணிகள்',
      customCarLabel: 'விரும்பும் கார் / வாகனம்',
      customCarPlaceholder: 'உதா: டிசையர், எஸ்யுவி அல்லது 2 கார்கள்',
      vehicleOptions: {
        tempo: '12+1 ஏசி டெம்போ',
        innova: 'இன்னோவா கிரிஸ்டா',
        ertiga: 'மாருதி எர்டிகா',
        etios: 'டொயோட்டா எட்டியோஸ்',
        other: 'மற்ற வாகனம் (இருப்பைக் கேளுங்கள்)',
      },
      guestOne: '1 பயணி',
      guestMany: (n) => `${n} பயணிகள்`,
      submit: 'வாட்ஸ்அப்பில் தொடரவும்',
      errName: 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.',
      errPhone: 'சரியான 10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.',
      errDest: 'தயவுசெய்து செல்லும் இடத்தை உள்ளிடவும்.',
      errDate: 'இன்றைய அல்லது வருங்காலத் தேதியைத் தேர்ந்தெடுக்கவும்.',
      errReturnDate: 'திரும்பும் தேதி பயணத் தேதிக்கு முன் இருக்கக்கூடாது.',
      readyTitle: 'உங்கள் வாட்ஸ்அப் செய்தி தயார்.',
      openWhatsapp: 'வாட்ஸ்அப்பைத் திற',
      sendInstruction: 'எங்களைத் தொடர்புகொள்ள வாட்ஸ்அப்பில் Send அழுத்தவும். கோரிக்கை இன்னும் அனுப்பப்படவில்லை.',
      waLabels: {
        greeting: 'ஓம் சாய் ராம் 🙏',
        heading: '*புதிய பயணக் கட்டண விசாரணை - ஸ்ரீ சாய் டிராவல்ஸ்*',
        name: 'பெயர்',
        phone: 'மொபைல் எண்',
        pickup: 'பிக்கப் இடம்',
        destination: 'செல்லும் இடம்',
        date: 'பயணத் தேதி',
        returnDate: 'திரும்பும் தேதி',
        stops: 'நிறுத்தங்கள்',
        luggage: 'பைகள்',
        vehicle: 'வாகனம்',
        passengers: 'பயணிகள்',
      },
    },
  },
};
export const BOOKING_DETAILS: Record<Lang, { title: string; items: string[]; action: string }> = {
  en: {
    title: 'Confirm your trip details before booking',
    items: [
      'Share your pickup location, travel dates, passenger count and planned stops so we can check the vehicle and itinerary.',
      'Our 12+1 seater Tempo Traveller seats 12 passengers plus the driver. Share your suitcase count and sizes so we can confirm luggage space.',
      'Ask for a quote showing the fare basis, minimum kilometres, tolls, parking, driver allowance and any interstate charges.',
      'Confirm separately whether accommodation, meals, darshan tickets and local transfers are included in your quote.',
      'Confirm vehicle availability, the final itinerary, advance payment and cancellation terms with the owner before making a payment.',
    ],
    action: 'Ask for a detailed quote',
  },
  te: {
    title: 'బుకింగ్ ముందు మీ ప్రయాణ వివరాలను నిర్ధారించుకోండి',
    items: [
      'వాహనం మరియు ప్రయాణ ప్రణాళికను నిర్ధారించడానికి పికప్ ప్రదేశం, తేదీలు, ప్రయాణికుల సంఖ్య మరియు సందర్శించే ప్రదేశాలను తెలియజేయండి.',
      'మా 12+1 సీటర్ టెంపో ట్రావెలర్‌లో 12 మంది ప్రయాణికులు మరియు డ్రైవర్‌కు సీట్లు ఉంటాయి. లగేజ్ స్థలం కోసం సూట్‌కేసుల సంఖ్య, పరిమాణాలను తెలియజేయండి.',
      'ప్రయాణ ధర, కనీస కిలోమీటర్లు, టోల్, పార్కింగ్, డ్రైవర్ భత్యం మరియు ఇతర రాష్ట్రాల ఛార్జీల వివరాలతో కోట్ అడగండి.',
      'వసతి, భోజనం, దర్శన టికెట్లు మరియు స్థానిక ప్రయాణాలు కోట్‌లో ఉన్నాయో విడిగా నిర్ధారించుకోండి.',
      'చెల్లించే ముందు వాహన లభ్యత, తుది ప్రయాణ ప్రణాళిక, అడ్వాన్స్ మరియు రద్దు నిబంధనలను యజమానితో నిర్ధారించుకోండి.',
    ],
    action: 'వివరాలతో ధర కోట్ అడగండి',
  },
  hi: {
    title: 'बुकिंग से पहले यात्रा का विवरण पक्का करें',
    items: [
      'वाहन और यात्रा योजना की पुष्टि के लिए पिकअप स्थान, तारीखें, यात्रियों की संख्या और पड़ाव बताएं।',
      'हमारे 12+1 सीटर टेम्पो ट्रैवलर में 12 यात्रियों और चालक के लिए सीटें हैं। सामान की जगह की पुष्टि के लिए सूटकेस की संख्या और आकार बताएं।',
      'किराये का आधार, न्यूनतम किलोमीटर, टोल, पार्किंग, चालक भत्ता और अन्य राज्यों के शुल्क सहित विस्तृत कोट मांगें।',
      'आवास, भोजन, दर्शन टिकट और स्थानीय ट्रांसफर कोट में शामिल हैं या नहीं, अलग से पुष्टि करें।',
      'भुगतान से पहले मालिक से वाहन उपलब्धता, अंतिम यात्रा योजना, अग्रिम भुगतान और रद्द करने की शर्तें पक्की करें।',
    ],
    action: 'विस्तृत कोट मांगें',
  },
  ta: {
    title: 'முன்பதிவுக்கு முன் பயண விவரங்களை உறுதிப்படுத்துங்கள்',
    items: [
      'வாகனம் மற்றும் பயணத் திட்டத்தைச் சரிபார்க்க பிக்கப் இடம், தேதிகள், பயணிகள் எண்ணிக்கை மற்றும் செல்லும் இடங்களைப் பகிருங்கள்.',
      'எங்கள் 12+1 சீட்டர் டெம்போ டிராவலரில் 12 பயணிகளும் ஓட்டுநரும் அமரலாம். லக்கேஜ் இடத்திற்குப் பெட்டிகளின் எண்ணிக்கையைத் தெரிவிக்கவும்.',
      'கட்டண அடிப்படை, குறைந்தபட்ச கி.மீ, டோல், பார்க்கிங், ஓட்டுநர் படி மற்றும் மாநில வரிகள் அடங்கிய விரிவான கோட் கேளுங்கள்.',
      'தங்குமிடம், உணவு, தரிசன டிக்கெட் மற்றும் உள்ளூர் பயணங்கள் கட்டணத்தில் உள்ளதா என்பதைத் தனியாக உறுதிப்படுத்துங்கள்.',
      'பணம் செலுத்தும் முன் வாகன இருப்பு, இறுதி பயணத் திட்டம், முன்பணம் மற்றும் ரத்து விதிமுறைகளை உரிமையாளருடன் உறுதிப்படுத்துங்கள்.',
    ],
    action: 'விரிவான கட்டணம் கேளுங்கள்',
  },
};
