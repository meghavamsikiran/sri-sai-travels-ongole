import type { Lang } from './translations';
import { prepareSearchDocuments, runFuzzySearch, type SearchMatch } from '../utils/fuzzySearch';

export type SearchAction =
  | { type: 'route'; slug: string }
  | { type: 'journey'; journeyId: number }
  | { type: 'fleet'; fleetId: string }
  | { type: 'page'; slug: string };

export interface SearchPlace {
  id: string;
  img: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  badge?: Record<Lang, string>;
  waName: Record<Lang, string>;
  action: SearchAction;
  popular?: boolean;
  aliases: string[];
}

export const SEARCH_PLACES: SearchPlace[] = [
  // ── 01. Srisailam, Mahanandi, Yaganti, Ahobilam, Brahmamgari Matham, Jogulamba, Mantralayam ──
  {
    id: 'srisailam',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Srisailam',
      te: 'శ్రీశైలం',
      hi: 'श्रीशैलम',
      ta: 'ஸ்ரீசைலம்',
    },
    subtitle: {
      en: 'Nallamala · ~20 trips/month · Route Guide',
      te: 'నల్లమల · నెలకు ~20 ట్రిప్‌లు · రూట్ గైడ్',
      hi: 'नल्लमला · ~20 यात्राएँ/माह · रूट गाइड',
      ta: 'நல்லமலை · மாதம் ~20 பயணங்கள் · வழி வழிகாட்டி',
    },
    badge: {
      en: '~20/mo',
      te: 'నెలకు ~20',
      hi: '~20/माह',
      ta: '~20/மாதம்',
    },
    waName: {
      en: 'Srisailam',
      te: 'శ్రీశైలం',
      hi: 'श्रीशैलम',
      ta: 'ஸ்ரீசைலம்',
    },
    action: { type: 'route', slug: 'srisailam-tempo-traveller-ongole' },
    popular: true,
    aliases: [
      'srisailam', 'sri sailam', 'shrisailam', 'shri sailam', 'srisilam', 'sriselam', 'srisalam',
      'mallikarjuna', 'bhramaramba', 'nallamala', 'jyotirlinga', 'srisailam gudi', 'srisailam mandir',
      'srisailam kovil', 'srisailam temple', 'srisailam tempo',
      'శ్రీశైలం', 'శ్రిశైలం', 'శ్రిసైలం', 'శ్రీశైలమ్', 'మల్లికార్జున', 'భ్రమరాంబ', 'నల్లమల',
      'श्रीशैलम', 'श्री शैलम', 'शृशैलम', 'मल्लिकार्जुन', 'भ्रमरांबा', 'नल्लमला',
      'ஸ்ரீசைலம்', 'சிறீசைலம்', 'ஸ்ரீசைலம', 'மல்லிகார்ஜுன', 'பிரமராம்பா', 'நல்லமலை',
    ],
  },
  {
    id: 'mahanandi',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Mahanandi',
      te: 'మహానంది',
      hi: 'महानंदी',
      ta: 'மகாநந்தி',
    },
    subtitle: {
      en: 'Srisailam Circuit · Nandyal',
      te: 'శ్రీశైలం సర్క్యూట్ · నంద్యాల',
      hi: 'श्रीशैलम सर्किट · नंद्याल',
      ta: 'ஸ்ரீசைலம் சுற்றுலா · நந்தியால்',
    },
    waName: {
      en: 'Mahanandi',
      te: 'మహానంది',
      hi: 'महानंदी',
      ta: 'மகாநந்தி',
    },
    action: { type: 'journey', journeyId: 1 },
    aliases: [
      'mahanandi', 'mahanadi', 'maha nandi', 'mahanandhi', 'nandyal', 'shiva temple',
      'మహానంది', 'మహా నంది', 'మహనంది', 'నంద్యాల',
      'महानंदी', 'महानदी', 'नंद्याल',
      'மகாநந்தி', 'மகானந்தி', 'நந்தியால்',
    ],
  },
  {
    id: 'yaganti',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Yaganti',
      te: 'యాగంటి',
      hi: 'यागंती',
      ta: 'யாகந்தி',
    },
    subtitle: {
      en: 'Srisailam Circuit · Uma Maheswara Temple',
      te: 'శ్రీశైలం సర్క్యూట్ · ఉమామహేశ్వర ఆలయం',
      hi: 'श्रीशैलम सर्किट · उमा महेश्वर मंदिर',
      ta: 'ஸ்ரீசைலம் சுற்றுலா · உமா மகேஸ்வரர் கோவில்',
    },
    waName: {
      en: 'Yaganti',
      te: 'యాగంటి',
      hi: 'यागंती',
      ta: 'யாகந்தி',
    },
    action: { type: 'journey', journeyId: 1 },
    aliases: [
      'yaganti', 'yaganthi', 'yaganty', 'uma maheswara', 'nandi', 'banaganapalle',
      'యాగంటి', 'యగంటి', 'ఉమామహేశ్వర',
      'यागंती', 'यागंटी', 'यगंती',
      'யாகந்தி', 'யகந்தி',
    ],
  },
  {
    id: 'ahobilam',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Ahobilam',
      te: 'అహోబిలం',
      hi: 'अहोबिलम',
      ta: 'அஹோபிலம்',
    },
    subtitle: {
      en: 'Nava Narasimha Kshetram · Srisailam Circuit',
      te: 'నవ నరసింహ క్షేత్రం · శ్రీశైలం సర్క్యూట్',
      hi: 'नव नरसिंह क्षेत्र · श्रीशैलम सर्किट',
      ta: 'நவ நரசிம்மர் தலம் · ஸ்ரீசைலம் சுற்றுலா',
    },
    waName: {
      en: 'Ahobilam',
      te: 'అహోబిలం',
      hi: 'अहोबिलम',
      ta: 'அஹோபிலம்',
    },
    action: { type: 'journey', journeyId: 1 },
    aliases: [
      'ahobilam', 'ahobhilam', 'ahobalam', 'ahobillam', 'narasimha', 'nava narasimha', 'eguvu', 'diguvu',
      'అహోబిలం', 'అహొబిలం', 'అహోబలం', 'నరసింహ',
      'अहोबिलम', 'अहोबलम', 'नरसिंह',
      'அஹோபிலம்', 'அகோபிலம்', 'நரசிம்மர்',
    ],
  },
  {
    id: 'brahmamgari-matham',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Brahmamgari Matham',
      te: 'బ్రహ్మంగారి మఠం',
      hi: 'ब्रह्ममगारी मठ',
      ta: 'பிரம்மம்காரி மடம்',
    },
    subtitle: {
      en: 'Kadapa · Sri Potuluri Veerabrahmendra Swamy',
      te: 'కడప · శ్రీ పోతులూరి వీరబ్రహ్మేంద్ర స్వామి',
      hi: 'कडप्पा · श्री पोतुलुरी वीरब्रह्मेंद्र स्वामी',
      ta: 'கடப்பா · ஸ்ரீ வீரபிரம்மேந்திர சுவாமி',
    },
    waName: {
      en: 'Brahmamgari Matham',
      te: 'బ్రహ్మంగారి మఠం',
      hi: 'ब्रह्ममगारी मठ',
      ta: 'பிரம்மம்காரி மடம்',
    },
    action: { type: 'journey', journeyId: 1 },
    aliases: [
      'brahmamgari matham', 'brahmam garu matam', 'brahmamgaaru matam', 'brahmam gari matam',
      'veerabrahmendra', 'kandimallayapalle', 'kadapa', 'brahmam matam',
      'బ్రహ్మంగారి మఠం', 'బ్రహ్మం గారి మఠం', 'వీరబ్రహ్మేంద్ర', 'కందిమల్లాయపల్లె', 'కడప',
      'ब्रह्ममगारी मठ', 'ब्रह्मम गारी मठम', 'वीरब्रह्मेंद्र', 'कडप्पा',
      'பிரம்மம்காரி மடம்', 'பிரம்மம் மடம்', 'கடப்பா',
    ],
  },
  {
    id: 'jogulamba',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Jogulamba Shakti Peetham',
      te: 'జోగులాంబ శక్తి పీఠం',
      hi: 'जोगुलम्बा शक्ति पीठ',
      ta: 'ஜோகுலாம்பா சக்தி பீடம்',
    },
    subtitle: {
      en: 'Alampur · Shakti Peetham',
      te: 'అలంపూర్ · శక్తి పీఠం',
      hi: 'आलमपुर · शक्ति पीठ',
      ta: 'ஆலம்பூர் · சக்தி பீடம்',
    },
    waName: {
      en: 'Jogulamba Shakti Peetham (Alampur)',
      te: 'జోగులాంబ శక్తి పీఠం (అలంపూర్)',
      hi: 'जोगुलम्बा शक्ति पीठ (आलमपुर)',
      ta: 'ஜோகுலாம்பா சக்தி பீடம் (ஆலம்பூர்)',
    },
    action: { type: 'journey', journeyId: 1 },
    aliases: [
      'jogulamba', 'alampur', 'shakti peetham', 'shakti temple', 'navabrahma', 'jogulamba devi',
      'జోగులాంబ', 'అలంపూర్', 'శక్తి పీఠం', 'జోగులంబ',
      'जोगुलम्बा', 'आलमपुर', 'शक्ति पीठ', 'जोगुलांबा',
      'ஜோகுலாம்பா', 'ஆலம்பூர்', 'சக்தி பீடம்',
    ],
  },
  {
    id: 'mantralayam',
    img: '/images/dest-srisailam.webp',
    title: {
      en: 'Mantralayam',
      te: 'మంత్రాలయం',
      hi: 'मंत्रालयम',
      ta: 'மந்திராலயம்',
    },
    subtitle: {
      en: 'Sri Raghavendra Swamy Temple · Tungabhadra',
      te: 'శ్రీ రాఘవేంద్ర స్వామి ఆలయం · తుంగభద్ర',
      hi: 'श्री राघवेंद्र स्वामी मंदिर · तुंगभद्रा',
      ta: 'ஸ்ரீ ராகவேந்திர சுவாமி கோவில் · துங்கபத்ரா',
    },
    waName: {
      en: 'Mantralayam',
      te: 'మంత్రాలయం',
      hi: 'मंत्रालयम',
      ta: 'மந்திராலயம்',
    },
    action: { type: 'journey', journeyId: 1 },
    aliases: [
      'mantralayam', 'mantraalayam', 'manthralayam', 'raghavendra', 'rayaru', 'tungabhadra', 'kurnool',
      'మంత్రాలయం', 'మంత్రలయం', 'రాఘవేంద్ర', 'కర్నూలు',
      'मंत्रालयम', 'मंत्रालय', 'राघवेंद्र', 'कर्नूल',
      'மந்திராலயம்', 'மந்த்ராலயம்', 'ராகவேந்திரர்',
    ],
  },

  // ── 02. Tirumala Tirupati, Padmavathi, Talakona ──
  {
    id: 'tirupati',
    img: '/images/dest-tirupati.webp',
    title: {
      en: 'Tirumala Tirupati',
      te: 'తిరుమల తిరుపతి',
      hi: 'तिरुमला तिरुपति',
      ta: 'திருமலை திருப்பதி',
    },
    subtitle: {
      en: 'Seven Hills · Overnight AC · Route Guide',
      te: 'ఏడు కొండలు · రాత్రి ఏసీ ప్రయాణం · రూట్ గైడ్',
      hi: 'सात पहाड़ियाँ · रात्रि एसी · रूट गाइड',
      ta: 'ஏழு மலை · இரவு ஏசி பயணம் · வழி வழிகாட்டி',
    },
    badge: {
      en: 'Route Guide',
      te: 'రూట్ గైడ్',
      hi: 'रूट गाइड',
      ta: 'வழிகாட்டி',
    },
    waName: {
      en: 'Tirumala Tirupati',
      te: 'తిరుమల తిరుపతి',
      hi: 'तिरुमला तिरुपति',
      ta: 'திருமலை திருப்பதி',
    },
    action: { type: 'route', slug: 'tirupati-tempo-traveller-ongole' },
    popular: true,
    aliases: [
      'tirupati', 'tirupathi', 'thirupati', 'thirupathi', 'tirupathy', 'tirumala', 'thirumala',
      'balaji', 'venkateswara', 'venkateswaraswamy', 'govinda', 'ttd', 'tirupathi temple',
      'tirupati gudi', 'tirupati mandir', 'tirupati kovil', 'seven hills', 'saptagiri',
      'kapila theertham', 'govindaraja',
      'తిరుపతి', 'తిరుమల', 'తిరుపతీ', 'వెంకటేశ్వర', 'బాలాజీ', 'ఏడుకొండల', 'గోవిందా',
      'तिरुपति', 'तिरुमला', 'तिरुपाति', 'बालाजी', 'वेंकटेश्वर', 'तिरुपती',
      'திருப்பதி', 'திருமலை', 'வெங்கடேஸ்வரர்', 'பாலாஜி', 'ஏழுமலையான்',
    ],
  },
  {
    id: 'padmavathi',
    img: '/images/dest-tirupati.webp',
    title: {
      en: 'Padmavathi Ammavari Temple',
      te: 'పద్మావతి అమ్మవారి ఆలయం',
      hi: 'पद्मावती अम्मावारी मंदिर',
      ta: 'பத்மாவதி அம்மன் கோவில்',
    },
    subtitle: {
      en: 'Tiruchanur · Tirupati Circuit',
      te: 'తిరుచానూరు · తిరుపతి సర్క్యూట్',
      hi: 'तिरुचनूर · तिरुपति सर्किट',
      ta: 'திருச்சானூர் · திருப்பதி சுற்றுலா',
    },
    waName: {
      en: 'Padmavathi Ammavari Temple (Tiruchanur)',
      te: 'పద్మావతి అమ్మవారి ఆలయం (తిరుచానూరు)',
      hi: 'पद्मावती अम्मावारी मंदिर (तिरुचनूर)',
      ta: 'பத்மாவதி அம்மன் கோவில் (திருச்சானூர்)',
    },
    action: { type: 'journey', journeyId: 2 },
    aliases: [
      'padmavathi', 'padmaavathi', 'padmavati', 'tiruchanur', 'alamelumangapuram', 'ammavari',
      'పద్మావతి', 'తిరుచానూరు', 'అలమేలుమంగపురం', 'అమ్మవారు',
      'पद्मावती', 'तिरुचनूर', 'अम्मावारी',
      'பத்மாவதி', 'திருச்சானூர்', 'அலமேலுமங்கை',
    ],
  },
  {
    id: 'talakona',
    img: '/images/dest-tirupati.webp',
    title: {
      en: 'Talakona Forest & Waterfalls',
      te: 'తలకోన అడవి & జలపాతం',
      hi: 'तलकोना जंगल व झरना',
      ta: 'தலகோனா வனம் & நீர்வீழ்ச்சி',
    },
    subtitle: {
      en: 'Tirupati Circuit · Nature Getaway',
      te: 'తిరుపతి సర్క్యూట్ · ప్రకృతి యాత్ర',
      hi: 'तिरुपति सर्किट · प्रकृति स्थल',
      ta: 'திருப்பதி சுற்றுலா · இயற்கை இடம்',
    },
    waName: {
      en: 'Talakona Forest & Waterfalls',
      te: 'తలకోన అడవి & జలపాతం',
      hi: 'तलकोना जंगल व झरना',
      ta: 'தலகோனா வனம் & நீர்வீழ்ச்சி',
    },
    action: { type: 'journey', journeyId: 2 },
    aliases: [
      'talakona', 'thalakona', 'talakona forest', 'waterfalls', 'siddheswara',
      'తలకోన', 'జలపాతం', 'అడవి',
      'तलकोना', 'थलकोना', 'झरना',
      'தலகோனா', 'நீர்வீழ்ச்சி',
    ],
  },

  // ── 03. Vijayawada Kanaka Durga, Penuganchiprolu, Amaravathi ──
  {
    id: 'vijayawada',
    img: '/images/dest-vijayawada.webp',
    title: {
      en: 'Vijayawada Kanaka Durga Temple',
      te: 'విజయవాడ కనకదుర్గమ్మ ఆలయం',
      hi: 'विजयवाड़ा कनक दुर्गा मंदिर',
      ta: 'விஜயவாடா கனகதுர்க்கை கோவில்',
    },
    subtitle: {
      en: 'Indrakeeladri · Same-Day Return · Route Guide',
      te: 'ఇంద్రకీలాద్రి · ఒకే రోజు తిరుగు ప్రయాణం · రూట్ గైడ్',
      hi: 'इंद्रकीलाद्री · उसी दिन वापसी · रूट गाइड',
      ta: 'இந்திரகீலாத்ரி · ஒரே நாள் பயணம் · வழி வழிகாட்டி',
    },
    badge: {
      en: 'Route Guide',
      te: 'రూట్ గైడ్',
      hi: 'रूट गाइड',
      ta: 'வழிகாட்டி',
    },
    waName: {
      en: 'Vijayawada Kanaka Durga Temple',
      te: 'విజయవాడ కనకదుర్గమ్మ ఆలయం',
      hi: 'विजयवाड़ा कनक दुर्गा मंदिर',
      ta: 'விஜயவாடா கனகதுர்க்கை கோவில்',
    },
    action: { type: 'route', slug: 'vijayawada-hyderabad-car-tempo-ongole' },
    popular: true,
    aliases: [
      'vijayawada', 'vijaywada', 'bezawada', 'bza', 'kanaka durga', 'kanakadurga', 'durgamma',
      'indrakeeladri', 'vijayawada airport', 'gannavaram', 'vja', 'krishna river',
      'విజయవాడ', 'బెజవాడ', 'కనకదుర్గమ్మ', 'దుర్గమ్మ', 'ఇంద్రకీలాద్రి', 'గన్నవరం',
      'विजयवाड़ा', 'कनक दुर्गा', 'बेजवाड़ा', 'दुर्गम्मा',
      'விஜயவாடா', 'கனகதுர்க்கை', 'துர்க்கை',
    ],
  },
  {
    id: 'penuganchiprolu',
    img: '/images/dest-vijayawada.webp',
    title: {
      en: 'Penuganchiprolu Lakshmi Tirupathamma',
      te: 'పెనుగంచిప్రోలు లక్ష్మీ తిరుపతమ్మ',
      hi: 'पेनुगंचिप्रोलु लक्ष्मी तिरुपतम्मा',
      ta: 'பெனுகஞ்சிப்ரோலு லட்சுமி திருபதம்மா',
    },
    subtitle: {
      en: 'Vijayawada Circuit · Ammavari Temple',
      te: 'విజయవాడ సర్క్యూట్ · అమ్మవారి ఆలయం',
      hi: 'विजयवाड़ा सर्किट · अम्मावारी मंदिर',
      ta: 'விஜயவாடா சுற்றுலா · அம்மன் கோவில்',
    },
    waName: {
      en: 'Penuganchiprolu Lakshmi Tirupathamma Temple',
      te: 'పెనుగంచిప్రోలు లక్ష్మీ తిరుపతమ్మ ఆలయం',
      hi: 'पेनुगंचिप्रोलु लक्ष्मी तिरुपतम्मा मंदिर',
      ta: 'பெனுகஞ்சிப்ரோலு லட்சுமி திருபதம்மா கோவில்',
    },
    action: { type: 'journey', journeyId: 3 },
    aliases: [
      'penuganchiprolu', 'penuganchipolu', 'lakshmi tirupathamma', 'thirupathi ammavari',
      'tirupathamma', 'penuganchi',
      'పెనుగంచిప్రోలు', 'లక్ష్మీ తిరుపతమ్మ', 'తిరుపతమ్మ',
      'पेनुगंचिप्रोलु', 'लक्ष्मी तिरुपतम्मा',
      'பெனுகஞ்சிப்ரோலு', 'திருபதம்மா',
    ],
  },
  {
    id: 'amaravathi',
    img: '/images/dest-vijayawada.webp',
    title: {
      en: 'Amaravathi Amaralingeswara Temple',
      te: 'అమరావతి అమరలింగేశ్వర ఆలయం',
      hi: 'अमरावती अमरलिंगेश्वर मंदिर',
      ta: 'அமராவதி அமரலிங்கேஸ்வரர் கோவில்',
    },
    subtitle: {
      en: 'Vijayawada Circuit · Pancharama Kshetram',
      te: 'విజయవాడ సర్క్యూట్ · పంచారామ క్షేత్రం',
      hi: 'विजयवाड़ा सर्किट · पंचाराम क्षेत्र',
      ta: 'விஜயவாடா சுற்றுலா · பஞ்சாராமம்',
    },
    waName: {
      en: 'Amaravathi Amaralingeswara Temple',
      te: 'అమరావతి అమరలింగేశ్వర ఆలయం',
      hi: 'अमरावती अमरलिंगेश्वर मंदिर',
      ta: 'அமராவதி அமரலிங்கேஸ்வரர் கோவில்',
    },
    action: { type: 'journey', journeyId: 3 },
    aliases: [
      'amaravathi', 'amaravati', 'amaralingeswara', 'amararama', 'pancharama', 'guntur',
      'అమరావతి', 'అమరలింగేశ్వర', 'గుంటూరు',
      'अमरावती', 'अमरलिंगेश्वर', 'गुंटूर',
      'அமராவதி', 'அமரலிங்கேஸ்வரர்',
    ],
  },

  // ── 04. Dwaraka Tirumala, Annavaram, Pithapuram, Vadapalli, Draksharamam ──
  {
    id: 'dwaraka-tirumala',
    img: '/images/dest-godavari.webp',
    title: {
      en: 'Dwaraka Tirumala',
      te: 'ద్వారకా తిరుమల',
      hi: 'द्वारका तिरुमला',
      ta: 'துவாரகா திருமலை',
    },
    subtitle: {
      en: 'Chinna Tirupati · Annavaram Circuit',
      te: 'చిన్న తిరుపతి · అన్నవరం సర్క్యూట్',
      hi: 'चिन्ना तिरुपति · अन्नवरम सर्किट',
      ta: 'சின்ன திருப்பதி · அன்னவரம் சுற்றுலா',
    },
    waName: {
      en: 'Dwaraka Tirumala',
      te: 'ద్వారకా తిరుమల',
      hi: 'द्वारका तिरुमला',
      ta: 'துவாரகா திருமலை',
    },
    action: { type: 'journey', journeyId: 4 },
    popular: true,
    aliases: [
      'dwaraka tirumala', 'dwaraka thirumala', 'dwarka tirumala', 'chinna tirupati', 'chinnatirupati',
      'eluru', 'godavari', 'dwaraka',
      'ద్వారకా తిరుమల', 'ద్వారక తిరుమల', 'చిన్న తిరుపతి', 'ఏలూరు', 'గోదావరి',
      'द्वारका तिरुमला', 'चिन्ना तिरुपति', 'गोदावरी',
      'துவாரகா திருமலை', 'சின்ன திருப்பதி', 'கோதாவரி',
    ],
  },
  {
    id: 'annavaram',
    img: '/images/dest-godavari.webp',
    title: {
      en: 'Annavaram',
      te: 'అన్నవరం',
      hi: 'अन्नवरम',
      ta: 'அன்னவரம்',
    },
    subtitle: {
      en: 'Satyanarayana Swamy Temple · Dwaraka Tirumala & Annavaram',
      te: 'సత్యనారాయణ స్వామి ఆలయం · ద్వారకా తిరుమల & అన్నవరం',
      hi: 'सत्यनारायण स्वामी मंदिर · द्वारका तिरुमला व अन्नवरम',
      ta: 'சத்யநாராயண சுவாமி கோவில் · துவாரகா திருமலை & அன்னவரம்',
    },
    waName: {
      en: 'Annavaram',
      te: 'అన్నవరం',
      hi: 'अन्नवरम',
      ta: 'அன்னவரம்',
    },
    action: { type: 'journey', journeyId: 4 },
    aliases: [
      'annavaram', 'anavaram', 'satyanarayana', 'ratnagiri', 'kakinada', 'godavari',
      'అన్నవరం', 'అనవరం', 'సత్యనారాయణ', 'కాకినాడ',
      'अन्नवरम', 'सत्यनारायण', 'काकीनाडा',
      'அன்னவரம்', 'சத்யநாராயணர்',
    ],
  },
  {
    id: 'pithapuram',
    img: '/images/dest-godavari.webp',
    title: {
      en: 'Pithapuram Datta Peetham',
      te: 'పిఠాపురం దత్త పీఠం',
      hi: 'पीठापुरम दत्त पीठम',
      ta: 'பிதாபுரம் தத்த பீடம்',
    },
    subtitle: {
      en: 'Sripada Vallabha · Annavaram Circuit',
      te: 'శ్రీపాద వల్లభ · అన్నవరం సర్క్యూట్',
      hi: 'श्रीपाद वल्लभ · अन्नवरम सर्किट',
      ta: 'ஸ்ரீபாத வல்லப · அன்னவரம் சுற்றுலா',
    },
    waName: {
      en: 'Pithapuram Datta Peetham',
      te: 'పిఠాపురం దత్త పీఠం',
      hi: 'पीठापुरम दत्त पीठम',
      ta: 'பிதாபுரம் தத்த பீடம்',
    },
    action: { type: 'journey', journeyId: 4 },
    aliases: [
      'pithapuram', 'pitaapuram', 'pitapuram', 'datta peetham', 'datha peetam', 'sripada vallabha',
      'kukuteswara', 'kukkuteswara', 'puruhutika',
      'పిఠాపురం', 'దత్త పీఠం', 'శ్రీపాద వల్లభ', 'కుక్కుటేశ్వర',
      'पीठापुरम', 'दत्त पीठम', 'दत्तात्रेय',
      'பிதாபுரம்', 'தத்த பீடம்',
    ],
  },
  {
    id: 'vadapalli',
    img: '/images/dest-godavari.webp',
    title: {
      en: 'Vadapalli Venkateswara Swamy',
      te: 'వాడపల్లి వేంకటేశ్వర స్వామి',
      hi: 'वाडपल्ली वेंकटेश्वर स्वामी',
      ta: 'வாடபள்ளி வெங்கடேஸ்வரர் கோவில்',
    },
    subtitle: {
      en: 'Konaseema · Annavaram Circuit',
      te: 'కోనసీమ · అన్నవరం సర్క్యూట్',
      hi: 'कोनसीमा · अन्नवरम सर्किट',
      ta: 'கோனசீமா · அன்னவரம் சுற்றுலா',
    },
    waName: {
      en: 'Vadapalli Venkateswara Swamy Temple',
      te: 'వాడపల్లి వేంకటేశ్వర స్వామి ఆలయం',
      hi: 'वाडपल्ली वेंकटेश्वर स्वामी मंदिर',
      ta: 'வாடபள்ளி வெங்கடேஸ்வரர் கோவில்',
    },
    action: { type: 'journey', journeyId: 4 },
    aliases: [
      'vadapalli', 'vaadapalli', 'wadapalli', 'konaseema', 'venkateswara', 'amalapuram', 'rajahmundry',
      'వాడపల్లి', 'కోనసీమ', 'వెంకటేశ్వర', 'రాజమండ్రి',
      'वाडपल्ली', 'कोनसीमा', 'वेंकटेश्वर',
      'வாடபள்ளி', 'கோனசீமா',
    ],
  },
  {
    id: 'draksharamam',
    img: '/images/dest-godavari.webp',
    title: {
      en: 'Draksharamam Temple',
      te: 'ద్రాక్షారామం ఆలయం',
      hi: 'द्राक्षारामम मंदिर',
      ta: 'திராக்ஷாராமம் கோவில்',
    },
    subtitle: {
      en: 'Pancharama · Bhimeswara Swamy',
      te: 'పంచారామం · భీమేశ్వర స్వామి',
      hi: 'पंचाराम · भीमेश्वर स्वामी',
      ta: 'பஞ்சாராமம் · பீமேஸ்வரர் கோவில்',
    },
    waName: {
      en: 'Draksharamam Temple',
      te: 'ద్రాక్షారామం ఆలయం',
      hi: 'द्राक्षारामम मंदिर',
      ta: 'திராக்ஷாராமம் கோவில்',
    },
    action: { type: 'journey', journeyId: 4 },
    aliases: [
      'draksharamam', 'daaksharaamam', 'daksharamam', 'draksharama', 'bhimeswara', 'manikyamba', 'pancharama',
      'ద్రాక్షారామం', 'భీమేశ్వర', 'మాణిక్యాంబ', 'పంచారామం',
      'द्राक्षारामम', 'भीमेश्वर', 'पंचाराम',
      'திராக்ஷாராமம்', 'பஞ்சாராமம்',
    ],
  },

  // ── 05. Arunachalam, Kanchipuram, Sripuram, Madurai, Kanyakumari, Rameswaram, Palani, Chidambaram ──
  {
    id: 'arunachalam',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Arunachalam (Thiruvannamalai)',
      te: 'అరుణాచలం (తిరువణ్ణామలై)',
      hi: 'अरुणाचलम (तिरुवन्नामलाई)',
      ta: 'அருணாசலம் (திருவண்ணாமலை)',
    },
    subtitle: {
      en: 'Girivalam · Tamil Nadu Temple Circuit',
      te: 'గిరి ప్రదక్షిణ · తమిళనాడు ఆలయ సర్క్యూట్',
      hi: 'गिरिवलम · तमिलनाडु मंदिर सर्किट',
      ta: 'கிரிவலம் · தமிழ்நாடு கோவில் சுற்றுலா',
    },
    badge: {
      en: 'Pilgrimage',
      te: 'పుణ్యక్షేత్రం',
      hi: 'तीर्थयात्रा',
      ta: 'புனித யாத்திரை',
    },
    waName: {
      en: 'Arunachalam (Thiruvannamalai)',
      te: 'అరుణాచలం (తిరువణ్ణామలై)',
      hi: 'अरुणाचलम (तिरुवन्नामलाई)',
      ta: 'அருணாசலம் (திருவண்ணாமலை)',
    },
    action: { type: 'journey', journeyId: 5 },
    popular: true,
    aliases: [
      'arunachalam', 'arunachala', 'thiruvannamalai', 'tiruvannamalai', 'girivalam', 'giri pradakshina',
      'annamalaiyar', 'ramana maharshi', 'pournami', 'tamilnadu', 'tamil nadu',
      'అరుణాచలం', 'తిరువణ్ణామలై', 'గిరి ప్రదక్షిణ', 'రమణ మహర్షి', 'తమిళనాడు',
      'अरुणाचलम', 'तिरुवन्नामलाई', 'गिरिवलम', 'तमिलनाडु',
      'அருணாசலம்', 'திருவண்ணாமலை', 'கிரிவலம்', 'அண்ணாமலையார்', 'தமிழ்நாடு',
    ],
  },
  {
    id: 'kanchipuram',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Kanchipuram',
      te: 'కాంచీపురం',
      hi: 'कांचीपुरम',
      ta: 'காஞ்சிபுரம்',
    },
    subtitle: {
      en: 'Kamakshi Amman · Ekambareswarar',
      te: 'కామాక్షి అమ్మవారు · ఏకాంబరేశ్వర',
      hi: 'कामाक्षी अम्मन · एकंबरेश्वर',
      ta: 'காமாக்ஷி அம்மன் · ஏகாம்பரேஸ்வரர்',
    },
    waName: {
      en: 'Kanchipuram',
      te: 'కాంచీపురం',
      hi: 'कांचीपुरम',
      ta: 'காஞ்சிபுரம்',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'kanchipuram', 'kanchi', 'kanjeepuram', 'kamakshi', 'ekambareswarar', 'varadaraja',
      'కాంచీపురం', 'కంచి', 'కామాక్షి',
      'कांचीपुरम', 'कांची', 'कामाक्षी',
      'காஞ்சிபுரம்', 'காஞ்சி', 'காமாக்ஷி',
    ],
  },
  {
    id: 'sripuram',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Sripuram Golden Temple',
      te: 'శ్రీపురం గోల్డెన్ టెంపుల్',
      hi: 'श्रीपुरम गोल्डन टेम्पल',
      ta: 'ஸ்ரீபுரம் தங்கக் கோவில்',
    },
    subtitle: {
      en: 'Vellore · Mahalakshmi Golden Temple',
      te: 'వెల్లూరు · మహాలక్ష్మి బంగారు ఆలయం',
      hi: 'वेल्लोर · महालक्ष्मी स्वर्ण मंदिर',
      ta: 'வேலூர் · மகாலட்சுமி தங்கக் கோவில்',
    },
    waName: {
      en: 'Sripuram Golden Temple (Vellore)',
      te: 'శ్రీపురం గోల్డెన్ టెంపుల్ (వెల్లూరు)',
      hi: 'श्रीपुरम गोल्डन टेम्पल (वेल्लोर)',
      ta: 'ஸ்ரீபுரம் தங்கக் கோவில் (வேலூர்)',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'sripuram', 'siripuram', 'golden temple', 'vellore', 'narayani', 'mahalakshmi', 'bangaru gudi',
      'శ్రీపురం', 'సిరిపురం', 'గోల్డెన్ టెంపుల్', 'వెల్లూరు', 'బంగారు గుడి',
      'श्रीपुरम', 'गोल्डन टेम्पल', 'वेल्लोर', 'स्वर्ण मंदिर',
      'ஸ்ரீபுரம்', 'தங்கக் கோவில்', 'வேலூர்',
    ],
  },
  {
    id: 'madurai',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Madurai Meenakshi Temple',
      te: 'మధురై మీనాక్షి ఆలయం',
      hi: 'मदुरै मीनाक्षी मंदिर',
      ta: 'மதுரை மீனாட்சி கோவில்',
    },
    subtitle: {
      en: 'Tamil Nadu Temple Yatra',
      te: 'తమిళనాడు ఆలయ యాత్ర',
      hi: 'तमिलनाडु मंदिर यात्रा',
      ta: 'தமிழ்நாடு கோவில் யாத்திரை',
    },
    waName: {
      en: 'Madurai Meenakshi Temple',
      te: 'మధురై మీనాక్షి ఆలయం',
      hi: 'मदुरै मीनाक्षी मंदिर',
      ta: 'மதுரை மீனாட்சி கோவில்',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'madurai', 'madhurai', 'meenakshi', 'meenatchi', 'madurai kovil', 'madurai temple', 'sundareshwarar',
      'మధురై', 'మదురై', 'మీనాక్షి',
      'मदुरै', 'मीनाक्षी', 'मदुराई',
      'மதுரை', 'மீனாட்சி', 'மீனாட்சி அம்மன்',
    ],
  },
  {
    id: 'kanyakumari',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Kanyakumari',
      te: 'కన్యాకుమారి',
      hi: 'कन्याकुमारी',
      ta: 'கன்னியாகுமரி',
    },
    subtitle: {
      en: 'Triveni Sangam · Vivekananda Rock',
      te: 'త్రివేణి సంగమం · వివేకానంద రాక్',
      hi: 'त्रिवेणी संगम · विवेकानंद रॉक',
      ta: 'முக்கடல் சங்கமம் · விவேகானந்தர் பாறை',
    },
    waName: {
      en: 'Kanyakumari',
      te: 'కన్యాకుమారి',
      hi: 'कन्याकुमारी',
      ta: 'கன்னியாகுமரி',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'kanyakumari', 'kanniyakumari', 'kanya kumari', 'vivekananda', 'cape comorin', 'bhagavathi',
      'కన్యాకుమారి', 'వివేకానంద',
      'कन्याकुमारी', 'विवेकानंद',
      'கன்னியாகுமரி', 'குமரி',
    ],
  },
  {
    id: 'rameswaram',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Rameswaram',
      te: 'రామేశ్వరం',
      hi: 'रामेश्वरम',
      ta: 'ராமேஸ்வரம்',
    },
    subtitle: {
      en: 'Ramanathaswamy Jyotirlinga · Pamban',
      te: 'రామనాథస్వామి జ్యోతిర్లింగం · పాంబన్',
      hi: 'रामनाथस्वामी ज्योतिर्लिंग · पंबन',
      ta: 'ராமநாதசுவாமி ஜோதிர்லிங்கம் · பாம்பன்',
    },
    waName: {
      en: 'Rameswaram',
      te: 'రామేశ్వరం',
      hi: 'रामेश्वरम',
      ta: 'ராமேஸ்வரம்',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'rameswaram', 'rameshwaram', 'ramanathaswamy', 'dhanushkodi', 'pamban', 'jyotirlinga',
      'రామేశ్వరం', 'రామేశ్వరమ్', 'ధనుష్కోడి', 'పాంబన్',
      'रामेश्वरम', 'धनुषकोडी', 'पंबन',
      'ராமேஸ்வரம்', 'ராமநாதசுவாமி', 'தனுஷ்கோடி', 'பாம்பன்',
    ],
  },
  {
    id: 'palani',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Palani Murugan Temple',
      te: 'పళని మురుగన్ ఆలయం',
      hi: 'पलानी मुरुगन मंदिर',
      ta: 'பழனி முருகன் கோவில்',
    },
    subtitle: {
      en: 'Tamil Nadu Temple Yatra',
      te: 'తమిళనాడు ఆలయ యాత్ర',
      hi: 'तमिलनाडु मंदिर यात्रा',
      ta: 'தமிழ்நாடு கோவில் யாத்திரை',
    },
    waName: {
      en: 'Palani Murugan Temple',
      te: 'పళని మురుగన్ ఆలయం',
      hi: 'पलानी मुरुगन मंदिर',
      ta: 'பழனி முருகன் கோவில்',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'palani', 'pazhani', 'murugan', 'subrahmanya', 'subramanya', 'dhandayuthapani',
      'పళని', 'మురుగన్', 'సుబ్రహ్మణ్య',
      'पलानी', 'मुरुगन', 'पलनि',
      'பழனி', 'முருகன்', 'தண்டாயுதபாணி',
    ],
  },
  {
    id: 'chidambaram',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'Chidambaram Nataraja Temple',
      te: 'చిదంబరం నటరాజ ఆలయం',
      hi: 'चिदंबरम नटराज मंदिर',
      ta: 'சிதம்பரம் நடராஜர் கோவில்',
    },
    subtitle: {
      en: 'Tamil Nadu Temple Yatra',
      te: 'తమిళనాడు ఆలయ యాత్ర',
      hi: 'तमिलनाडु मंदिर यात्रा',
      ta: 'தமிழ்நாடு கோவில் யாத்திரை',
    },
    waName: {
      en: 'Chidambaram Nataraja Temple',
      te: 'చిదంబరం నటరాజ ఆలయం',
      hi: 'चिदंबरम नटराज मंदिर',
      ta: 'சிதம்பரம் நடராஜர் கோவில்',
    },
    action: { type: 'journey', journeyId: 5 },
    aliases: [
      'chidambaram', 'chithambaram', 'nataraja', 'thillai', 'chidambara',
      'చిదంబరం', 'నటరాజ',
      'चिदंबरम', 'नटराज',
      'சிதம்பரம்', 'நடராஜர்',
    ],
  },

  // ── 06. Kerala: Backwaters, Munnar, Trivandrum, Guruvayur, Varkala, Wayanad, Alleppey, Thekkady ──
  {
    id: 'kerala',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Kerala Backwaters & Tour',
      te: 'కేరళ బ్యాక్‌వాటర్స్ & టూర్',
      hi: 'केरल बैकवाटर्स व टूर',
      ta: 'கேரளா பேக்வாட்டர்ஸ் & சுற்றுலா',
    },
    subtitle: {
      en: 'All-India · 5 – 8 Days Family Holiday',
      te: 'ఆల్-ఇండియా · 5 – 8 రోజుల కుటుంబ యాత్ర',
      hi: 'ऑल-इंडिया · 5 – 8 दिन पारिवारिक टूर',
      ta: 'ஆல்-இந்தியா · 5 – 8 நாட்கள் குடும்ப சுற்றுலா',
    },
    badge: {
      en: 'All-India',
      te: 'ఆల్-ఇండియా',
      hi: 'ऑल-इंडिया',
      ta: 'ஆல்-இந்தியா',
    },
    waName: {
      en: 'Kerala Tour (Backwaters & Hills)',
      te: 'కేరళ టూర్',
      hi: 'केरल टूर',
      ta: 'கேரளா சுற்றுலா',
    },
    action: { type: 'journey', journeyId: 6 },
    popular: true,
    aliases: [
      'kerala', 'kerela', 'keralam', 'backwaters', 'houseboat', 'kochi', 'cochin', 'gods own country',
      'కేరళ', 'బ్యాక్‌వాటర్స్', 'కొచ్చి', 'హౌస్ బోట్',
      'केरल', 'बैकवाटर्स', 'कोच्चि', 'केरला',
      'கேரளா', 'கேரளம்', 'கொச்சி', 'படகு வீடு',
    ],
  },
  {
    id: 'munnar',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Munnar Hills',
      te: 'మున్నార్ కొండలు',
      hi: 'मुन्नार हिल्स',
      ta: 'மூணார் மலைப்பகுதி',
    },
    subtitle: {
      en: 'Kerala · Tea Gardens & Hills',
      te: 'కేరళ · టీ తోటలు & కొండలు',
      hi: 'केरल · चाय बागान व पहाड़ियाँ',
      ta: 'கேரளா · தேயிலை தோட்டம்',
    },
    waName: {
      en: 'Munnar (Kerala)',
      te: 'మున్నార్ (కేరళ)',
      hi: 'मुन्नार (केरल)',
      ta: 'மூணார் (கேரளா)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'munnar', 'munar', 'munnar hills', 'tea garden', 'mattupetty',
      'మున్నార్', 'మునార్',
      'मुन्नार', 'मुनार',
      'மூணார்', 'மூனார்',
    ],
  },
  {
    id: 'trivandrum',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Padmanabhaswamy Temple (Trivandrum)',
      te: 'పద్మనాభస్వామి ఆలయం (తిరువనంతపురం)',
      hi: 'पद्मनाभस्वामी मंदिर (तिरुवनंतपुरम)',
      ta: 'பத்மநாபசுவாமி கோவில் (திருவனந்தபுரம்)',
    },
    subtitle: {
      en: 'Thiruvananthapuram · Kerala',
      te: 'తిరువనంతపురం · కేరళ',
      hi: 'तिरुवनंतपुरम · केरल',
      ta: 'திருவனந்தபுரம் · கேரளா',
    },
    waName: {
      en: 'Anantha Padmanabhaswamy Temple (Thiruvananthapuram)',
      te: 'అనంత పద్మనాభస్వామి ఆలయం (తిరువనంతపురం)',
      hi: 'अनंत पद्मनाभस्वामी मंदिर (तिरुवनंतपुरम)',
      ta: 'அனந்த பத்மநாபசுவாமி கோவில் (திருவனந்தபுரம்)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'trivandrum', 'trivendrum', 'thiruvananthapuram', 'padmanabhaswamy', 'anantha padmanabha',
      'padbhanaabha', 'anantha padmanabhaswamy', 'kovalam',
      'తిరువనంతపురం', 'ట్రివేండ్రం', 'పద్మనాభస్వామి', 'అనంత పద్మనాభ',
      'तिरुवनंतपुरम', 'त्रिवेंद्रम', 'पद्मनाभस्वामी',
      'திருவனந்தபுரம்', 'பத்மநாபசுவாமி', 'அனந்த பத்மநாப',
    ],
  },
  {
    id: 'guruvayur',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Guruvayur Temple (Thrissur)',
      te: 'గురువాయూరు ఆలయం (త్రిస్సూర్)',
      hi: 'गुरुवायूर मंदिर (त्रिशूर)',
      ta: 'குருவாயூர் கோவில் (திருச்சூர்)',
    },
    subtitle: {
      en: 'Kerala · Sri Krishna Temple',
      te: 'కేరళ · శ్రీకృష్ణ ఆలయం',
      hi: 'केरल · श्री कृष्ण मंदिर',
      ta: 'கேரளா · ஸ்ரீ கிருஷ்ணர் கோவில்',
    },
    waName: {
      en: 'Guruvayur Temple (Thrissur)',
      te: 'గురువాయూరు ఆలయం (త్రిస్సూర్)',
      hi: 'गुरुवायूर मंदिर (त्रिशूर)',
      ta: 'குருவாயூர் கோவில் (திருச்சூர்)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'guruvayur', 'guruvayoor', 'thrissur', 'trishur', 'trichur', 'guruvayurappan', 'krishna temple',
      'గురువాయూరు', 'గురువాయూర్', 'త్రిస్సూర్', 'కృష్ణ',
      'गुरुवायूर', 'त्रिशूर', 'गुरुवायुर',
      'குருவாயூர்', 'திருச்சூர்', 'குருவாயூரப்பன்',
    ],
  },
  {
    id: 'varkala',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Varkala',
      te: 'వర్కల',
      hi: 'वर्कला',
      ta: 'வர்கலா',
    },
    subtitle: {
      en: 'Kerala · Cliff Beach & Janardhana Swamy',
      te: 'కేరళ · బీచ్ & జనార్ధన స్వామి',
      hi: 'केरल · बीच व जनार्दन स्वामी',
      ta: 'கேரளா · கடற்கரை & கோவில்',
    },
    waName: {
      en: 'Varkala (Kerala)',
      te: 'వర్కల (కేరళ)',
      hi: 'वर्कला (केरल)',
      ta: 'வர்கலா (கேரளா)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'varkala', 'verkala', 'varkala beach', 'janardhana',
      'వర్కల', 'वर्कला', 'வர்கலா',
    ],
  },
  {
    id: 'wayanad',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Wayanad',
      te: 'వయనాడ్',
      hi: 'वायनाड',
      ta: 'வயநாடு',
    },
    subtitle: {
      en: 'Kerala · Hills & Forests',
      te: 'కేరళ · కొండలు & అడవులు',
      hi: 'केरल · पहाड़ियाँ व जंगल',
      ta: 'கேரளா · மலை & காடுகள்',
    },
    waName: {
      en: 'Wayanad (Kerala)',
      te: 'వయనాడ్ (కేరళ)',
      hi: 'वायनाड (केरल)',
      ta: 'வயநாடு (கேரளா)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'wayanad', 'waynad', 'wynad', 'vythiri', 'kalpetta',
      'వయనాడ్', 'वयनाड', 'வயநாடு',
    ],
  },
  {
    id: 'alleppey',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Alleppey (Alappuzha)',
      te: 'అలెప్పీ (అలప్పుజ)',
      hi: 'अल्लेप्पी (अलाप्पुझा)',
      ta: 'ஆலப்புழா (அலெப்பி)',
    },
    subtitle: {
      en: 'Kerala · Houseboat Backwaters',
      te: 'కేరళ · హౌస్‌బోట్ బ్యాక్‌వాటర్స్',
      hi: 'केरल · हाउसबोट बैकवाटर्स',
      ta: 'கேரளா · படகு வீடு',
    },
    waName: {
      en: 'Alleppey / Alappuzha (Kerala)',
      te: 'అలెప్పీ (కేరళ)',
      hi: 'अल्लेप्पी (केरल)',
      ta: 'ஆலப்புழா (கேரளா)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'alleppey', 'alleppy', 'alappuzha', 'aleppy', 'alappey', 'kumarakom', 'houseboat',
      'అలెప్పీ', 'అలప్పుజ', 'अल्लेप्पी', 'अलाप्पुझा', 'ஆலப்புழா', 'அலெப்பி',
    ],
  },
  {
    id: 'thekkady',
    img: '/images/dest-kerala.webp',
    title: {
      en: 'Thekkady',
      te: 'తెక్కడి',
      hi: 'थेक्कडी',
      ta: 'தேக்கடி',
    },
    subtitle: {
      en: 'Kerala · Periyar Wildlife & Spice Hills',
      te: 'కేరళ · పెరియార్ వన్యప్రాణి & సుగంధ తోటలు',
      hi: 'केरल · पेरियार वन्यजीव',
      ta: 'கேரளா · பெரியார் வனவிலங்கு',
    },
    waName: {
      en: 'Thekkady (Kerala)',
      te: 'తెక్కడి (కేరళ)',
      hi: 'थेक्कडी (केरल)',
      ta: 'தேக்கடி (கேரளா)',
    },
    action: { type: 'journey', journeyId: 6 },
    aliases: [
      'thekkady', 'thakkedi', 'thekadi', 'periyar', 'kumily',
      'తెక్కడి', 'పెరియార్', 'थेक्कडी', 'पेरियार', 'தேக்கடி', 'பெரியார்',
    ],
  },

  // ── 07. Hyderabad Heritage & Airport (RGIA) ──
  {
    id: 'hyderabad-airport',
    img: '/images/dest-hyderabad.webp',
    title: {
      en: 'Hyderabad Airport (RGIA) & City',
      te: 'హైదరాబాద్ ఎయిర్‌పోర్ట్ (RGIA) & నగరం',
      hi: 'हैदराबाद एयरपोर्ट (RGIA) व शहर',
      ta: 'ஹைதராபாத் விமான நிலையம் (RGIA)',
    },
    subtitle: {
      en: '24/7 Shamshabad Airport Pickup & Drop · Route Guide',
      te: '24/7 శంషాబాద్ ఎయిర్‌పోర్ట్ పికప్/డ్రాప్ · రూట్ గైడ్',
      hi: '24/7 शमशाबाद एयरपोर्ट पिकअप/ड्रॉप · रूट गाइड',
      ta: '24/7 ஷம்ஷாபாத் விமான நிலையம் · வழி வழிகாட்டி',
    },
    badge: {
      en: '24/7 Airport',
      te: '24/7 ఎయిర్‌పోర్ట్',
      hi: '24/7 एयरपोर्ट',
      ta: '24/7 விமானம்',
    },
    waName: {
      en: 'Hyderabad Shamshabad Airport (RGIA)',
      te: 'హైదరాబాద్ శంషాబాద్ ఎయిర్‌పోర్ట్ (RGIA)',
      hi: 'हैदराबाद शमशाबाद एयरपोर्ट (RGIA)',
      ta: 'ஹைதராபாத் விமான நிலையம் (RGIA)',
    },
    action: { type: 'route', slug: 'vijayawada-hyderabad-car-tempo-ongole' },
    popular: true,
    aliases: [
      'hyderabad', 'hyd', 'hyderbad', 'haiderabad', 'rgia', 'shamshabad', 'shamsabad', 'airport',
      'airport cab', 'airport taxi', 'airport drop', 'airport pickup', 'charminar', 'ramoji', 'yadadri',
      'secunderabad', 'flight pickup', 'hyd airport', 'hyderabad airport',
      'హైదరాబాద్', 'హైద్రాబాద్', 'శంషాబాద్', 'ఎయిర్‌పోర్ట్', 'ఎయిర్పోర్ట్', 'విమానాశ్రయం', 'చార్మినార్', 'యాదాద్రి',
      'हैदराबाद', 'शमशाबाद', 'एयरपोर्ट', 'हवाई अड्डा', 'चारमीनार', 'हैदराबाद एयरपोर्ट',
      'ஹைதராபாத்', 'ஷம்ஷாபாத்', 'விமான நிலையம்', 'ஏர்போர்ட்',
    ],
  },

  // ── 08. Bengaluru Airport (BLR) & Karnataka Heritage ──
  {
    id: 'bengaluru-airport',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Bengaluru Airport (BLR) & Karnataka',
      te: 'బెంగళూరు ఎయిర్‌పోర్ట్ (BLR) & కర్ణాటక',
      hi: 'बेंगलुरु एयरपोर्ट (BLR) व कर्नाटक',
      ta: 'பெங்களூரு விமான நிலையம் (BLR) & கர்நாடகா',
    },
    subtitle: {
      en: '24/7 Kempegowda Airport Pickup & Drop',
      te: '24/7 కెంపెగౌడ ఎయిర్‌పోర్ట్ పికప్ & డ్రాప్',
      hi: '24/7 केम्पेगौड़ा एयरपोर्ट पिकअप व ड्रॉप',
      ta: '24/7 கெம்பேகவுடா விமான நிலைய பிக்கப் & டிராப்',
    },
    badge: {
      en: '24/7 Airport',
      te: '24/7 ఎయిర్‌పోర్ట్',
      hi: '24/7 एयरपोर्ट',
      ta: '24/7 விமானம்',
    },
    waName: {
      en: 'Bengaluru Airport (BLR)',
      te: 'బెంగళూరు ఎయిర్‌పోర్ట్ (BLR)',
      hi: 'बेंगलुरु एयरपोर्ट (BLR)',
      ta: 'பெங்களூரு விமான நிலையம் (BLR)',
    },
    action: { type: 'journey', journeyId: 8 },
    popular: true,
    aliases: [
      'bengaluru', 'bangalore', 'banglore', 'blr', 'bglr', 'kempegowda', 'karnataka', 'airport',
      'airport cab', 'airport taxi', 'bangalore airport', 'bengaluru airport', 'blr airport',
      'బెంగళూరు', 'బెంగుళూరు', 'బెంగళూర్', 'కర్ణాటక', 'కెంపెగౌడ', 'ఎయిర్‌పోర్ట్',
      'बेंगलुरु', 'बेंगलोर', 'बैंगलोर', 'कर्नाटक', 'एयरपोर्ट',
      'பெங்களூரு', 'பெங்களூர்', 'கர்நாடகா', 'விமான நிலையம்',
    ],
  },
  {
    id: 'mysuru',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Mysuru (Mysore)',
      te: 'మైసూరు (మైసూర్)',
      hi: 'मैसूर (मैसुरु)',
      ta: 'மைசூர் (மைசூரு)',
    },
    subtitle: {
      en: 'Karnataka Heritage · Palace & Chamundi Hills',
      te: 'కర్ణాటక · ప్యాలెస్ & చాముండి హిల్స్',
      hi: 'कर्नाटक · पैलेस व चामुंडी हिल्स',
      ta: 'கர்நாடகா · அரண்மனை & சாமுண்டி மலை',
    },
    waName: {
      en: 'Mysuru (Karnataka)',
      te: 'మైసూరు (కర్ణాటక)',
      hi: 'मैसूर (कर्नाटक)',
      ta: 'மைசூர் (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'mysuru', 'mysore', 'chamundi', 'brindavan', 'mysore palace',
      'మైసూరు', 'మైసూర్', 'చాముండి',
      'मैसूर', 'मैसुरु', 'चामुंडी',
      'மைசூர்', 'மைசூரு',
    ],
  },
  {
    id: 'coorg',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Coorg (Kodagu)',
      te: 'కూర్గ్ (కొడగు)',
      hi: 'कूर्ग (कोडगु)',
      ta: 'கூர்க் (குடகு)',
    },
    subtitle: {
      en: 'Karnataka · Coffee Hills & Madikeri',
      te: 'కర్ణాటక · కాఫీ కొండలు & మడికేరి',
      hi: 'कर्नाटक · कॉफी हिल्स व मदिकेरी',
      ta: 'கர்நாடகா · காபி மலை & மடிகேரி',
    },
    waName: {
      en: 'Coorg / Kodagu',
      te: 'కూర్గ్ (కొడగు)',
      hi: 'कूर्ग (कोडगु)',
      ta: 'கூர்க் (குடகு)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'coorg', 'kodagu', 'madikeri', 'talakaveri', 'kurg',
      'కూర్గ్', 'కొడగు', 'మడికేరి',
      'कूर्ग', 'कोडगु', 'मदिकेरी',
      'கூர்க்', 'குடகு',
    ],
  },
  {
    id: 'mangaluru',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Mangaluru (Mangalore)',
      te: 'మంగళూరు (మంగళూర్)',
      hi: 'मंगलुरु (मंगलौर)',
      ta: 'மங்களூரு (மங்களூர்)',
    },
    subtitle: {
      en: 'Karnataka Coast · Heritage Tour',
      te: 'కర్ణాటక తీర ప్రాంతం',
      hi: 'कर्नाटक तटीय क्षेत्र',
      ta: 'கர்நாடகா கடற்கரை',
    },
    waName: {
      en: 'Mangaluru (Karnataka)',
      te: 'మంగళూరు (కర్ణాటక)',
      hi: 'मंगलुरु (कर्नाटक)',
      ta: 'மங்களூரு (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'mangaluru', 'mangalore', 'maglore', 'manglore', 'kudroli', 'kateel',
      'మంగళూరు', 'మంగళూర్', 'मंगलुरु', 'मंगलौर', 'மங்களூரு', 'மங்களூர்',
    ],
  },
  {
    id: 'udupi',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Udupi Sri Krishna Temple',
      te: 'ఉడుపి శ్రీకృష్ణ ఆలయం',
      hi: 'उडुपी श्री कृष्ण मंदिर',
      ta: 'உடுப்பி ஸ்ரீ கிருஷ்ணர் கோவில்',
    },
    subtitle: {
      en: 'Karnataka Coastal Pilgrimage',
      te: 'కర్ణాటక తీర పుణ్యక్షేత్రం',
      hi: 'कर्नाटक तटीय तीर्थ',
      ta: 'கர்நாடகா யாத்திரை',
    },
    waName: {
      en: 'Udupi Sri Krishna Temple',
      te: 'ఉడుపి శ్రీకృష్ణ ఆలయం',
      hi: 'उडुपी श्री कृष्ण मंदिर',
      ta: 'உடுப்பி ஸ்ரீ கிருஷ்ணர் கோவில்',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'udupi', 'uduppi', 'udipi', 'krishna matha', 'malpe', 'kollur', 'mookambika',
      'ఉడుపి', 'ఉడిపి', 'उडुपी', 'उड़पी', 'உடுப்பி',
    ],
  },
  {
    id: 'kukke-subrahmanya',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Kukke Subrahmanya Temple',
      te: 'కుక్కే సుబ్రహ్మణ్య ఆలయం',
      hi: 'कुक्के सुब्रमण्य मंदिर',
      ta: 'குக்கே சுப்ரமண்யா கோவில்',
    },
    subtitle: {
      en: 'Karnataka Heritage & Temple Circuit',
      te: 'కర్ణాటక పుణ్యక్షేత్ర సర్క్యూట్',
      hi: 'कर्नाटक मंदिर सर्किट',
      ta: 'கர்நாடகா கோவில் சுற்றுலா',
    },
    waName: {
      en: 'Kukke Subrahmanya Temple',
      te: 'కుక్కే సుబ్రహ్మణ్య ఆలయం',
      hi: 'कुक्के सुब्रमण्य मंदिर',
      ta: 'குக்கே சுப்ரமண்யா கோவில்',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'kukke subrahmanya', 'kukkisubrahmanyam', 'kukke', 'subrahmanya', 'subramanya', 'kukki',
      'కుక్కే సుబ్రహ్మణ్యం', 'కుక్కే', 'సుబ్రహ్మణ్య',
      'कुक्के सुब्रमण्य', 'कुक्के',
      'குக்கே சுப்ரமண்யா', 'குக்கே',
    ],
  },
  {
    id: 'dharmasthala',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Dharmasthala',
      te: 'ధర్మస్థల',
      hi: 'धर्मस्थल',
      ta: 'தர்மஸ்தலா',
    },
    subtitle: {
      en: 'Manjunatha Swamy Temple · Karnataka',
      te: 'మంజునాథ స్వామి ఆలయం · కర్ణాటక',
      hi: 'मंजुनाथ स्वामी मंदिर · कर्नाटक',
      ta: 'மஞ்சுநாத சுவாமி கோவில் · கர்நாடகா',
    },
    waName: {
      en: 'Dharmasthala (Karnataka)',
      te: 'ధర్మస్థల (కర్ణాటక)',
      hi: 'धर्मस्थल (कर्नाटक)',
      ta: 'தர்மஸ்தலா (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'dharmasthala', 'darmasthalam', 'dharmastala', 'dharmasthalam', 'manjunatha',
      'ధర్మస్థల', 'ధర్మస్థలం', 'మంజునాథ',
      'धर्मस्थल', 'मंजुनाथ',
      'தர்மஸ்தலா', 'மஞ்சுநாதர்',
    ],
  },
  {
    id: 'gokarna',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Gokarna',
      te: 'గోకర్ణ',
      hi: 'गोकर्ण',
      ta: 'கோகர்ணா',
    },
    subtitle: {
      en: 'Mahabaleshwar Temple & Beaches · Karnataka',
      te: 'మహాబలేశ్వర ఆలయం & బీచ్‌లు · కర్ణాటక',
      hi: 'महाबलेश्वर मंदिर व बीच · कर्नाटक',
      ta: 'மகாபலேஸ்வரர் கோவில் & கடற்கரை',
    },
    waName: {
      en: 'Gokarna (Karnataka)',
      te: 'గోకర్ణ (కర్ణాటక)',
      hi: 'गोकर्ण (कर्नाटक)',
      ta: 'கோகர்ணா (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'gokarna', 'gokarnam', 'mahabaleshwar', 'om beach', 'gokurna',
      'గోకర్ణ', 'గోకర్ణం', 'गोकर्ण', 'கோகர்ணா',
    ],
  },
  {
    id: 'dandeli',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Dandeli',
      te: 'దండేలి',
      hi: 'डांडेली',
      ta: 'தண்டேலி',
    },
    subtitle: {
      en: 'Karnataka Forest & River Adventure',
      te: 'కర్ణాటక అడవి & ప్రకృతి యాత్ర',
      hi: 'कर्नाटक जंगल व प्रकृति टूर',
      ta: 'கர்நாடகா வன சுற்றுலா',
    },
    waName: {
      en: 'Dandeli (Karnataka)',
      te: 'దండేలి (కర్ణాటక)',
      hi: 'डांडेली (कर्नाटक)',
      ta: 'தண்டேலி (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'dandeli', 'dandelee', 'dandheli', 'kali river',
      'దండేలి', 'डांडेली', 'தண்டேலி',
    ],
  },
  {
    id: 'murudeshwar',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Murudeshwar Temple',
      te: 'మురుడేశ్వర్ ఆలయం',
      hi: 'मुरुदेश्वर मंदिर',
      ta: 'முருதேஷ்வர் கோவில்',
    },
    subtitle: {
      en: 'Karnataka Coastal Shiva Temple',
      te: 'కర్ణాటక తీర శివాలయం',
      hi: 'कर्नाटक तटीय शिव मंदिर',
      ta: 'கர்நாடகா கடற்கரை சிவன் கோவில்',
    },
    waName: {
      en: 'Murudeshwar Temple (Karnataka)',
      te: 'మురుడేశ్వర్ ఆలయం (కర్ణాటక)',
      hi: 'मुरुदेश्वर मंदिर (कर्नाटक)',
      ta: 'முருதேஷ்வர் கோவில் (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'murudeshwar', 'murudeswar', 'murudeshwara', 'murdeshwar', 'shiva statue',
      'మురుడేశ్వర్', 'మురుడేశ్వర', 'मुरुदेश्वर', 'முருதேஷ்வர்',
    ],
  },
  {
    id: 'sringeri',
    img: '/images/dest-karnataka.webp',
    title: {
      en: 'Sringeri Sharada Peetham',
      te: 'శృంగేరి శారదా పీఠం',
      hi: 'श्रृंगेरी शारदा पीठम',
      ta: 'சிருங்கேரி சாரதா பீடம்',
    },
    subtitle: {
      en: 'Karnataka · Adi Shankaracharya Peetham',
      te: 'కర్ణాటక · ఆది శంకరాచార్య పీఠం',
      hi: 'कर्नाटक · आदि शंकराचार्य पीठम',
      ta: 'கர்நாடகா · ஆதி சங்கராச்சாரியர் பீடம்',
    },
    waName: {
      en: 'Sringeri Peetham (Karnataka)',
      te: 'శృంగేరి పీఠం (కర్ణాటక)',
      hi: 'श्रृंगेरी पीठम (कर्नाटक)',
      ta: 'சிருங்கேரி பீடம் (கர்நாடகா)',
    },
    action: { type: 'journey', journeyId: 8 },
    aliases: [
      'sringeri', 'sungeri', 'srungeri', 'shringeri', 'sharada peetham', 'peetam', 'horanadu',
      'శృంగేరి', 'శుంగేరి', 'శారదా పీఠం',
      'श्रृंगेरी', 'शृंगेरी', 'शारदा पीठम',
      'சிருங்கேரி', 'சுங்கேரி', 'சாரதா பீடம்',
    ],
  },

  // ── 09. Pondicherry (Puducherry), Nagore, Nagapattinam, Velankanni ──
  {
    id: 'pondicherry',
    img: '/images/dest-pondicherry.webp',
    title: {
      en: 'Puducherry (Pondicherry)',
      te: 'పుదుచ్చేరి (పాండిచ్చేరి)',
      hi: 'पुडुचेरी (पांडिचेरी)',
      ta: 'புதுச்சேரி (பாண்டிச்சேரி)',
    },
    subtitle: {
      en: 'French Quarter · Auroville · Coastal Tour',
      te: 'బీచ్‌లు · ఆరోవిల్ · తీర ప్రాంత యాత్ర',
      hi: 'फ्रेंच क्वार्टर · ऑरोविल · तटीय टूर',
      ta: 'கடற்கரை · ஆரோவில் · சுற்றுலா',
    },
    waName: {
      en: 'Puducherry / Pondicherry',
      te: 'పుదుచ్చేరి (పాండిచ్చేరి)',
      hi: 'पुडुचेरी (पांडिचेरी)',
      ta: 'புதுச்சேரி',
    },
    action: { type: 'journey', journeyId: 9 },
    popular: true,
    aliases: [
      'pondicherry', 'puducherry', 'pondy', 'pondichery', 'auroville', 'rock beach', 'white town',
      'manakula vinayagar', 'pondycherry',
      'పుదుచ్చేరి', 'పాండిచ్చేరి', 'పాండి', 'ఆరోవిల్',
      'पुडुचेरी', 'पांडिचेरी', 'पांडी', 'ऑरोविल',
      'புதுச்சேரி', 'பாண்டிச்சேரி', 'பாண்டி', 'ஆரோவில்',
    ],
  },
  {
    id: 'nagore',
    img: '/images/dest-pondicherry.webp',
    title: {
      en: 'Nagore Dargah & Nagapattinam',
      te: 'నాగూర్ దర్గా & నాగపట్నం',
      hi: 'नागोर दरगाह व नागपट्टिनम',
      ta: 'நாகூர் தர்கா & நாகப்பட்டினம்',
    },
    subtitle: {
      en: 'Tamil Nadu Coastal Pilgrimage',
      te: 'తమిళనాడు తీర పుణ్యక్షేత్రం',
      hi: 'तमिलनाडु तटीय तीर्थ',
      ta: 'தமிழ்நாடு கடற்கரை யாத்திரை',
    },
    waName: {
      en: 'Nagore Dargah & Nagapattinam',
      te: 'నాగూర్ దర్గా & నాగపట్నం',
      hi: 'नागोर दरगाह व नागपट्टिनम',
      ta: 'நாகூர் தர்கா & நாகப்பட்டினம்',
    },
    action: { type: 'journey', journeyId: 9 },
    aliases: [
      'nagore', 'nagoor', 'nagapattinam', 'naagapatnam', 'nagapatnam', 'dargah', 'nagore dargah',
      'నాగూర్', 'నాగపట్నం', 'దర్గా',
      'नागोर', 'नागपट्टिनम', 'दरगाह',
      'நாகூர்', 'நாகப்பட்டினம்', 'தர்கா',
    ],
  },
  {
    id: 'velankanni',
    img: '/images/dest-pondicherry.webp',
    title: {
      en: 'Velankanni Shrine',
      te: 'వేలాంకణ్ణి మాత ఆలయం',
      hi: 'वेलंकन्नी तीर्थस्थल',
      ta: 'வேளாங்கண்ணி மாதா ஆலயம்',
    },
    subtitle: {
      en: 'Our Lady of Good Health · Nagapattinam',
      te: 'ఆరోగ్య మాత · నాగపట్నం',
      hi: 'आरोग्य माता · नागपट्टिनम',
      ta: 'ஆரோக்கிய மாதா · நாகப்பட்டினம்',
    },
    waName: {
      en: 'Velankanni Shrine',
      te: 'వేలాంకణ్ణి మాత ఆలయం',
      hi: 'वेलंकन्नी तीर्थस्थल',
      ta: 'வேளாங்கண்ணி மாதா ஆலயம்',
    },
    action: { type: 'journey', journeyId: 9 },
    aliases: [
      'velankanni', 'velanganni', 'velangi', 'velangi amma', 'vailankanni', 'velankani', 'velankanni church',
      'arogya matha', 'nagapattinam',
      'వేలాంకణ్ణి', 'వేళంకణ్ణి', 'వేలంగి', 'ఆరోగ్య మాత',
      'वेलंकन्नी', 'वेलंकनी', 'वेलंगी', 'चर्च',
      'வேளாங்கண்ணி', 'வேலாங்கண்ணி', 'ஆரோக்கிய மாதா', 'மாதா கோவில்',
    ],
  },

  // ── 10. Weddings, Fleet, Route Guides & Core Pages ──
  {
    id: 'weddings',
    img: '/images/dest-wedding.webp',
    title: {
      en: 'Weddings & Grand Celebrations',
      te: 'పెళ్లిళ్లు & శుభకార్యాలు',
      hi: 'शादी व समारोह सेवा',
      ta: 'திருமண & விழாப் பயணங்கள்',
    },
    subtitle: {
      en: '12+1 AC Tempo & AC Cars · Local & Outstation',
      te: '12+1 ఏసీ టెంపో & కార్లు · స్థానిక & ఔట్‌స్టేషన్',
      hi: '12+1 एसी टेम्पो व कारें · स्थानीय व आउटस्टेशन',
      ta: '12+1 ஏசி டெம்போ & கார்கள் · உள்ளூர் & வெளியூர்',
    },
    waName: {
      en: 'Wedding / Function Transport',
      te: 'పెళ్లి / ఫంక్షన్ వాహన సేవ',
      hi: 'शादी / फंक्शन वाहन सेवा',
      ta: 'திருமண / விழா வாகன சேவை',
    },
    action: { type: 'journey', journeyId: 10 },
    aliases: [
      'wedding', 'marriage', 'pelli', 'kalyanam', 'shaadi', 'shadi', 'function', 'reception', 'baraat',
      'event', 'shuttle', 'tirumanam', 'thirumanam',
      'పెళ్లి', 'కళ్యాణం', 'ఫంక్షన్', 'శుభకార్యం', 'వివాహం',
      'शादी', 'विवाह', 'बरात', 'फंक्शन', 'रिसेप्शन',
      'திருமணம்', 'கல்யாணம்', 'விழா',
    ],
  },
  {
    id: 'fleet-tempo',
    img: '/images/hero-desktop.webp',
    title: {
      en: '12+1 Seater AC Force Tempo Traveller',
      te: '12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్',
      hi: '12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर',
      ta: '12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர்',
    },
    subtitle: {
      en: 'LED TV · Dual-Zone AC · All-India Permit',
      te: 'ఎల్‌ఈడీ టీవీ · డ్యూయల్-జోన్ ఏసీ · ఆల్-ఇండియా పర్మిట్',
      hi: 'एलईडी टीवी · डुअल-ज़ोन एसी · ऑल-इंडिया परमिट',
      ta: 'எல்இடி டிவி · ஏசி · ஆல்-இந்தியா பர்மிட்',
    },
    badge: {
      en: 'Fleet',
      te: 'వాహనం',
      hi: 'वाहन',
      ta: 'வாகனம்',
    },
    waName: {
      en: '12+1 Seater AC Force Tempo Traveller',
      te: '12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్',
      hi: '12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर',
      ta: '12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர்',
    },
    action: { type: 'fleet', fleetId: 'tempo-12' },
    aliases: [
      'tempo', 'tempo traveller', 'tempo traveler', 'force traveller', '12 seater', '12+1', 'van',
      'ac tempo', 'mini bus', 'coach', 'group travel', 'tempol', 'travler',
      'టెంపో', 'టెంపో ట్రావెలర్', 'ఫోర్స్', 'వ్యాన్', 'ట్రావెలర్',
      'टेम्पो', 'टेम्पो ट्रैवलर', 'टैम्पो', 'वैन', 'ट्रेवलर',
      'டெம்போ', 'டெம்போ டிராவலர்', 'வேன்',
    ],
  },
  {
    id: 'fleet-cars',
    img: '/images/dest-airport.webp',
    title: {
      en: 'AC Cars (Innova Crysta · Ertiga · Etios)',
      te: 'ఏసీ కార్లు (ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్)',
      hi: 'एसी कारें (इनोवा क्रिस्टा · अर्टिगा · इटियोस)',
      ta: 'ஏசி கார்கள் (இன்னோவா கிரிஸ்டா · எர்டிகா · எட்டியோஸ்)',
    },
    subtitle: {
      en: '4 to 7 Guests · 24/7 Chauffeur-Driven',
      te: '4 నుండి 7 మంది · 24/7 డ్రైవర్‌తో',
      hi: '4 से 7 यात्री · 24/7 ड्राइवर सहित',
      ta: '4 – 7 பயணிகள் · 24/7 ஓட்டுநருடன்',
    },
    badge: {
      en: 'Fleet',
      te: 'వాహనం',
      hi: 'वाहन',
      ta: 'வாகனம்',
    },
    waName: {
      en: 'Chauffeur-Driven AC Car (Innova / Ertiga / Etios)',
      te: 'ఏసీ కారు (ఇన్నోవా / ఎర్టిగా / ఇటియోస్)',
      hi: 'एसी कार (इनोवा / अर्टिगा / इटियोस)',
      ta: 'ஏசி கார் (இன்னோவா / எர்டிகா / எட்டியோஸ்)',
    },
    action: { type: 'fleet', fleetId: 'cars' },
    aliases: [
      'car', 'cars', 'cab', 'taxi', 'innova', 'innova crysta', 'crysta', 'ertiga', 'etios', 'sedan', 'suv',
      'ac car', 'chauffeur', 'driver', 'karr', 'kaaru',
      'కారు', 'కార్లు', 'ఇన్నోవా', 'ఎర్టిగా', 'ఇటియోస్', 'క్యాబ్', 'టాక్సీ',
      'कार', 'इनोवा', 'अर्टिगा', 'इटियोस', 'कैब', 'टैक्सी', 'गाड़ी',
      'கார்', 'இன்னோவா', 'எர்டிகா', 'எட்டியோஸ்', 'டாக்ஸி',
    ],
  },
  {
    id: 'all-india-guide',
    img: '/images/dest-arunachalam.webp',
    title: {
      en: 'All-India Tempo Traveller Packages',
      te: 'ఆల్-ఇండియా టెంపో ట్రావెలర్ ప్యాకేజీలు',
      hi: 'ऑल-इंडिया टेम्पो ट्रैवलर पैकेज',
      ta: 'ஆல்-இந்தியா டெம்போ டிராவலர் தொகுப்புகள்',
    },
    subtitle: {
      en: 'Route Guide · TN, Kerala, Karnataka & More',
      te: 'రూట్ గైడ్ · తమిళనాడు, కేరళ, కర్ణాటక & మరిన్ని',
      hi: 'रूट गाइड · तमिलनाडु, केरल, कर्नाटक व अधिक',
      ta: 'வழிகாட்டி · தமிழ்நாடு, கேரளா, கர்நாடகா',
    },
    badge: {
      en: 'Route Guide',
      te: 'రూట్ గైడ్',
      hi: 'रूट गाइड',
      ta: 'வழிகாட்டி',
    },
    waName: {
      en: 'All-India Tempo Traveller Tour',
      te: 'ఆల్-ఇండియా టెంపో టూర్',
      hi: 'ऑल-इंडिया टेम्पो टूर',
      ta: 'ஆல்-இந்தியா டெம்போ சுற்றுலா',
    },
    action: { type: 'route', slug: 'all-india-tempo-traveller-ongole' },
    aliases: [
      'all india', 'all-india', 'interstate', 'south india', 'north india', 'shirdi', 'varanasi', 'kashi',
      'tour package', 'family tour', 'yatra', 'pilgrimage', 'packages',
      'ఆల్ ఇండియా', 'షిర్డీ', 'కాశీ', 'వారణాసి', 'యాత్ర', 'టూర్', 'పుణ్యక్షేత్రాలు',
      'ऑल इंडिया', 'शिरडी', 'काशी', 'वाराणसी', 'यात्रा', 'टूर', 'तीर्थयात्रा',
      'ஆல் இந்தியா', 'சீரடி', 'காசி', 'வாரணாசி', 'யாத்திரை', 'சுற்றுலா',
    ],
  },
  {
    id: 'page-book',
    img: '/images/tempo-side-studio.webp',
    title: {
      en: 'Book a Ride / Get WhatsApp Quote',
      te: 'రైడ్ బుక్ చేయండి / వాట్సాప్ కొటేషన్',
      hi: 'राइड बुक करें / व्हाट्सएप कोटेशन',
      ta: 'முன்பதிவு / வாட்ஸ்அப் விலை',
    },
    subtitle: {
      en: 'Instant fare quote · Direct owner desk',
      te: 'తక్షణ ధర · నేరుగా యజమాని సేవ',
      hi: 'तुरंत किराया · सीधा बुकिंग डेस्क',
      ta: 'உடனடி கட்டணம் · நேரடி முன்பதிவு',
    },
    badge: {
      en: 'Page',
      te: 'పేజీ',
      hi: 'पेज',
      ta: 'பக்கம்',
    },
    waName: {
      en: 'Booking Enquiry',
      te: 'బుకింగ్ విచారణ',
      hi: 'बुकिंग पूछताछ',
      ta: 'முன்பதிவு விசாரணை',
    },
    action: { type: 'page', slug: '/book' },
    aliases: [
      'book', 'booking', 'quote', 'price', 'rate', 'fare', 'cost', 'whatsapp', 'enquiry', 'ongole',
      'బుక్', 'బుకింగ్', 'ధర', 'రేటు', 'కొటేషన్', 'ఒంగోలు',
      'बुक', 'बुकिंग', 'किराया', 'रेट', 'कोटेशन', 'ओंगोल',
      'முன்பதிவு', 'கட்டணம்', 'விலை', 'ஓங்கோல்',
    ],
  },
  {
    id: 'page-contact',
    img: '/images/driver-with-van.webp',
    title: {
      en: 'Contact Sri Sai Travels Ongole',
      te: 'సంప్రదించండి - శ్రీ సాయి ట్రావెల్స్ ఒంగోలు',
      hi: 'संपर्क करें - श्री साईं ट्रैवल्स ओंगोल',
      ta: 'தொடர்பு - ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல்',
    },
    subtitle: {
      en: 'Bhagyanagar 1st Line, Ongole · +91 94925 49639 · 24/7',
      te: 'భాగ్యనగర్ 1st లైన్, ఒంగోలు · +91 94925 49639 · 24/7',
      hi: 'भाग्यनगर 1st लाइन, ओंगोल · +91 94925 49639 · 24/7',
      ta: 'பாக்யநகர் 1st லைன், ஓங்கோல் · +91 94925 49639 · 24/7',
    },
    badge: {
      en: 'Page',
      te: 'పేజీ',
      hi: 'पेज',
      ta: 'பக்கம்',
    },
    waName: {
      en: 'Contact / Phone Enquiry',
      te: 'సంప్రదించండి',
      hi: 'संपर्क पूछताछ',
      ta: 'தொடர்பு',
    },
    action: { type: 'page', slug: '/contact' },
    aliases: [
      'contact', 'phone', 'number', 'address', 'location', 'map', 'trunk road', 'vasu', 'call', 'email',
      'సంప్రదించండి', 'ఫోన్', 'నంబర్', 'అడ్రస్', 'వాసు',
      'संपर्क', 'फोन', 'नंबर', 'पता', 'वासु',
      'தொடர்பு', 'எண்', 'முகவரி', 'வாசு',
    ],
  },
];

// Precompute phonetic indexes once at module load for instant (<1ms) keystroke response
const PLACE_MAP = new Map<string, SearchPlace>(SEARCH_PLACES.map((p) => [p.id, p]));
const PREPARED_PLACES = prepareSearchDocuments(
  SEARCH_PLACES.map((p) => ({
    id: p.id,
    primaryTerms: [p.title.en, p.title.te, p.title.hi, p.title.ta],
    terms: [
      p.subtitle.en,
      p.subtitle.te,
      p.subtitle.hi,
      p.subtitle.ta,
      ...p.aliases,
    ],
  }))
);

const TOP_PICK_IDS = ['srisailam', 'tirupati', 'arunachalam'] as const;

export const POPULAR_PLACES: SearchPlace[] = TOP_PICK_IDS.map((id) =>
  PLACE_MAP.get(id)
).filter((p): p is SearchPlace => Boolean(p));

export interface PlaceSearchResult {
  place: SearchPlace;
  score: number;
  fuzzyOnly: boolean;
}

export function searchPlaces(query: string, limit = 10): PlaceSearchResult[] {
  const hits: SearchMatch[] = runFuzzySearch(query, PREPARED_PLACES, limit);
  if (hits.length === 0) return [];
  const top = hits[0];
  const hasExactTop = !top.fuzzyOnly;
  const out: PlaceSearchResult[] = [];

  for (const hit of hits) {
    // 1. When we already have a strong exact/phonetic hit (e.g. "wayenad" -> Wayanad),
    //    drop weak fuzzy noise (e.g. Vadapalli, Tirupati, Srisailam) completely.
    if (hasExactTop && hit.fuzzyOnly && hit.score < Math.max(55, top.score * 0.72)) {
      continue;
    }
    // 2. When all hits are fuzzy typos (e.g. "mudurai" -> Madurai 49),
    //    drop far-weaker unrelated tail matches (e.g. Murudeshwar/Pondicherry 30).
    if (!hasExactTop && hit.score < top.score * 0.75) {
      continue;
    }
    // 3. Always drop ultra-weak matches once a stronger exact match exists.
    if (hasExactTop && top.score >= 120 && hit.score < top.score * 0.42) {
      continue;
    }
    const place = PLACE_MAP.get(hit.id);
    if (place) {
      out.push({ place, score: hit.score, fuzzyOnly: hit.fuzzyOnly });
    }
  }
  return out;
}
