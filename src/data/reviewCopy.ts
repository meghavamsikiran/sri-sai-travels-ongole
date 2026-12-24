import type { Lang } from './translations';

export interface ReviewTripOption {
  id: string;
  label: Record<Lang, string>;
  phrase: string;
}

export interface ReviewVehicleOption {
  id: string;
  label: Record<Lang, string>;
  phrase: string;
}

export interface ReviewPageCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  stepTrip: string;
  stepVehicle: string;
  previewLabel: string;
  previewHint: string;
  copyAndOpen: string;
  copiedAndOpening: string;
  copyOnly: string;
  copied: string;
  directLink: string;
  ownerTitle: string;
  ownerHint: string;
  whatsappBtn: string;
  whatsappText: string;
  backHome: string;
}

export const REVIEW_TRIPS: ReviewTripOption[] = [
  {
    id: 'srisailam',
    label: {
      en: 'Srisailam Yatra',
      te: 'శ్రీశైలం యాత్ర',
      ta: 'ஸ்ரீசைலம் யாத்திரை',
      hi: 'श्रीशैलम यात्रा',
    },
    phrase: 'Ongole to Srisailam trip',
  },
  {
    id: 'tirupati',
    label: {
      en: 'Tirumala Tirupati',
      te: 'తిరుమల తిరుపతి',
      ta: 'திருமலை திருப்பதி',
      hi: 'तिरुमला तिरुपति',
    },
    phrase: 'Ongole to Tirumala Tirupati family trip',
  },
  {
    id: 'hyderabad-airport',
    label: {
      en: 'Hyderabad Airport',
      te: 'హైదరాబాద్ ఎయిర్‌పోర్ట్',
      ta: 'ஹைதராபாத் விமான நிலையம்',
      hi: 'हैदराबाद एयरपोर्ट',
    },
    phrase: 'Ongole to Hyderabad RGIA airport pickup & drop',
  },
  {
    id: 'bengaluru-airport',
    label: {
      en: 'Bengaluru Airport',
      te: 'బెంగళూరు ఎయిర్‌పోర్ట్',
      ta: 'பெங்களூரு விமான நிலையம்',
      hi: 'बेंगलुरु एयरपोर्ट',
    },
    phrase: 'Ongole to Bengaluru BLR airport drop',
  },
  {
    id: 'vijayawada',
    label: {
      en: 'Vijayawada Kanaka Durga',
      te: 'విజయవాడ కనకదుర్గ',
      ta: 'விஜயவாடா கனகதுர்கா',
      hi: 'विजयवाड़ा कनकदुर्गा',
    },
    phrase: 'Ongole to Vijayawada Kanaka Durga temple trip',
  },
  {
    id: 'annavaram',
    label: {
      en: 'Dwaraka Tirumala & Annavaram',
      te: 'ద్వారకా తిరుమల & అన్నవరం',
      ta: 'துவாரகா திருமலை & அன்னவரம்',
      hi: 'द्वारका तिरुमला व अन्नवरम',
    },
    phrase: 'Dwaraka Tirumala and Annavaram pilgrimage from Ongole',
  },
  {
    id: 'arunachalam',
    label: {
      en: 'Arunachalam Yatra',
      te: 'అరుణాచలం యాత్ర',
      ta: 'அருணாசலம் யாத்திரை',
      hi: 'अरुणाचलम यात्रा',
    },
    phrase: 'Ongole to Arunachalam & Kanchipuram yatra',
  },
  {
    id: 'wedding',
    label: {
      en: 'Wedding / Celebration',
      te: 'పెళ్లి / శుభకార్యం',
      ta: 'திருமணம் / விழா',
      hi: 'शादी / समारोह',
    },
    phrase: 'wedding guest pickup & drop in Ongole',
  },
  {
    id: 'all-india',
    label: {
      en: 'Kerala / Pondicherry / Tour',
      te: 'కేరళ / పాండిచ్చేరి / టూర్',
      ta: 'கேரளா / பாண்டிச்சேரி / டூர்',
      hi: 'केरल / पांडिचेरी / टूर',
    },
    phrase: 'outstation tour from Ongole',
  },
];

export const REVIEW_VEHICLES: ReviewVehicleOption[] = [
  {
    id: 'tempo',
    label: {
      en: '12+1 AC Tempo Traveller',
      te: '12+1 AC Tempo Traveller',
      ta: '12+1 AC Tempo Traveller',
      hi: '12+1 AC Tempo Traveller',
    },
    phrase: '12+1 seater AC Tempo Traveller',
  },
  {
    id: 'innova',
    label: {
      en: 'Toyota Innova Crysta',
      te: 'Toyota Innova Crysta',
      ta: 'Toyota Innova Crysta',
      hi: 'Toyota Innova Crysta',
    },
    phrase: 'Toyota Innova Crysta',
  },
  {
    id: 'ertiga',
    label: {
      en: 'Maruti Ertiga',
      te: 'Maruti Ertiga',
      ta: 'Maruti Ertiga',
      hi: 'Maruti Ertiga',
    },
    phrase: 'Maruti Ertiga AC car',
  },
  {
    id: 'etios',
    label: {
      en: 'Toyota Etios',
      te: 'Toyota Etios',
      ta: 'Toyota Etios',
      hi: 'Toyota Etios',
    },
    phrase: 'Toyota Etios AC sedan',
  },
];

export function buildReviewSuggestion(tripId: string, vehicleId: string): string {
  const trip = REVIEW_TRIPS.find((t) => t.id === tripId) ?? REVIEW_TRIPS[0];
  const vehicle = REVIEW_VEHICLES.find((v) => v.id === vehicleId) ?? REVIEW_VEHICLES[0];
  return `Had a safe, comfortable ${trip.phrase} in the ${vehicle.phrase} with Sri Sai Travels Ongole. Clean vehicle, polite driver, and on-time pickup!`;
}

export const REVIEW_PAGE_COPY: Record<Lang, ReviewPageCopy> = {
  en: {
    eyebrow: 'THANK YOU FOR TRAVELLING WITH US',
    title: 'Share Your Journey Review',
    subtitle:
      'Pick your trip and vehicle below for a quick starter note — edit it in your own words and post directly on Google.',
    stepTrip: '1. Which trip did you take?',
    stepVehicle: '2. Which vehicle did you travel in?',
    previewLabel: 'OPTIONAL STARTER NOTE (EDIT IN YOUR OWN WORDS)',
    previewHint: 'Tapping the button copies this note so you can paste or edit it on Google.',
    copyAndOpen: 'Copy & Open Google Review',
    copiedAndOpening: 'Copied! Opening Google Review…',
    copyOnly: 'Copy Note',
    copied: 'Copied',
    directLink: 'Skip & Open Google Directly ↗',
    ownerTitle: 'For Sri Sai Travels Desk',
    ownerHint: 'Forward this WhatsApp thank-you link right after completing any trip.',
    whatsappBtn: 'Share Review Link on WhatsApp',
    whatsappText:
      'Namaskaram! Thank you for travelling with Sri Sai Travels Ongole. Could you please take 30 seconds to share your experience on Google? https://srisaitravelsongole.com/review',
    backHome: '← Back to Home',
  },
  te: {
    eyebrow: 'మాతో ప్రయాణించినందుకు ధన్యవాదాలు',
    title: 'మీ ప్రయాణ అనుభవాన్ని పంచుకోండి',
    subtitle:
      'మీరు వెళ్లిన ప్రయాణం మరియు వాహనాన్ని ఎంచుకుని, మీ సొంత మాటల్లో Google లో చిన్న రివ్యూ రాయండి.',
    stepTrip: '1. మీరు ఏ ప్రయాణం చేశారు?',
    stepVehicle: '2. ఏ వాహనంలో ప్రయాణించారు?',
    previewLabel: 'చిన్న సూచన (మీ సొంత మాటల్లో మార్చుకోవచ్చు)',
    previewHint: 'బటన్ నొక్కితే ఇది కాపీ అయి Google రివ్యూ పేజీ ఓపెన్ అవుతుంది.',
    copyAndOpen: 'కాపీ చేసి Google రివ్యూ ఓపెన్ చేయండి',
    copiedAndOpening: 'కాపీ అయింది! Google ఓపెన్ అవుతోంది…',
    copyOnly: 'కాపీ చేయండి',
    copied: 'కాపీ అయింది',
    directLink: 'నేరుగా Google లో రాయండి ↗',
    ownerTitle: 'శ్రీ సాయి ట్రావెల్స్ డెస్క్ కోసం',
    ownerHint: 'ప్రతి ప్రయాణం ముగియగానే ఈ WhatsApp లింక్‌ను కస్టమర్‌కు పంపండి.',
    whatsappBtn: 'WhatsApp లో రివ్యూ లింక్ షేర్ చేయండి',
    whatsappText:
      'నమస్కారం! శ్రీ సాయి ట్రావెల్స్ ఒంగోలుతో ప్రయాణించినందుకు ధన్యవాదాలు. దయచేసి 30 సెకన్లలో మీ అనుభవాన్ని Google లో రివ్యూ ఇవ్వగలరు: https://srisaitravelsongole.com/review',
    backHome: '← హోమ్‌కు తిరిగి వెళ్లండి',
  },
  ta: {
    eyebrow: 'எங்களுடன் பயணித்ததற்கு நன்றி',
    title: 'உங்கள் பயண அனுபவத்தை பகிரவும்',
    subtitle:
      'உங்கள் பயணம் மற்றும் வாகனத்தைத் தேர்ந்தெடுத்து, உங்கள் சொந்த வார்த்தைகளில் Google இல் மதிப்புரை எழுதவும்.',
    stepTrip: '1. நீங்கள் எந்த பயணம் செய்தீர்கள்?',
    stepVehicle: '2. எந்த வாகனத்தில் பயணித்தீர்கள்?',
    previewLabel: 'விருப்பக் குறிப்பு (உங்கள் சொந்த வார்த்தைகளில் மாற்றலாம்)',
    previewHint: 'இந்தப் பொத்தானை அழுத்தினால் குறிப்பு நகலெடுக்கப்பட்டு Google திறக்கும்.',
    copyAndOpen: 'நகலெடுத்து Google மதிப்புரையைத் திற',
    copiedAndOpening: 'நகலெடுக்கப்பட்டது! Google திறக்கிறது…',
    copyOnly: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது',
    directLink: 'நேரடியாக Google இல் திற ↗',
    ownerTitle: 'ஸ்ரீ சாய் டிராவல்ஸ் குழுவிற்கு',
    ownerHint: 'ஒவ்வொரு பயணம் முடிந்த பிறகும் இந்த WhatsApp இணைப்பை வாடிக்கையாளருக்கு அனுப்பவும்.',
    whatsappBtn: 'WhatsApp இல் இணைப்பைப் பகிர்',
    whatsappText:
      'வணக்கம்! ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோலுடன் பயணித்ததற்கு நன்றி. 30 விநாடிகளில் உங்கள் அனுபவத்தை Google இல் பகிரவும்: https://srisaitravelsongole.com/review',
    backHome: '← முகப்புப் பக்கத்திற்கு திரும்பு',
  },
  hi: {
    eyebrow: 'हमारे साथ यात्रा करने के लिए धन्यवाद',
    title: 'अपना यात्रा अनुभव साझा करें',
    subtitle:
      'अपनी यात्रा और वाहन चुनें — आप अपने शब्दों में बदलाव करके सीधे Google पर रिव्यू लिख सकते हैं।',
    stepTrip: '1. आपने कौन-सी यात्रा की?',
    stepVehicle: '2. आपने किस वाहन में यात्रा की?',
    previewLabel: 'वैकल्पिक सुझाव (अपने शब्दों में बदल सकते हैं)',
    previewHint: 'बटन दबाते ही यह कॉपी हो जाएगा और Google रिव्यू पेज खुल जाएगा।',
    copyAndOpen: 'कॉपी करें और Google रिव्यू खोलें',
    copiedAndOpening: 'कॉपी हो गया! Google खुल रहा है…',
    copyOnly: 'कॉपी करें',
    copied: 'कॉपी हो गया',
    directLink: 'सीधे Google पर लिखें ↗',
    ownerTitle: 'श्री साईं ट्रैवल्स डेस्क के लिए',
    ownerHint: 'हर यात्रा समाप्त होने के बाद यह WhatsApp लिंक ग्राहक को भेजें।',
    whatsappBtn: 'WhatsApp पर रिव्यू लिंक शेयर करें',
    whatsappText:
      'नमस्कार! श्री साईं ट्रैवल्स ओंगोल के साथ यात्रा करने के लिए धन्यवाद। कृपया 30 सेकंड निकालकर Google पर अपना अनुभव साझा करें: https://srisaitravelsongole.com/review',
    backHome: '← होम पर वापस जाएँ',
  },
};

