import type { Lang } from './translations';

export interface RouteGuide {
  slug: string;
  image: string;
  distance: Record<Lang, string>;
  duration: Record<Lang, string>;
  vehicles: Record<Lang, string>;
  seoTitle: Record<Lang, string>;
  seoDescription: Record<Lang, string>;
  eyebrow: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  stopsTitle: Record<Lang, string>;
  stops: Record<Lang, string[]>;
  included: Record<Lang, string[]>;
  waText: Record<Lang, string>;
  navLabel: Record<Lang, string>;
}

export const SITE_URL = 'https://srisaitravelsongole.com';

export const ROUTE_GUIDES: RouteGuide[] = [
  {
    slug: 'srisailam-tempo-traveller-ongole',
    image: '/images/dest-srisailam.webp',
    distance: {
      en: '~205 KM (one-way)',
      te: '~205 కి.మీ (ఒక వైపు)',
      hi: '~205 किमी (एक तरफ)',
    },
    duration: {
      en: '2 – 3 Days',
      te: '2 – 3 రోజులు',
      hi: '2 – 3 दिन',
    },
    vehicles: {
      en: '12+1 Seater AC Tempo · AC Cars',
      te: '12+1 సీటర్ ఏసీ టెంపో · ఏసీ కార్లు',
      hi: '12+1 सीटर एसी टेम्पो · एसी कारें',
    },
    seoTitle: {
      en: 'Ongole to Srisailam Tempo | Sri Sai Travels Ongole',
      te: 'ఒంగోలు నుండి శ్రీశైలం టెంపో | శ్రీ సాయి ట్రావెల్స్',
      hi: 'ओंगोल से श्रीशैलम टेम्पो | श्री साईं ट्रैवल्स',
    },
    seoDescription: {
      en: '12+1 Seater AC Tempo Traveller from Ongole to Srisailam, Mahanandi & Yaganti with ghat-road drivers. Call +91 94925 49639.',
      te: 'నల్లమల ఘాట్-రోడ్ డ్రైవర్లతో ఒంగోలు నుండి శ్రీశైలం, మహానంది & యాగంటి 12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్. +91 94925 49639.',
      hi: 'अनुभवी घाट-रोड ड्राइवरों के साथ ओंगोल से श्रीशैलम, महानंदी व यागंती 12+1 सीटर एसी टेम्पो ट्रैवलर। +91 94925 49639।',
    },
    eyebrow: {
      en: 'Signature Pilgrimage Route',
      te: 'ప్రధాన పుణ్యక్షేత్ర మార్గం',
      hi: 'प्रमुख तीर्थयात्रा रूट',
    },
    title: {
      en: 'Ongole to Srisailam, Mahanandi & Yaganti Tempo Traveller',
      te: 'ఒంగోలు నుండి శ్రీశైలం, మహానంది & యాగంటి టెంపో ట్రావెలర్',
      hi: 'ओंगोल से श्रीशैलम, महानंदी और यागंती टेम्पो ट्रैवलर',
    },
    summary: {
      en: 'Travel calmly through the scenic Nallamala forests in our spotless 12+1 Seater AC Force Tempo Travellers equipped with push-back leatherette seats, LED TV, and experienced ghat-road drivers who know darshan timings.',
      te: 'పుష్-బ్యాక్ సీట్లు, ఎల్‌ఈడీ టీవీ మరియు నల్లమల ఘాట్-రోడ్ అనుభవం ఉన్న డ్రైవర్లతో శ్రీశైలం, మహానంది & యాగంటి యాత్రను హాయిగా పూర్తి చేయండి.',
      hi: 'पुश-बैक सीटों, एलईडी टीवी और अनुभवी नल्लमला घाट-रोड ड्राइवरों के साथ श्रीशैलम, महानंदी और यागंती की सुरक्षित पारिवारिक यात्रा।',
    },
    stopsTitle: {
      en: 'Key Pilgrimage Stops',
      te: 'ప్రధాన దర్శన ప్రదేశాలు',
      hi: 'प्रमुख दर्शन स्थान',
    },
    stops: {
      en: [
        'Sri Bhramaramba Mallikarjuna Swamy Temple (Srisailam)',
        'Sakshi Ganapathi & Hathakeswara Temple',
        'Srisailam Dam & Pathala Ganga Viewpoint',
        'Mahanandi Shiva Temple & Natural Spring Pools',
        'Yaganti Uma Maheswara Swamy Temple',
      ],
      te: [
        'శ్రీ భ్రమరాంబ మల్లికార్జున స్వామి దేవస్థానం (శ్రీశైలం)',
        'సాక్షి గణపతి & హటకేశ్వర ఆలయం',
        'శ్రీశైలం డ్యామ్ & పాతాళ గంగ',
        'మహానంది ఆలయం & పుష్కరిణి',
        'యాగంటి ఉమామహేశ్వర స్వామి ఆలయం',
      ],
      hi: [
        'श्री भ्रमरांबा मल्लिकार्जुन स्वामी मंदिर (श्रीशैलम)',
        'साक्षी गणपति एवं हटकेश्वर मंदिर',
        'श्रीशैलम बांध एवं पाताल गंगा',
        'महानंदी शिव मंदिर एवं पवित्र कुंड',
        'यागंती उमा महेश्वर स्वामी मंदिर',
      ],
    },
    included: {
      en: [
        '12+1 Seater AC Force Tempo Traveller with LED TV',
        'Seasoned Nallamala ghat-road chauffeur',
        'Pickup from Railway Station, Bus Stand, or anywhere in Ongole',
        'Transparent per-km rate — no hidden app fees',
        'Luggage carrier & privacy window curtains',
      ],
      te: [
        '12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్ (టీవీతో)',
        'అనుభవజ్ఞులైన నల్లమల ఘాట్-రోడ్ డ్రైవర్',
        'రైల్వే స్టేషన్, బస్‌స్టాండ్ లేదా ఒంగోలులో ఎక్కడి నుండైనా పికప్',
        'స్పష్టమైన కిలోమీటర్ ధర — దాచిన ఛార్జీలు లేవు',
        'లగేజ్ క్యారియర్ & విండో కర్టన్లు',
      ],
      hi: [
        '12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर (एलईडी टीवी सहित)',
        'अनुभवी नल्लमला घाट-रोड ड्राइवर',
        'रेलवे स्टेशन, बस-स्टैंड या ओंगोल में कहीं से भी पिकअप',
        'स्पष्ट प्रति-किमी किराया — कोई छिपा चार्ज नहीं',
        'लगेज कैरियर व प्राइवेसी पर्दे',
      ],
    },
    waText: {
      en: 'Hello Sri Sai Travels, I want a quote for Ongole to Srisailam, Mahanandi & Yaganti Tempo Traveller.',
      te: 'నమస్కారం శ్రీ సాయి ట్రావెల్స్, ఒంగోలు నుండి శ్రీశైలం, మహానంది & యాగంటి టెంపో ట్రావెలర్ ధర కావాలి.',
      hi: 'नमस्ते श्री साईं ट्रैवल्स, मुझे ओंगोल से श्रीशैलम, महानंदी और यागंती टेम्पो ट्रैवलर का किराया जानना है।',
    },
    navLabel: {
      en: 'Srisailam Tempo',
      te: 'శ్రీశైలం టెంపో',
      hi: 'श्रीशैलम टेम्पो',
    },
  },
  {
    slug: 'tirupati-tempo-traveller-ongole',
    image: '/images/dest-tirupati.webp',
    distance: {
      en: '~260 KM (one-way)',
      te: '~260 కి.మీ (ఒక వైపు)',
      hi: '~260 किमी (एक तरफ)',
    },
    duration: {
      en: '1 – 2 Days',
      te: '1 – 2 రోజులు',
      hi: '1 – 2 दिन',
    },
    vehicles: {
      en: '12+1 Seater AC Tempo · AC Cars',
      te: '12+1 సీటర్ ఏసీ టెంపో · ఏసీ కార్లు',
      hi: '12+1 सीटर एसी टेम्पो · एसी कारें',
    },
    seoTitle: {
      en: 'Ongole to Tirupati Tempo & Car | Sri Sai Travels',
      te: 'ఒంగోలు నుండి తిరుపతి టెంపో & కారు | శ్రీ సాయి ట్రావెల్స్',
      hi: 'ओंगोल से तिरुपति टेम्पो व कार | श्री साईं ट्रैवल्स',
    },
    seoDescription: {
      en: 'Overnight 12+1 Seater AC Tempo Traveller and cars from Ongole to Tirumala Tirupati & Kanipakam. Call +91 94925 49639.',
      te: 'ఒంగోలు నుండి తిరుమల తిరుపతి & కాణిపాకం కోసం 12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్ & కార్లు. +91 94925 49639.',
      hi: 'ओंगोल से तिरुमला तिरुपति व काणिपाकम के लिए रात्रि 12+1 सीटर एसी टेम्पो व कार सेवा। +91 94925 49639।',
    },
    eyebrow: {
      en: 'Family Darshan Special',
      te: 'కుటుంబ దర్శనం ప్రత్యేక సేవ',
      hi: 'फैमिली दर्शन स्पेशल',
    },
    title: {
      en: 'Ongole to Tirumala Tirupati & Kanipakam Tempo Traveller',
      te: 'ఒంగోలు నుండి తిరుమల తిరుపతి & కాణిపాకం టెంపో ట్రావెలర్',
      hi: 'ओंगोल से तिरुमला तिरुपति और काणिपाकम टेम्पो ट्रैवलर',
    },
    summary: {
      en: 'Depart comfortably overnight from Ongole and reach Tirupati refreshed for morning darshan. Flexible waiting times for families, senior citizens, and extended groups in chilled AC Tempo Travellers and cars.',
      te: 'ఒంగోలు నుండి రాత్రి హాయిగా బయలుదేరి ఉదయం తిరుపతి దర్శనం చేసుకోండి. పెద్దలు మరియు కుటుంబాల కోసం సౌకర్యవంతమైన ఏసీ టెంపో & కారు సేవలు.',
      hi: 'ओंगोल से आरामदायक रात्रि प्रस्थान करें और सुबह तिरुपति दर्शन के लिए पहुँचें। परिवारों व बुजुर्गों के लिए एसी टेम्पो व कार सेवा।',
    },
    stopsTitle: {
      en: 'Key Darshan Stops',
      te: 'ప్రధాన దర్శన స్థలాలు',
      hi: 'प्रमुख दर्शन स्थान',
    },
    stops: {
      en: [
        'Sri Venkateswara Swamy Temple (Tirumala Seven Hills)',
        'Sri Padmavathi Ammavari Temple (Tiruchanur)',
        'Sri Govindaraja Swamy & Kapila Theertham',
        'Optional Add-On: Kanipakam Varasiddhi Vinayaka',
        'Optional Add-On: Srikalahasti Rahu-Ketu Temple',
      ],
      te: [
        'శ్రీ వేంకటేశ్వర స్వామి ఆలయం (తిరుమల)',
        'శ్రీ పద్మావతి అమ్మవారి ఆలయం (తిరుచానూరు)',
        'శ్రీ గోవిందరాజ స్వామి & కపిల తీర్థం',
        'ఐచ్ఛికం: కాణిపాకం వరసిద్ధి వినాయక ఆలయం',
        'ఐచ్ఛికం: శ్రీకాళహస్తి ఆలయం',
      ],
      hi: [
        'श्री वेंकटेश्वर स्वामी मंदिर (तिरुमला)',
        'श्री पद्मावती अम्मावारी मंदिर (तिरुचनूर)',
        'श्री गोविंदराज स्वामी एवं कपिल तीर्थम',
        'वैकल्पिक: काणिपाकम वरसिद्धि विनायक मंदिर',
        'वैकल्पिक: श्रीकालहस्ती मंदिर',
      ],
    },
    included: {
      en: [
        'Overnight chilled AC cabin with reclining seats',
        'Senior-citizen friendly easy boarding step',
        'Flexible darshan wait timings without rush',
        'Direct booking with Vasu & team in Ongole',
        'Clean sanitized interiors before every trip',
      ],
      te: [
        'రిక్లైనింగ్ సీట్లతో చల్లని ఏసీ క్యాబిన్',
        'పెద్దలకు సులభమైన ఎంట్రీ స్టెప్',
        'తొందర లేకుండా దర్శన సమయానికి అనుగుణంగా వేచి ఉండటం',
        'ఒంగోలులో వాసు గారితో నేరుగా బుకింగ్',
        'ప్రతి ట్రిప్ ముందు శుభ్రపరిచిన వాహనం',
      ],
      hi: [
        'रिक्लाइनिंग सीटों वाला ठंडा एसी केबिन',
        'बुजुर्गों के लिए आसान चढ़ने-उतरने की व्यवस्था',
        'बिना जल्दबाजी के दर्शन के समय तक प्रतीक्षा',
        'ओंगोल में वासु जी से सीधी बुकिंग',
        'हर ट्रिप से पहले सैनिटाइज्ड गाड़ी',
      ],
    },
    waText: {
      en: 'Hello Sri Sai Travels, I want a quote for Ongole to Tirupati Tempo Traveller / Car.',
      te: 'నమస్కారం శ్రీ సాయి ట్రావెల్స్, ఒంగోలు నుండి తిరుపతి టెంపో / కారు ధర కావాలి.',
      hi: 'नमस्ते श्री साईं ट्रैवल्स, मुझे ओंगोल से तिरुपति टेम्पो / कार का किराया जानना है।',
    },
    navLabel: {
      en: 'Tirupati Tempo',
      te: 'తిరుపతి టెంపో',
      hi: 'तिरुपति टेम्पो',
    },
  },
  {
    slug: 'vijayawada-hyderabad-car-tempo-ongole',
    image: '/images/dest-vijayawada.webp',
    distance: {
      en: '~145 KM (VJA) / ~335 KM (HYD)',
      te: '~145 కి.మీ (విజయవాడ) / ~335 కి.మీ (హైదరాబాద్)',
      hi: '~145 किमी (विजयवाड़ा) / ~335 किमी (हैदराबाद)',
    },
    duration: {
      en: 'Same-Day / 1 – 3 Days',
      te: 'ఒకే రోజు / 1 – 3 రోజులు',
      hi: 'उसी दिन / 1 – 3 दिन',
    },
    vehicles: {
      en: 'AC Cars (Innova · Ertiga · Etios) & Tempo',
      te: 'ఏసీ కార్లు (ఇన్నోవా · ఎర్టిగా · ఇటియోస్) & టెంపో',
      hi: 'एसी कारें (इनोवा · अर्टिगा · इटियोस) व टेम्पो',
    },
    seoTitle: {
      en: 'Ongole to Vijayawada & HYD Car | Sri Sai Travels',
      te: 'ఒంగోలు నుండి విజయవాడ & హైదరాబాద్ కారు | శ్రీ సాయి ట్రావెల్స్',
      hi: 'ओंगोल से विजयवाड़ा व हैदराबाद कार | श्री साईं ट्रैवल्स',
    },
    seoDescription: {
      en: '24/7 AC cars & Tempo Travellers from Ongole to Vijayawada, Gannavaram Airport, Hyderabad & RGIA. Call +91 94925 49639.',
      te: 'ఒంగోలు నుండి విజయవాడ, గన్నవరం ఎయిర్‌పోర్ట్, హైదరాబాద్ & శంషాబాద్ ఎయిర్‌పోర్ట్ 24/7 ఏసీ కార్లు & టెంపోలు. +91 94925 49639.',
      hi: 'ओंगोल से विजयवाड़ा, गन्नवरम एयरपोर्ट, हैदराबाद व शमशाबाद एयरपोर्ट 24/7 एसी कारें व टेम्पो। +91 94925 49639।',
    },
    eyebrow: {
      en: 'Airport, Temple & Business',
      te: 'ఎయిర్‌పోర్ట్, ఆలయం & బిజినెస్',
      hi: 'एयरपोर्ट, मंदिर व बिजनेस',
    },
    title: {
      en: 'Ongole to Vijayawada, Hyderabad & Airport Pickup/Drop',
      te: 'ఒంగోలు నుండి విజయవాడ & హైదరాబాద్ కారు & టెంపో సేవలు',
      hi: 'ओंगोल से विजयवाड़ा और हैदराबाद कार व टेम्पो सेवा',
    },
    summary: {
      en: 'Punctual 24/7 airport drops, same-day Kanaka Durga Temple returns, and smooth Hyderabad city or RGIA Shamshabad transfers in spotless Innova Crysta, Ertiga, Etios, and 12+1 seater Tempo Travellers.',
      te: 'విజయవాడ దుర్గమ్మ గుడి దర్శనం, గన్నవరం & శంషాబాద్ ఎయిర్‌పోర్ట్ డ్రాప్/పికప్ మరియు హైదరాబాద్ బిజినెస్ ట్రిప్స్ కోసం 24/7 అందుబాటులో ఉంటాము.',
      hi: 'विजयवाड़ा कनकदुर्गा दर्शन, गन्नवरम व शमशाबाद एयरपोर्ट ड्रॉप/पिकअप और हैदराबाद यात्रा के लिए 24/7 उपलब्ध कार व टेम्पो सेवा।',
    },
    stopsTitle: {
      en: 'Popular Drop & Tour Points',
      te: 'ప్రధాన గమ్యాలు',
      hi: 'प्रमुख गंतव्य',
    },
    stops: {
      en: [
        'Kanaka Durga Temple & Prakasam Barrage (Vijayawada)',
        'Vijayawada (Gannavaram) Airport 24/7 Pickup & Drop',
        'Amaravati Temple & Mangalagiri',
        'Hyderabad Shamshabad (RGIA) Airport Transfers',
        'Charminar, Ramoji Film City, Yadadri & Corporate Visits',
      ],
      te: [
        'కనకదుర్గమ్మ ఆలయం & ప్రకాశం బ్యారేజ్ (విజయవాడ)',
        'గన్నవరం ఎయిర్‌పోర్ట్ 24/7 పికప్ & డ్రాప్',
        'అమరావతి & మంగళగిరి ఆలయాలు',
        'హైదరాబాద్ శంషాబాద్ ఎయిర్‌పోర్ట్ ట్రాన్స్‌ఫర్లు',
        'చార్మినార్, రామోజీ ఫిల్మ్ సిటీ & యాదాద్రి',
      ],
      hi: [
        'कनकदुर्गा मंदिर व प्रकाशम बैराज (विजयवाड़ा)',
        'गन्नवरम एयरपोर्ट 24/7 पिकअप व ड्रॉप',
        'अमरावती व मंगलगिरी दर्शन',
        'हैदराबाद शमशाबाद एयरपोर्ट ट्रांसफर',
        'चारमीनार, रामोजी फिल्म सिटी व यादाद्री',
      ],
    },
    included: {
      en: [
        'Early-morning 4 AM airport drop reliability',
        'Flight & train delay friendly pickup wait',
        'Innova Crysta, Ertiga, Etios & 12+1 Seater Tempo',
        'Fast Ongole Railway Station & Bus-Stand dispatch',
        'Clear fixed or per-km billing upfront',
      ],
      te: [
        'తెల్లవారుజామున 4 గంటల ఎయిర్‌పోర్ట్ డ్రాప్ సమయపాలన',
        'ఫ్లైట్/ట్రైన్ ఆలస్యమైనా వెయిటింగ్ సదుపాయం',
        'ఇన్నోవా క్రిస్టా, ఎర్టిగా, ఇటియోస్ & టెంపో',
        'ఒంగోలు రైల్వే స్టేషన్ & బస్‌స్టాండ్ నుండి తక్షణ సేవ',
        'ముందే నిర్ణయించిన స్పష్టమైన రేటు',
      ],
      hi: [
        'सुबह 4 बजे एयरपोर्ट ड्रॉप की समय पर सेवा',
        'फ्लाइट/ट्रेन देरी होने पर सुविधाजनक वेटिंग',
        'इनोवा क्रिस्टा, अर्टिगा, इटियोस व 12+1 सीटर टेम्पो',
        'ओंगोल रेलवे स्टेशन व बस-स्टैंड से तुरंत पिकअप',
        'पहले से तय स्पष्ट किराया',
      ],
    },
    waText: {
      en: 'Hello Sri Sai Travels, I need a Car / Tempo for Vijayawada or Hyderabad.',
      te: 'నమస్కారం శ్రీ సాయి ట్రావెల్స్, విజయవాడ లేదా హైదరాబాద్ కోసం కారు / టెంపో కావాలి.',
      hi: 'नमस्ते श्री साईं ट्रैवल्स, मुझे विजयवाड़ा या हैदराबाद के लिए कार / टेम्पो चाहिए।',
    },
    navLabel: {
      en: 'Vijayawada & HYD',
      te: 'విజయవాడ & హైదరాబాద్',
      hi: 'विजयवाड़ा व हैदराबाद',
    },
  },
  {
    slug: 'all-india-tempo-traveller-ongole',
    image: '/images/dest-arunachalam.webp',
    distance: {
      en: 'Interstate All-India Permits',
      te: 'అంతర్రాష్ట్ర ఆల్-ఇండియా పర్మిట్లు',
      hi: 'इंटरस्टेट ऑल-इंडिया परमिट',
    },
    duration: {
      en: '3 – 10+ Days',
      te: '3 – 10+ రోజులు',
      hi: '3 – 10+ दिन',
    },
    vehicles: {
      en: '12+1 Seater AC Force Tempo Traveller',
      te: '12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్',
      hi: '12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर',
    },
    seoTitle: {
      en: 'All-India Tempo Tours from Ongole | Sri Sai Travels',
      te: 'ఒంగోలు నుండి ఆల్-ఇండియా టెంపో టూర్లు | శ్రీ సాయి ట్రావెల్స్',
      hi: 'ओंगोल से ऑल-इंडिया टेम्पो टूर | श्री साईं ट्रैवल्स',
    },
    seoDescription: {
      en: 'All-India 12+1 AC Tempo Traveller tours from Ongole to Arunachalam, Kerala, Shirdi & Varanasi. Call +91 94925 49639.',
      te: 'ఒంగోలు నుండి అరుణాచలం, కేరళ, షిర్డీ & వారణాసి కోసం ఆల్-ఇండియా 12+1 ఏసీ టెంపో ట్రావెలర్ టూర్లు. +91 94925 49639.',
      hi: 'ओंगोल से अरुणाचलम, केरल, शिरडी व वाराणसी के लिए ऑल-इंडिया 12+1 एसी टेम्पो टूर। +91 94925 49639।',
    },
    eyebrow: {
      en: 'Custom Multi-State Tours',
      te: 'కస్టమ్ ఆల్-ఇండియా టూర్లు',
      hi: 'कस्टम ऑल-इंडिया टूर',
    },
    title: {
      en: 'All-India Tempo Traveller Packages from Ongole',
      te: 'ఒంగోలు నుండి ఆల్-ఇండియా టెంపో ట్రావెలర్ ప్యాకేజీలు',
      hi: 'ओंगोल से ऑल-इंडिया टेम्पो ट्रैवलर पैकेज',
    },
    summary: {
      en: 'Planning a South India temple yatra, Arunachalam Girivalam, Shirdi pilgrimage, or Kerala family holiday? Our Force Tempo Travellers carry valid All-India permits for seamless interstate travel from Ongole.',
      te: 'అరుణాచలం గిరిప్రదక్షిణ, షిర్డీ యాత్ర, కేరళ ఫ్యామిలీ హాలిడే లేదా కాశీ యాత్ర కోసం ఆల్-ఇండియా పర్మిట్‌తో సౌకర్యవంతమైన టెంపో ట్రావెలర్లు.',
      hi: 'अरुणाचलम गिरिवलम, शिरडी तीर्थ, केरल फैमिली हॉलिडे या वाराणसी यात्रा के लिए ऑल-इंडिया परमिट वाली आरामदायक टेम्पो ट्रैवलर।',
    },
    stopsTitle: {
      en: 'Popular All-India Circuits',
      te: 'ప్రసిద్ధ ఆల్-ఇండియా మార్గాలు',
      hi: 'प्रमुख ऑल-इंडिया सर्किट',
    },
    stops: {
      en: [
        'Arunachalam, Kanchipuram & Golden Temple Vellore',
        'Madurai, Rameswaram & Kanyakumari Circuit',
        'Kerala — Kochi, Munnar, Thekkady & Alleppey',
        'Shirdi, Nashik, Trimbakeshwar & Ellora',
        'Varanasi, Ayodhya, Prayagraj & Custom Family Tours',
      ],
      te: [
        'అరుణాచలం, కాంచీపురం & వెల్లూరు గోల్డెన్ టెంపుల్',
        'మధురై, రామేశ్వరం & కన్యాకుమారి యాత్ర',
        'కేరళ — కొచ్చి, మున్నార్, తెక్కడి & అలెప్పీ',
        'షిర్డీ, నాసిక్ & త్రయంబకేశ్వర్ యాత్ర',
        'వారణాసి, అయోధ్య, ప్రయాగ్‌రాజ్ & కస్టమ్ టూర్లు',
      ],
      hi: [
        'अरुणाचलम, कांचीपुरम व वेल्लोर गोल्डन टेम्पल',
        'मदुरै, रामेश्वरम व कन्याकुमारी सर्किट',
        'केरल — कोच्चि, मुन्नार, थेक्कडी व अल्लेप्पी',
        'शिरडी, नासिक व त्र्यंबकेश्वर यात्रा',
        'वाराणसी, अयोध्या, प्रयागराज व कस्टम टूर',
      ],
    },
    included: {
      en: [
        'Valid All-India tourist permit & highway insurance',
        'Spacious overhead luggage rack for long trips',
        'LED TV, audio & charging access for family comfort',
        'Experienced interstate drivers with safe rest cycles',
        'Custom day-by-day itinerary planning directly with Vasu',
      ],
      te: [
        'ఆల్-ఇండియా టూరిస్ట్ పర్మిట్ & హైవే ఇన్సూరెన్స్',
        'దూర ప్రయాణాలకు పెద్ద లగేజ్ క్యారియర్',
        'ఎల్‌ఈడీ టీవీ, మ్యూజిక్ & ఛార్జింగ్ సదుపాయం',
        'సురక్షితమైన డ్రైవింగ్ అనుభవం ఉన్న డ్రైవర్లు',
        'వాసు గారితో నేరుగా కస్టమ్ టూర్ ప్లానింగ్',
      ],
      hi: [
        'मान्य ऑल-इंडिया टूरिस्ट परमिट व हाईवे बीमा',
        'लंबी यात्राओं के लिए बड़ा लगेज कैरियर',
        'एलईडी टीवी, म्यूजिक व चार्जिंग सुविधा',
        'सुरक्षित अनुभवी इंटरस्टेट ड्राइवर',
        'वासु जी के साथ सीधी कस्टम यात्रा योजना',
      ],
    },
    waText: {
      en: 'Hello Sri Sai Travels, I want to plan an All-India Tempo Traveller tour from Ongole.',
      te: 'నమస్కారం శ్రీ సాయి ట్రావెల్స్, ఒంగోలు నుండి ఆల్-ఇండియా టెంపో టూర్ ప్లాన్ చేయాలి.',
      hi: 'नमस्ते श्री साईं ट्रैवल्स, मुझे ओंगोल से ऑल-इंडिया टेम्पो टूर प्लान करना है।',
    },
    navLabel: {
      en: 'All-India Tours',
      te: 'ఆల్-ఇండియా టూర్లు',
      hi: 'ऑल-इंडिया टूर',
    },
  },
];
