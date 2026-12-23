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
      mapIframeTitle: string;
      selectVehicle: string;
      selectGuests: string;
    };
    nav: {
      services: string;
      bookNow: string;
      home: string;
      about: string;
      gallery: string;
      contact: string;
      regions: {
        ongole: string;
        ap: string;
        tg: string;
        tn: string;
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
        hyderabad: string;
        arunachalam: string;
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
      readyTitle: string;
      openWhatsapp: string;
      popupBlockedNote: string;
    };
  }
> = {
  en: {
    seo: {
      homeTitle: 'Sri Sai Travels Ongole — Tempo Travels & AC Cars',
      homeDesc:
        '30+ years trusted Tempo Travels & AC cars in Ongole. 12+1 Seater Force Tempo Traveller & Innova/Ertiga/Etios for Srisailam, Tirupati & All-India. Call +91 94925 49639.',
      ogLocale: 'en_IN',
      pages: {
        '/about': {
          title: 'About Us — Sri Sai Travels Ongole',
          desc: 'Three decades of punctual pilgrimage and family travel from Ongole across AP, Telangana & All-India. Call +91 94925 49639.',
        },
        '/services': {
          title: 'Our Services — Sri Sai Travels Ongole',
          desc: '24/7 chauffeur-driven 12+1 Seater AC Force Tempo Travellers with LED TV and Innova Crysta, Ertiga & Etios cars in Ongole.',
        },
        '/gallery': {
          title: 'Fleet & Trip Gallery — Sri Sai Travels Ongole',
          desc: 'Browse family trips, pilgrimage tours, and our 12+1 Seater AC Force Tempo Traveller fleet from Ongole.',
        },
        '/contact': {
          title: 'Contact Us — Sri Sai Travels Ongole',
          desc: 'Call +91 94925 49639 or WhatsApp Sri Sai Travels Ongole for 12+1 Seater AC Tempo Travellers and chauffeur-driven cars.',
        },
        '/book': {
          title: 'Book a Ride — Sri Sai Travels Ongole',
          desc: 'Choose your date, destination, vehicle, and guests for an instant WhatsApp quote from Sri Sai Travels Ongole.',
        },
      },
    },
    aria: {
      chooseLanguage: 'Choose language',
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
      mapIframeTitle: 'Sri Sai Travels Ongole Location Map',
      selectVehicle: 'Select vehicle type',
      selectGuests: 'Select number of passengers',
    },
    nav: {
      services: 'Services',
      bookNow: 'Book Now',
      home: 'Home',
      about: 'About',
      gallery: 'Gallery',
      contact: 'Contact',
      regions: {
        ongole: 'Ongole & Prakasam',
        ap: 'Andhra Pradesh',
        tg: 'Telangana',
        tn: 'Tamil Nadu',
        india: 'All India',
      },
      items: {
        tempo12: '12+1 AC Tempo Traveller',
        airport: 'Vijayawada & HYD Airport Transfers',
        cars: 'AC Cars (Innova / Ertiga / Etios)',
        wedding: 'Wedding & Group Shuttles',
        srisailam: 'Srisailam, Mahanandi & Yaganti',
        tirupati: 'Tirupati, Tirumala & Kanipakam',
        vijayawada: 'Vijayawada Kanaka Durga',
        hyderabad: 'Hyderabad & RGIA Airport',
        arunachalam: 'Arunachalam, Kanchipuram & Vellore',
        permits: 'All-India 12+1 Tempo Permits',
        kerala: 'Kerala, Shirdi & Varanasi Tours',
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
      routeSrisailam: 'Srisailam & Mahanandi',
      routeTirupati: 'Tirupati & Kanipakam',
      routeVjaHyd: 'Vijayawada, HYD & Airport',
      routeAllIndia: 'Arunachalam & All-India',
      address: 'Trunk Road, Ongole, Prakasam District, Andhra Pradesh 523001',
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
          'Three decades of calm, punctual pilgrimage and family travel across Andhra Pradesh, Telangana, Tamil Nadu & All-India — led directly by proprietor Vasu.',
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
        eyebrow: 'Online Trip Quote · Instant WhatsApp',
        title: 'Book Your Tempo or Car',
        subtitle:
          'Select your travel date, destination, vehicle, and guest count — your quote request goes straight to our WhatsApp desk.',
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
          desc: 'Push-back leatherette seats, dual-zone roof AC, LED TV, privacy curtains & luggage carrier — ideal for family yatras and group tours.',
        },
        {
          title: 'Chauffeur-Driven AC Cars',
          desc: 'Spotless Toyota Innova Crysta, Maruti Ertiga & Toyota Etios for Hyderabad & Vijayawada airport pickups, station drops, and outstation visits.',
        },
        {
          title: 'Wedding & Event Shuttles',
          desc: 'Coordinated vehicles for marriages, receptions, and guest transfers from Ongole Railway Station, Bus Stand, or anywhere in Ongole.',
        },
      ],
      routeSectionTitle: 'Signature Route Packages',
      directContact: 'Direct Contact',
      viewOnMaps: 'View on Google Maps ↗',
    },
    form: {
      eyebrow: 'Instant WhatsApp Quote',
      title: 'Request Your Trip Fare',
      badge: '24/7 Direct Owner Desk',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Ramesh',
      phoneLabel: 'Mobile Number *',
      phonePlaceholder: 'e.g. 98480 12345',
      pickupLabel: 'Pickup Location',
      pickupPlaceholder: 'Ongole / Railway Station / Bus Stand',
      defaultPickup: 'Ongole',
      destLabel: 'Destination *',
      destPlaceholder: 'Type destination (e.g. Srisailam, Tirupati, Kerala)',
      defaultDest: 'Srisailam / Mahanandi / Yaganti',
      destSuggestions: [
        'Srisailam / Mahanandi / Yaganti',
        'Tirupati / Tirumala / Kanipakam',
        'Vijayawada / Kanaka Durga',
        'Hyderabad / RGIA Airport',
        'Arunachalam / Tamil Nadu',
        'Kerala / Shirdi / All-India Tour',
      ],
      dateLabel: 'Travel Date',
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
        other: 'Other Car',
      },
      guestOne: '1 Guest',
      guestMany: (n) => `${n} Guests`,
      submit: 'Send Quote on WhatsApp',
      errName: 'Please enter your name.',
      errPhone: 'Please enter a valid 10-digit Indian mobile number.',
      errDest: 'Please enter your destination.',
      errDate: 'Please choose today or a future travel date.',
      readyTitle: 'Your WhatsApp quote message is ready.',
      openWhatsapp: 'Open WhatsApp Now',
      popupBlockedNote: 'If WhatsApp did not open automatically, tap the button below.',
    },
  },
  te: {
    seo: {
      homeTitle: 'శ్రీ సాయి ట్రావెల్స్ ఒంగోలు | ఏసీ టెంపో & కార్లు',
      homeDesc:
        'ఒంగోలులో 30+ ఏళ్ల నమ్మకమైన 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు & ఏసీ కార్లు. శ్రీశైలం, తిరుపతి, హైదరాబాద్ & ఆల్-ఇండియా టూర్లకు +91 94925 49639.',
      ogLocale: 'te_IN',
      pages: {
        '/about': {
          title: 'మా గురించి | శ్రీ సాయి ట్రావెల్స్ ఒంగోలు',
          desc: 'ఒంగోలులో 30+ ఏళ్ల అనుభవంతో నమ్మకమైన కుటుంబ & పుణ్యక్షేత్ర ప్రయాణ సేవలు. కాల్: +91 94925 49639.',
        },
        '/services': {
          title: 'సేవలు | 12+1 టెంపో & ఏసీ కార్లు — శ్రీ సాయి ట్రావెల్స్',
          desc: '24/7 డ్రైవర్‌తో కూడిన 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు, ఇన్నోవా క్రిస్టా, ఎర్టిగా & ఇటియోస్ కార్లు.',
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
          title: 'బుక్ చేయండి | తక్షణ వాట్సాప్ కొటేషన్ — శ్రీ సాయి ట్రావెల్స్',
          desc: 'మీ తేదీ, గమ్యస్థానం & వాహనం ఎంచుకుని వాట్సాప్‌లో వెంటనే ధర తెలుసుకోండి.',
        },
      },
    },
    aria: {
      chooseLanguage: 'భాషను ఎంచుకోండి',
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
      mapIframeTitle: 'శ్రీ సాయి ట్రావెల్స్ ఒంగోలు లొకేషన్ మ్యాప్',
      selectVehicle: 'వాహనం రకాన్ని ఎంచుకోండి',
      selectGuests: 'ప్రయాణికుల సంఖ్యను ఎంచుకోండి',
    },
    nav: {
      services: 'సేవలు',
      bookNow: 'బుక్ చేయండి',
      home: 'హోమ్',
      about: 'మా గురించి',
      gallery: 'గ్యాలరీ',
      contact: 'సంప్రదించండి',
      regions: {
        ongole: 'ఒంగోలు & ప్రకాశం',
        ap: 'ఆంధ్రప్రదేశ్',
        tg: 'తెలంగాణ',
        tn: 'తమిళనాడు',
        india: 'ఆల్-ఇండియా',
      },
      items: {
        tempo12: '12+1 ఏసీ టెంపో ట్రావెలర్',
        airport: 'విజయవాడ & హైదరాబాద్ ఎయిర్‌పోర్ట్ సేవలు',
        cars: 'ఏసీ కార్లు (ఇన్నోవా / ఎర్టిగా / ఇటియోస్)',
        wedding: 'పెళ్లిళ్లు & గ్రూప్ షటిల్ సేవలు',
        srisailam: 'శ్రీశైలం, మహానంది & యాగంటి',
        tirupati: 'తిరుపతి, తిరుమల & కాణిపాకం',
        vijayawada: 'విజయవాడ కనకదుర్గమ్మ',
        hyderabad: 'హైదరాబాద్ & శంషాబాద్ ఎయిర్‌పోర్ట్',
        arunachalam: 'అరుణాచలం, కాంచీపురం & వెల్లూరు',
        permits: 'ఆల్-ఇండియా 12+1 టెంపో పర్మిట్లు',
        kerala: 'కేరళ, షిర్డీ & వారణాసి యాత్రలు',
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
      routeSrisailam: 'శ్రీశైలం & మహానంది',
      routeTirupati: 'తిరుపతి & కాణిపాకం',
      routeVjaHyd: 'విజయవాడ, హైదరాబాద్ & ఎయిర్‌పోర్ట్',
      routeAllIndia: 'అరుణాచలం & ఆల్-ఇండియా',
      address: 'ట్రంక్ రోడ్, ఒంగోలు, ప్రకాశం జిల్లా, ఆంధ్రప్రదేశ్ 523001',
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
          'ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు మరియు ఆల్-ఇండియా అంతటా 30 ఏళ్లకు పైగా నమ్మకమైన, సమయపాలనతో కూడిన కుటుంబ మరియు పుణ్యక్షేత్ర ప్రయాణాలు — యజమాని వాసు పర్యవేక్షణలో.',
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
        eyebrow: 'ఆన్‌లైన్ కొటేషన్ · తక్షణ వాట్సాప్',
        title: 'మీ టెంపో లేదా కారును బుక్ చేయండి',
        subtitle:
          'మీ ప్రయాణ తేదీ, గమ్యస్థానం, వాహనం మరియు సభ్యుల సంఖ్యను ఎంచుకోండి — మీ విజ్ఞప్తి నేరుగా మా వాట్సాప్‌కు వస్తుంది.',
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
          desc: 'పుష్-బ్యాక్ సీట్లు, డ్యూయల్-జోన్ ఏసీ, ఎల్‌ఈడీ టీవీ, కర్టెన్లు & లగేజ్ క్యారియర్ — కుటుంబ యాత్రలు, గ్రూప్ టూర్లకు ఉత్తమం.',
        },
        {
          title: 'డ్రైవర్‌తో కూడిన ఏసీ కార్లు',
          desc: 'హైదరాబాద్ & విజయవాడ ఎయిర్‌పోర్ట్ పికప్‌లు, రైల్వే స్టేషన్ డ్రాప్‌లు మరియు అవుట్‌స్టేషన్ ప్రయాణాలకు ఇన్నోవా క్రిస్టా, ఎర్టిగా & ఇటియోస్.',
        },
        {
          title: 'పెళ్లిళ్లు & ఫంక్షన్ షటిల్ సేవలు',
          desc: 'ఒంగోలు రైల్వే స్టేషన్, బస్ స్టాండ్ లేదా ఒంగోలులో ఎక్కడి నుండైనా పెళ్లిళ్లు మరియు రిసెప్షన్ల కోసం వాహనాల సమన్వయ సేవ.',
        },
      ],
      routeSectionTitle: 'ప్రముఖ రూట్ ప్యాకేజీలు',
      directContact: 'నేరుగా సంప్రదించండి',
      viewOnMaps: 'గూగుల్ మ్యాప్స్‌లో చూడండి ↗',
    },
    form: {
      eyebrow: 'తక్షణ వాట్సాప్ కొటేషన్',
      title: 'మీ ప్రయాణ ధరను తెలుసుకోండి',
      badge: '24/7 డైరెక్ట్ ఓనర్ డెస్క్',
      nameLabel: 'మీ పేరు *',
      namePlaceholder: 'ఉదా: రమేష్',
      phoneLabel: 'మొబైల్ నంబర్ *',
      phonePlaceholder: 'ఉదా: 98480 12345',
      pickupLabel: 'పికప్ ప్రాంతం',
      pickupPlaceholder: 'ఒంగోలు / రైల్వే స్టేషన్ / బస్ స్టాండ్',
      defaultPickup: 'ఒంగోలు',
      destLabel: 'గమ్యస్థానం *',
      destPlaceholder: 'గమ్యస్థానం టైప్ చేయండి (ఉదా: శ్రీశైలం, తిరుపతి)',
      defaultDest: 'శ్రీశైలం / మహానంది / యాగంటి',
      destSuggestions: [
        'శ్రీశైలం / మహానంది / యాగంటి',
        'తిరుపతి / తిరుమల / కాణిపాకం',
        'విజయవాడ / కనకదుర్గమ్మ',
        'హైదరాబాద్ / శంషాబాద్ ఎయిర్‌పోర్ట్',
        'అరుణాచలం / తమిళనాడు',
        'కేరళ / షిర్డీ / ఆల్-ఇండియా టూర్',
      ],
      dateLabel: 'ప్రయాణ తేదీ',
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
        other: 'ఇతర కారు',
      },
      guestOne: '1 వ్యక్తి',
      guestMany: (n) => `${n} మంది`,
      submit: 'వాట్సాప్‌లో కొటేషన్ పంపండి',
      errName: 'దయచేసి మీ పేరును నమోదు చేయండి.',
      errPhone: 'దయచేసి సరైన 10-అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి.',
      errDest: 'దయచేసి గమ్యస్థానాన్ని నమోదు చేయండి.',
      errDate: 'దయచేసి ఈరోజు లేదా భవిష్యత్ తేదీని ఎంచుకోండి.',
      readyTitle: 'మీ వాట్సాప్ కొటేషన్ సందేశం సిద్ధమైంది.',
      openWhatsapp: 'ఇప్పుడే వాట్సాప్ తెరవండి',
      popupBlockedNote: 'వాట్సాప్ ఆటోమేటిక్‌గా తెరుచుకోకపోతే, కింది బటన్ నొక్కండి.',
    },
  },
  hi: {
    seo: {
      homeTitle: 'श्री साईं ट्रैवल्स ओंगोल | एसी टेम्पो व कारें',
      homeDesc:
        'ओंगोल में 30+ वर्षों से भरोसेमंद 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर और एसी कारें। श्रीशैलम, तिरुपति, हैदराबाद व ऑल-इंडिया टूर के लिए +91 94925 49639।',
      ogLocale: 'hi_IN',
      pages: {
        '/about': {
          title: 'हमारे बारे में | श्री साईं ट्रैवल्स ओंगोल',
          desc: 'ओंगोल में 30+ वर्षों के अनुभव के साथ भरोसेमंद पारिवारिक और तीर्थयात्रा सेवाएँ। कॉल: +91 94925 49639।',
        },
        '/services': {
          title: 'सेवाएँ | 12+1 टेम्पो व एसी कारें — श्री साईं ट्रैवल्स',
          desc: '24/7 ड्राइवर सहित 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर, इनोवा क्रिस्टा, अर्टिगा और इटियोस कारें।',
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
          title: 'बुक करें | तुरंत व्हाट्सएप कोटेशन — श्री साईं ट्रैवल्स',
          desc: 'तारीख, गंतव्य व वाहन चुनें और व्हाट्सएप पर तुरंत किराया पाएँ।',
        },
      },
    },
    aria: {
      chooseLanguage: 'भाषा चुनें',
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
      mapIframeTitle: 'श्री साईं ट्रैवल्स ओंगोल लोकेशन मैप',
      selectVehicle: 'वाहन चुनें',
      selectGuests: 'यात्रियों की संख्या चुनें',
    },
    nav: {
      services: 'सेवाएँ',
      bookNow: 'बुक करें',
      home: 'होम',
      about: 'हमारे बारे में',
      gallery: 'गैलरी',
      contact: 'संपर्क करें',
      regions: {
        ongole: 'ओंगोल व प्रकाशम',
        ap: 'आंध्र प्रदेश',
        tg: 'तेलंगाना',
        tn: 'तमिलनाडु',
        india: 'ऑल इंडिया',
      },
      items: {
        tempo12: '12+1 एसी टेम्पो ट्रैवलर',
        airport: 'विजयवाड़ा व हैदराबाद एयरपोर्ट ट्रांसफर',
        cars: 'एसी कारें (इनोवा / अर्टिगा / इटियोस)',
        wedding: 'शादी व ग्रुप शटल सेवाएँ',
        srisailam: 'श्रीशैलम, महानंदी व यागंती',
        tirupati: 'तिरुपति, तिरुमला व काणिपाकम',
        vijayawada: 'विजयवाड़ा कनक दुर्गा',
        hyderabad: 'हैदराबाद व शमशाबाद एयरपोर्ट',
        arunachalam: 'अरुणाचलम, कांचीपुरम व वेल्लोर',
        permits: 'ऑल-इंडिया 12+1 टेम्पो परमिट',
        kerala: 'केरल, शिरडी व वाराणसी टूर',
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
      routeSrisailam: 'श्रीशैलम व महानंदी',
      routeTirupati: 'तिरुपति व काणिपाकम',
      routeVjaHyd: 'विजयवाड़ा, हैदराबाद व एयरपोर्ट',
      routeAllIndia: 'अरुणाचलम व ऑल-इंडिया',
      address: 'ट्रंक रोड, ओंगोल, प्रकाशम जिला, आंध्र प्रदेश 523001',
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
          'आंध्र प्रदेश, तेलंगाना, तमिलनाडु और पूरे भारत में तीन दशकों से सुरक्षित, समय पर तीर्थ व पारिवारिक यात्राएँ — स्वामी वासु के सीधे मार्गदर्शन में।',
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
        eyebrow: 'ऑनलाइन कोटेशन · तुरंत व्हाट्सएप',
        title: 'अपना टेम्पो या कार बुक करें',
        subtitle:
          'यात्रा की तारीख, गंतव्य, वाहन और यात्रियों की संख्या चुनें — आपका अनुरोध सीधे हमारे व्हाट्सएप डेस्क पर जाएगा।',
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
          desc: 'पुश-बैक सीटें, डुअल-ज़ोन एसी, एलईडी टीवी, पर्दे और लगेज कैरियर — पारिवारिक व ग्रुप यात्राओं के लिए सर्वोत्तम।',
        },
        {
          title: 'ड्राइवर सहित एसी कारें',
          desc: 'हैदराबाद व विजयवाड़ा एयरपोर्ट पिकअप, रेलवे स्टेशन ड्रॉप और आउटस्टेशन सफर के लिए इनोवा क्रिस्टा, अर्टिगा व इटियोस।',
        },
        {
          title: 'शादी व फंक्शन शटल सेवा',
          desc: 'ओंगोल रेलवे स्टेशन, बस स्टैंड या शहर में कहीं से भी शादी और रिसेप्शन मेहमानों के लिए समयबद्ध वाहन व्यवस्था।',
        },
      ],
      routeSectionTitle: 'प्रमुख रूट पैकेज',
      directContact: 'सीधा संपर्क',
      viewOnMaps: 'गूगल मैप्स पर देखें ↗',
    },
    form: {
      eyebrow: 'तुरंत व्हाट्सएप कोटेशन',
      title: 'अपनी यात्रा का किराया जानें',
      badge: '24/7 सीधा बुकिंग डेस्क',
      nameLabel: 'आपका नाम *',
      namePlaceholder: 'उदा: रमेश',
      phoneLabel: 'मोबाइल नंबर *',
      phonePlaceholder: 'उदा: 98480 12345',
      pickupLabel: 'पिकअप स्थान',
      pickupPlaceholder: 'ओंगोल / रेलवे स्टेशन / बस स्टैंड',
      defaultPickup: 'ओंगोल',
      destLabel: 'गंतव्य *',
      destPlaceholder: 'गंतव्य लिखें (उदा: श्रीशैलम, तिरुपति, केरल)',
      defaultDest: 'श्रीशैलम / महानंदी / यागंती',
      destSuggestions: [
        'श्रीशैलम / महानंदी / यागंती',
        'तिरुपति / तिरुमला / काणिपाकम',
        'विजयवाड़ा / कनकदुर्गा',
        'हैदराबाद / शमशाबाद एयरपोर्ट',
        'अरुणाचलम / तमिलनाडु',
        'केरल / शिरडी / ऑल-इंडिया टूर',
      ],
      dateLabel: 'यात्रा की तारीख',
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
        other: 'अन्य कार',
      },
      guestOne: '1 यात्री',
      guestMany: (n) => `${n} यात्री`,
      submit: 'व्हाट्सएप पर कोटेशन भेजें',
      errName: 'कृपया अपना नाम दर्ज करें।',
      errPhone: 'कृपया सही 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।',
      errDest: 'कृपया गंतव्य दर्ज करें।',
      errDate: 'कृपया आज या आने वाली तारीख चुनें।',
      readyTitle: 'आपका व्हाट्सएप कोटेशन संदेश तैयार है।',
      openWhatsapp: 'अभी व्हाट्सएप खोलें',
      popupBlockedNote: 'यदि व्हाट्सएप अपने आप नहीं खुला, तो नीचे दिए गए बटन पर टैप करें।',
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
};
