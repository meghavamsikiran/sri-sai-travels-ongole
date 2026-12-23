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
      meta: '12+1 Seater AC Tempo',
    },
    {
      tag: 'Punctuality',
      title: '24/7 Airport Pickup & Drop',
      desc: 'From 4 AM Vijayawada, Hyderabad (RGIA) & Bengaluru (BLR) airport drops to late-night arrivals, our cars and vans arrive ahead of schedule.',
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
      meta: '12+1-సీటర్ ఏసీ టెంపో',
    },
    {
      tag: 'సమయపాలన',
      title: '24/7 ఎయిర్‌పోర్ట్ పికప్ & డ్రాప్',
      desc: 'తెల్లవారుజామున 4 గంటల విజయవాడ, హైదరాబాద్ (RGIA) & బెంగళూరు (BLR) ఎయిర్‌పోర్ట్ డ్రాప్/పికప్ కోసం వాహనం సమయానికి సిద్ధం.',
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
      meta: '12+1-सीटर एसी टेम्पो',
    },
    {
      tag: 'समय की पाबंदी',
      title: '24/7 एयरपोर्ट पिकअप व ड्रॉप',
      desc: 'सुबह 4 बजे विजयवाड़ा, हैदराबाद (RGIA) और बेंगलुरु (BLR) एयरपोर्ट ड्रॉप/पिकअप के लिए गाड़ी समय से पहले पहुँचती है।',
      meta: 'इनोवा क्रिस्टा · अर्टिगा · इटियोस',
    },
    {
      tag: 'सही किराया',
      title: 'सीधे मालिक से बुकिंग, कोई छिपा चार्ज नहीं',
      desc: 'बिना किसी बीच वाले ऐप के सीधे ओंगोल में वासु जी और टीम से बात करके कॉल या व्हाट्सएप पर सही रेट पहले तय करें।',
      meta: 'कैश · यूपीआई · बैंक ट्रांसफर',
    },
  ],
  ta: [
    {
      tag: 'புனித யாத்திரை',
      title: 'ஸ்ரீசைலம், மகாநந்தி & யாகந்தி நிபுணர்கள்',
      desc: 'நல்லமலை மலைப்பாதை அனுபவமும் கோவில் தரிசன நேர அறிவும் கொண்ட ஓட்டுநர்களுடன் குடும்பம் மற்றும் மூத்தோருக்கு பாதுகாப்பான பயணம்.',
      meta: '12+1 சீட்டர் ஏசி டெம்போ',
    },
    {
      tag: 'நேரக் கட்டுப்பாடு',
      title: '24/7 விமான நிலைய பிக்கப் & டிராப்',
      desc: 'அதிகாலை 4 மணி விஜயவாடா, ஹைதராபாத் (RGIA) மற்றும் பெங்களூரு (BLR) விமான நிலைய சேவைகள் நேரத்திற்கு முன்பே தயார்.',
      meta: 'இன்னோவா கிரிஸ்டா · எர்டிகா · எட்டியோஸ்',
    },
    {
      tag: 'வெளிப்படையான கட்டணம்',
      title: 'நேரடி உரிமையாளர் முன்பதிவு',
      desc: 'இடைத்தரகர்கள் இன்றி ஓங்கோலில் வாசு அவர்களிடம் நேரடியாக பேசி தெளிவான கட்டணத்தை முன்பே உறுதிப்படுத்தலாம்.',
      meta: 'பணம் · யுபிஐ · வங்கிப் பரிமாற்றம்',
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
      highlights: ['12+1 Seater AC Force Traveller', 'Ghat-Road Experienced Driver', 'All-India Permit'],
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
      highlights: ['12+1 సీటర్ ఏసీ ఫోర్స్ ట్రావెలర్', 'ఘాట్-రోడ్ అనుభవజ్ఞులైన డ్రైవర్', 'ఆల్-ఇండియా పర్మిట్'],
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
      highlights: ['12+1 सीटर एसी फोर्स ट्रैवलर', 'अनुभवी घाट-रोड ड्राइवर', 'ऑल-इंडिया परमिट'],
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
  ta: {
    'moment-van-ghat': {
      title: 'நல்லமலை மலைப்பாதையில் போர்ஸ் டிராவலர்',
      subtitle: 'AP16 TQ 1010 · ஸ்ரீசைலம் நெடுஞ்சாலை',
      highlights: ['12+1 சீட்டர் ஏசி போர்ஸ் டிராவலர்', 'மலைப்பாதை அனுபவ ஓட்டுநர்', 'ஆல்-இந்தியா பர்மிட்'],
    },
    'moment-van-front': {
      title: 'ஸ்ரீ சாய் டிராவல்ஸ் முதன்மை வேன்',
      subtitle: 'சுத்தமான ஏசி டெம்போ டிராவலர்',
      highlights: ['கூல் ரூஃப் ஏசி', 'புஷ்-பேக் இருக்கைகள்', 'எல்இடி டிவி & ஆடியோ'],
    },
    'moment-owner': {
      title: 'வாசு & ஸ்ரீ சாய் டிராவல்ஸ் குழு',
      subtitle: 'நேரடி உரிமையாளர் சேவை · ஓங்கோல்',
      highlights: ['ஓங்கோலில் 30+ ஆண்டுகள்', 'இடைத்தரகர்கள் இல்லை', 'பாதுகாப்பான குடும்பப் பயணம்'],
    },
    'moment-cabin': {
      title: 'சொகுசு டூ-டோன் ஏசி கேபின்',
      subtitle: 'சாய்வு இருக்கை வசதி',
      highlights: ['சுத்தப்படுத்தப்பட்ட உட்புறம்', 'திரைச்சீலைகள்', 'லக்கேஜ் ரேக்'],
    },
    'moment-highway-dusk': {
      title: 'காலை & மாலை கோவில் புறப்பாடு',
      subtitle: '24/7 ஓங்கோல் அவுட்ஸ்டேஷன் சேவை',
      highlights: ['நேரத்திற்கு சரியான புறப்பாடு', 'பாதுகாப்பான இரவுப் பயணம்'],
    },
  },
};

export const GOOGLE_LIVE_COPY: Record<
  Lang,
  { badge: string; title: string; desc: string; readCta: string; cta: string; phoneLabel: string }
> = {
  en: {
    badge: 'Google Maps',
    title: 'Travelled With Us Recently?',
    desc: 'View our Google Maps listing to read customer feedback, or share your own trip review.',
    readCta: 'View on Google',
    cta: 'Write a Review',
    phoneLabel: 'Direct Booking Desk',
  },
  te: {
    badge: 'గూగుల్ మ్యాప్స్',
    title: 'ఇటీవల మాతో ప్రయాణించారా?',
    desc: 'గూగుల్ మ్యాప్స్‌లో మా లిస్టింగ్‌ను చూసి రివ్యూలు చదవండి లేదా మీ ప్రయాణ అనుభవాన్ని పంచుకోండి.',
    readCta: 'గూగుల్‌లో చూడండి',
    cta: 'రివ్యూ రాయండి',
    phoneLabel: 'నేరుగా బుకింగ్ నంబర్',
  },
  hi: {
    badge: 'गूगल मैप्स',
    title: 'क्या आपने हाल ही में हमारे साथ यात्रा की?',
    desc: 'गूगल मैप्स पर हमारी लिस्टिंग देखें और रिव्यू पढ़ें, या अपना यात्रा अनुभव साझा करें।',
    readCta: 'गूगल पर देखें',
    cta: 'रिव्यू लिखें',
    phoneLabel: 'सीधा बुकिंग नंबर',
  },
  ta: {
    badge: 'கூகுள் மேப்ஸ்',
    title: 'சமீபத்தில் எங்களுடன் பயணித்தீர்களா?',
    desc: 'கூகுள் மேப்ஸில் பயணிகளின் கருத்துக்களைப் படிக்கவும் அல்லது உங்கள் அனுபவத்தைப் பகிரவும்.',
    readCta: 'கூகுளில் பார்க்க',
    cta: 'மதிப்புரை எழுத',
    phoneLabel: 'நேரடி முன்பதிவு எண்',
  },
};

