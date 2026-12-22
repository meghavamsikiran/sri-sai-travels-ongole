import type { Lang } from './translations';

export interface TrustCardCopy {
  tag: string;
  title: string;
  desc: string;
  meta: string;
}

export const TRUST_CARDS: Record<Lang, TrustCardCopy[]> = {
  en: [
    {
      tag: 'Pilgrimage',
      title: 'Srisailam, Mahanandi & Yaganti Specialists',
      desc: 'Frequent family departures through Nallamala ghat roads with experienced, patient drivers who understand temple timings and elder comfort.',
      meta: '12 · 14 · 17-Seater AC Tempo',
    },
    {
      tag: 'Punctuality',
      title: '24/7 Airport & Ongole Station Dispatch',
      desc: 'From 4 AM Vijayawada & Hyderabad airport drops to late-night Ongole railway pickups, our cars and vans arrive ahead of schedule.',
      meta: 'Innova Crysta · Ertiga · Etios',
    },
    {
      tag: 'Transparency',
      title: 'Direct Owner Rates, Zero Hidden Apps',
      desc: 'Talk directly to Vasu & team in Ongole. Clear per-km quotes confirmed on call or WhatsApp before your journey begins.',
      meta: 'Cash · UPI · Bank Transfer',
    },
  ],
  te: [
    {
      tag: 'పుణ్యక్షేత్రాలు',
      title: 'శ్రీశైలం, మహానంది & యాగంటి నిపుణులు',
      desc: 'నల్లమల ఘాట్ రోడ్ అనుభవం, ఆలయ దర్శన సమయాలపై అవగాహన ఉన్న మర్యాదగల డ్రైవర్లతో పెద్దలకు మరియు కుటుంబాలకు సురక్షిత ప్రయాణం.',
      meta: '12 · 14 · 17-సీటర్ ఏసీ టెంపో',
    },
    {
      tag: 'సమయపాలన',
      title: '24/7 ఎయిర్‌పోర్ట్ & రైల్వే స్టేషన్ పికప్',
      desc: 'తెల్లవారుజామున 4 గంటల విజయవాడ/హైదరాబాద్ ఎయిర్‌పోర్ట్ డ్రాప్ నుండి రాత్రి ఒంగోలు స్టేషన్ పికప్ వరకు సమయానికి వాహనం సిద్ధం.',
      meta: 'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్',
    },
    {
      tag: 'స్పష్టమైన ధర',
      title: 'నేరుగా ఓనర్ బుకింగ్, దాచిన ఛార్జీలు లేవు',
      desc: 'మధ్యవర్తి యాప్‌లు లేకుండా ఒంగోలులో వాసు గారు & బృందంతో నేరుగా మాట్లాడి కిలోమీటర్ రేటు ముందే నిర్ధారించుకోండి.',
      meta: 'నగదు · యూపీఐ · బ్యాంక్ ట్రాన్స్‌ఫర్',
    },
  ],
  hi: [
    {
      tag: 'तीर्थयात्रा',
      title: 'श्रीशैलम, महानंदी और यागंती विशेषज्ञ',
      desc: 'नल्लमला घाट-रोड अनुभव और मंदिर दर्शन समय की पूरी जानकारी वाले विनम्र ड्राइवरों के साथ परिवार और बुजुर्गों की सुरक्षित यात्रा।',
      meta: '12 · 14 · 17-सीटर एसी टेम्पो',
    },
    {
      tag: 'समय की पाबंदी',
      title: '24/7 एयरपोर्ट व ओंगोल स्टेशन पिकअप',
      desc: 'सुबह 4 बजे विजयवाड़ा/हैदराबाद एयरपोर्ट ड्रॉप हो या रात को ओंगोल रेलवे स्टेशन पिकअप — गाड़ी समय से पहले पहुँचती है।',
      meta: 'इनोवा क्रिस्टा · अर्टिगा · इटियोस',
    },
    {
      tag: 'सही किराया',
      title: 'सीधे मालिक से बुकिंग, कोई छिपा चार्ज नहीं',
      desc: 'बिना किसी बीच वाले ऐप के सीधे ओंगोल में वासु जी और टीम से बात करके कॉल या व्हाट्सएप पर सही रेट पहले तय करें।',
      meta: 'कैश · यूपीआई · बैंक ट्रांसफर',
    },
  ],
};

export const MOMENT_TRANSLATIONS: Record<
  Lang,
  Record<string, { title: string; subtitle: string; highlights: string[] }>
> = {
  en: {
    'moment-van-ghat': {
      title: 'Force Traveller on Nallamala Ghat Road',
      subtitle: 'AP16 TQ 1010 · Srisailam Highway',
      highlights: ['17-Seater AC Force Traveller', 'Ghat-Road Experienced Driver', 'All-India Permit'],
    },
    'moment-van-front': {
      title: 'Sri Sai Travels Flagship Coach',
      subtitle: 'Signature White AC Tempo Traveller',
      highlights: ['Chilled Roof AC', 'Push-Back Leatherette Seats', 'LED TV & Audio'],
    },
    'moment-owner': {
      title: 'Vasu & Sri Sai Travels Team',
      subtitle: 'Direct Owner Service · Ongole',
      highlights: ['30+ Years in Ongole', 'Zero Middlemen', 'Family-Safe Journeys'],
    },
    'moment-cabin': {
      title: 'Luxury Two-Tone AC Cabin',
      subtitle: 'Cognac & Cream Reclining Seating',
      highlights: ['Spotless Sanitized Interior', 'Privacy Window Curtains', 'Overhead Baggage Racks'],
    },
    'moment-highway-dusk': {
      title: 'Dawn & Dusk Temple Departures',
      subtitle: '24/7 Ongole Outstation Dispatch',
      highlights: ['Punctual Early-Morning Starts', 'Safe Night Highway Drivers'],
    },
  },
  te: {
    'moment-van-ghat': {
      title: 'నల్లమల ఘాట్ రోడ్‌లో ఫోర్స్ ట్రావెలర్',
      subtitle: 'AP16 TQ 1010 · శ్రీశైలం మార్గం',
      highlights: ['17-సీటర్ ఏసీ ఫోర్స్ ట్రావెలర్', 'ఘాట్-రోడ్ అనుభవజ్ఞులైన డ్రైవర్', 'ఆల్-ఇండియా పర్మిట్'],
    },
    'moment-van-front': {
      title: 'శ్రీ సాయి ట్రావెల్స్ ప్రధాన కోచ్',
      subtitle: 'శుభ్రమైన ఏసీ టెంపో ట్రావెలర్',
      highlights: ['చల్లని రూఫ్ ఏసీ', 'పుష్-బ్యాక్ సీట్లు', 'ఎల్‌ఈడీ టీవీ & మ్యూజిక్'],
    },
    'moment-owner': {
      title: 'వాసు గారు & శ్రీ సాయి ట్రావెల్స్ బృందం',
      subtitle: 'నేరుగా ఓనర్ సేవ · ఒంగోలు',
      highlights: ['ఒంగోలులో 30+ ఏళ్ల సేవ', 'మధ్యవర్తులు లేరు', 'కుటుంబ సురక్షిత ప్రయాణం'],
    },
    'moment-cabin': {
      title: 'లగ్జరీ టూ-టోన్ ఏసీ క్యాబిన్',
      subtitle: 'సౌకర్యవంతమైన రిక్లైనింగ్ సీట్లు',
      highlights: ['శుభ్రపరచిన ఇంటీరియర్', 'ప్రైవసీ విండో కర్టన్లు', 'లగేజ్ ర్యాక్ సదుపాయం'],
    },
    'moment-highway-dusk': {
      title: 'ఉదయం & రాత్రి ఆలయ ప్రయాణాలు',
      subtitle: '24/7 ఒంగోలు ఔట్‌స్టేషన్ సేవ',
      highlights: ['సమయానికి ఉదయం ప్రారంభం', 'సురక్షిత రాత్రి డ్రైవింగ్'],
    },
  },
  hi: {
    'moment-van-ghat': {
      title: 'नल्लमला घाट रोड पर फोर्स ट्रैवलर',
      subtitle: 'AP16 TQ 1010 · श्रीशैलम हाईवे',
      highlights: ['17-सीटर एसी फोर्स ट्रैवलर', 'अनुभवी घाट-रोड ड्राइवर', 'ऑल-इंडिया परमिट'],
    },
    'moment-van-front': {
      title: 'श्री साईं ट्रैवल्स प्रमुख कोच',
      subtitle: 'साफ-सुथरा एसी टेम्पो ट्रैवलर',
      highlights: ['कूल रूफ एसी', 'पुश-बैक सीटें', 'एलईडी टीवी व म्यूजिक'],
    },
    'moment-owner': {
      title: 'वासु जी और श्री साईं ट्रैवल्स टीम',
      subtitle: 'सीधे मालिक सेवा · ओंगोल',
      highlights: ['ओंगोल में 30+ वर्षों की सेवा', 'कोई बिचौलिया नहीं', 'परिवार सुरक्षित यात्रा'],
    },
    'moment-cabin': {
      title: 'लक्ज़री टू-टोन एसी केबिन',
      subtitle: 'आरामदायक रिक्लाइनिंग सीटें',
      highlights: ['सैनिटाइज्ड इंटीरियर', 'प्राइवेसी पर्दे', 'लगेज रैक सुविधा'],
    },
    'moment-highway-dusk': {
      title: 'सुबह और शाम मंदिर प्रस्थान',
      subtitle: '24/7 ओंगोल आउटस्टेशन सेवा',
      highlights: ['समय पर सुबह प्रस्थान', 'सुरक्षित रात ड्राइविंग'],
    },
  },
};

export const GOOGLE_LIVE_COPY: Record<Lang, { badge: string; title: string; desc: string; cta: string; phoneLabel: string }> = {
  en: {
    badge: 'Live Reviews on Google Maps',
    title: 'Real Feedback From Real Ongole Travellers',
    desc: 'We never display invented testimonials. Read our verified Google Maps reviews directly — or share your own trip experience in 30 seconds.',
    cta: 'Read & Post on Google',
    phoneLabel: 'Direct Booking Desk',
  },
  te: {
    badge: 'గూగుల్ మ్యాప్స్‌లో అసలైన రివ్యూస్',
    title: 'ఒంగోలు ప్రయాణికుల నిజమైన అభిప్రాయాలు',
    desc: 'మా వెబ్‌సైట్‌లో కల్పిత రివ్యూస్ పెట్టము. నేరుగా గూగుల్ మ్యాప్స్‌లో మా నిజమైన కస్టమర్ రివ్యూస్ చదవండి లేదా మీ అనుభవాన్ని పంచుకోండి.',
    cta: 'గూగుల్‌లో రివ్యూస్ చూడండి',
    phoneLabel: 'నేరుగా బుకింగ్ నంబర్',
  },
  hi: {
    badge: 'गूगल मैप्स पर असली रिव्यू',
    title: 'ओंगोल यात्रियों की सच्ची राय',
    desc: 'हम वेबसाइट पर नकली रिव्यू नहीं दिखाते। सीधे गूगल मैप्स पर हमारे असली ग्राहक रिव्यू पढ़ें या अपना अनुभव साझा करें।',
    cta: 'गूगल पर रिव्यू देखें',
    phoneLabel: 'सीधा बुकिंग नंबर',
  },
};
