import type { Lang } from './translations';

export type GallerySectionKey =
  | 'srisailam'
  | 'tirupati'
  | 'vijayawada'
  | 'godavari'
  | 'arunachalam'
  | 'kerala'
  | 'hyderabad'
  | 'karnataka'
  | 'pondicherry'
  | 'weddings'
  | 'fleet';

export interface SectionPhoto {
  id: string;
  src: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
}

export interface GallerySectionMeta {
  key: GallerySectionKey;
  journeyId?: number;
  label: Record<Lang, string>;
  photos: SectionPhoto[];
}

/**
 * Future bulk photo drop-in folders:
 * Drop real trip photos into `src/assets/gallery/<section-key>/` (e.g. `srisailam/`, `tirupati/`, etc.)
 * and Vite will automatically append them ONLY to that section's individual gallery — zero code edits!
 */
const AUTO_SECTION_UPLOADS = import.meta.glob(
  '../assets/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const formatFilenameTitle = (path: string) => {
  const base = path.split('/').pop() ?? 'Trip Photo';
  return base
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
};

const p = (
  section: GallerySectionKey,
  num: number,
  en: string,
  te: string,
  ta: string,
  hi: string,
  subEn: string,
  subTe: string,
  subTa: string,
  subHi: string
): SectionPhoto => ({
  id: `${section}-${String(num).padStart(2, '0')}`,
  src: `/images/gallery/${section}/${String(num).padStart(2, '0')}.webp`,
  title: { en, te, ta, hi },
  subtitle: { en: subEn, te: subTe, ta: subTa, hi: subHi },
});

export const SECTION_GALLERIES: GallerySectionMeta[] = [
  {
    key: 'srisailam',
    journeyId: 1,
    label: { en: 'Srisailam', te: 'శ్రీశైలం', ta: 'ஸ்ரீசைலம்', hi: 'श्रीशैलम' },
    photos: [
      p('srisailam', 1, 'Srisailam Mallikarjuna Temple', 'శ్రీశైలం మల్లికార్జున ఆలయం', 'ஸ்ரீசைலம் மல்லிகார்ஜுன கோவில்', 'श्रीशैलम मल्लिकार्जुन मंदिर', 'Srisailam · ~20 trips/month', 'శ్రీశైలం · నెలకు ~20 ట్రిప్‌లు', 'ஸ்ரீசைலம் · மாதம் ~20 பயணங்கள்', 'श्रीशैलम · ~20 यात्राएँ/माह'),
      p('srisailam', 2, 'Jogulamba Shakti Peetham (Alampur)', 'జోగులాంబ శక్తి పీఠం (అలంపూర్)', 'ஜோகுலாம்பா சக்தி பீடம் (ஆலம்பூர்)', 'जोगुलम्बा शक्ति पीठ (आलमपुर)', 'Srisailam Pilgrimage Circuit', 'శ్రీశైలం పుణ్యక్షేత్ర సర్క్యూట్', 'ஸ்ரீசைலம் யாத்திரை', 'श्रीशैलम तीर्थ सर्किट'),
      p('srisailam', 3, 'Mantralayam Raghavendra Swamy', 'మంత్రాలయం రాఘవేంద్ర స్వామి', 'மந்திராலயம் ராகவேந்திரர்', 'मंत्रालयम राघवेंद्र स्वामी', 'Mantralayam Temple', 'మంత్రాలయం ఆలయం', 'மந்திராலயம் கோவில்', 'मंत्रालयम मंदिर'),
      p('srisailam', 4, 'Yaganti Uma Maheswara Temple', 'యాగంటి ఉమామహేశ్వర ఆలయం', 'யாகந்தி உமா மகேஸ்வரர் கோவில்', 'यागंती उमा महेश्वर मंदिर', 'Rayalaseema Circuit', 'రాయలసీమ సర్క్యూట్', 'ராயலசீமா சுற்றுலா', 'रायलसीमा सर्किट'),
      p('srisailam', 5, 'Mahanandi & Ahobilam', 'మహానంది & అహోబిలం', 'மகாநந்தி & அஹோபிலம்', 'महानंदी व अहोबिलम', 'Nallamala Sacred Shrines', 'నల్లమల పవిత్ర క్షేత్రాలు', 'நல்லமலை புனித தலங்கள்', 'नल्लमला पवित्र मंदिर'),
    ],
  },
  {
    key: 'tirupati',
    journeyId: 2,
    label: { en: 'Tirupati', te: 'తిరుపతి', ta: 'திருப்பதி', hi: 'तिरुपति' },
    photos: [
      p('tirupati', 1, 'Padmavathi Ammavari Temple', 'పద్మావతి అమ్మవారి ఆలయం', 'பத்மாவதி அம்மன் கோவில்', 'पद्मावती अम्मावारी मंदिर', 'Tiruchanur · Tirupati', 'తిరుచానూరు · తిరుపతి', 'திருச்சானூர் · திருப்பதி', 'तिरुचनूर · तिरुपति'),
      p('tirupati', 2, 'Tirumala Venkateswara Temple', 'తిరుమల వేంకటేశ్వర ఆలయం', 'திருமலை வெங்கடேஸ்வரர் கோவில்', 'तिरुमला वेंकटेश्वर मंदिर', 'Seven Hills Darshan', 'ఏడు కొండల దర్శనం', 'ஏழுமலையான் தரிசனம்', 'सात पहाड़ियाँ दर्शन'),
      p('tirupati', 3, 'Tirumala Hills & Ghat View', 'తిరుమల కొండల దృశ్యం', 'திருமலை மலைப்பகுதி', 'तिरुमला पहाड़ी दृश्य', 'Scenic Overnight AC Trip', 'సుందరమైన ఘాట్ మార్గం', 'அழகான மலைப்பாதை', 'सुंदर घाट मार्ग'),
      p('tirupati', 4, 'Kapila Theertham Waterfalls', 'కపిల తీర్థం జలపాతం', 'கபில தீர்த்தம் நீர்வீழ்ச்சி', 'कपिल तीर्थम झरना', 'Tirupati Nearby Shrine', 'తిరుపతి సమీప క్షేత్రం', 'திருப்பதி அருகிலுள்ள தலம்', 'तिरुपति नजदीकी स्थल'),
      p('tirupati', 5, 'Talakona Forest & Waterfalls', 'తలకోన అడవి & జలపాతం', 'தலகோனா வனம் & நீர்வீழ்ச்சி', 'तलकोना जंगल व झरना', 'Nature & Temple Trip', 'ప్రకృతి & ఆలయ యాత్ర', 'இயற்கை & கோவில் பயணம்', 'प्रकृति व मंदिर यात्रा'),
    ],
  },
  {
    key: 'vijayawada',
    journeyId: 3,
    label: { en: 'Vijayawada', te: 'విజయవాడ', ta: 'விஜயவாடா', hi: 'विजयवाड़ा' },
    photos: [
      p('vijayawada', 1, 'Amaravathi Amaralingeswara Temple', 'అమరావతి అమరలింగేశ్వర ఆలయం', 'அமராவதி அமரலிங்கேஸ்வரர் கோவில்', 'अमरावती अमरलिंगेश्वर मंदिर', 'Vijayawada Circuit', 'విజయవాడ సర్క్యూట్', 'விஜயவாடா சுற்றுலா', 'विजयवाड़ा सर्किट'),
      p('vijayawada', 2, 'Kanaka Durga Temple', 'కనకదుర్గమ్మ ఆలయం', 'கனகதுர்க்கை கோவில்', 'कनकदुर्गा मंदिर', 'Indrakeeladri · Vijayawada', 'ఇంద్రకీలాద్రి · విజయవాడ', 'இந்திரகீலாத்ரி · விஜயவாடா', 'इंद्रकीलाद्री · विजयवाड़ा'),
      p('vijayawada', 3, 'Prakasam Barrage', 'ప్రకాశం బ్యారేజ్', 'பிரகாசம் தடுப்பணை', 'प्रकाशम बैराज', 'Krishna River · Vijayawada', 'కృష్ణా నది · విజయవాడ', 'கிருஷ்ணா நதி · விஜயவாடா', 'कृष्णा नदी · विजयवाड़ा'),
      p('vijayawada', 4, 'Undavalli Rock-Cut Caves', 'ఉండవల్లి గుహలు', 'உண்டவல்லி குகைகள்', 'उंडावल्ली गुफाएँ', 'Near Vijayawada', 'విజయవాడ సమీపంలో', 'விஜயவாடா அருகில்', 'विजयवाड़ा के पास'),
      p('vijayawada', 5, 'Bhavani Island & Krishna River', 'భవానీ ద్వీపం & కృష్ణా నది', 'பவானி தீவு & கிருஷ்ணா நதி', 'भवानी द्वीप व कृष्णा नदी', 'Same-Day Family Return', 'ఒకే రోజు కుటుంబ ప్రయాణం', 'ஒரே நாள் குடும்ப பயணம்', 'उसी दिन पारिवारिक वापसी'),
    ],
  },
  {
    key: 'godavari',
    journeyId: 4,
    label: { en: 'Annavaram', te: 'అన్నవరం', ta: 'அன்னவரம்', hi: 'अन्नवरम' },
    photos: [
      p('godavari', 1, 'Dwaraka Tirumala Temple', 'ద్వారకా తిరుమల ఆలయం', 'துவாரகா திருமலை கோவில்', 'द्वारका तिरुमला मंदिर', 'Chinna Tirupati · Eluru', 'చిన్న తిరుపతి · ఏలూరు', 'சின்ன திருப்பதி · ஏலூர்', 'चिन्ना तिरुपति · एलुरु'),
      p('godavari', 2, 'Vadapalli Venkateswara Swamy Temple', 'వాడపల్లి వేంకటేశ్వర స్వామి ఆలయం', 'வாடபள்ளி வெங்கடேஸ்வரர் கோவில்', 'वाडपल्ली वेंकटेश्वर स्वामी मंदिर', 'Konaseema Pilgrimage Stop', 'కోనసీమ పుణ్యక్షేత్రం', 'கோனசீமா புண்ணிய தலம்', 'कोनसीमा तीर्थस्थल'),
      p('godavari', 3, 'Draksharamam Temple', 'ద్రాక్షారామం ఆలయం', 'திராக்ஷாராமம் கோவில்', 'द्राक्षारामम मंदिर', 'Pancharama Kshetram', 'పంచారామ క్షేత్రం', 'பஞ்சாராம தலம்', 'पंचाराम क्षेत्र'),
      p('godavari', 4, 'Pithapuram Temple', 'పిఠాపురం ఆలయం', 'பிதாபுரம் கோவில்', 'पीठापुरम मंदिर', 'Datta Peetham Circuit', 'దత్త పీఠం సర్క్యూట్', 'தத்த பீடம் சுற்றுலா', 'दत्त पीठम सर्किट'),
      p('godavari', 5, 'Annavaram Satyanarayana Temple', 'అన్నవరం సత్యనారాయణ ఆలయం', 'அன்னவரம் சத்யநாராயணர் கோவில்', 'अन्नवरम सत्यनारायण मंदिर', 'Dwaraka Tirumala & Annavaram', 'ద్వారకా తిరుమల & అన్నవరం', 'துவாரகா திருமலை & அன்னவரம்', 'द्वारका तिरुमला व अन्नवरम'),
    ],
  },
  {
    key: 'arunachalam',
    journeyId: 5,
    label: { en: 'Arunachalam', te: 'అరుణాచలం', ta: 'அருணாசலம்', hi: 'अरुणाचलम' },
    photos: [
      p('arunachalam', 1, 'Kanchipuram Temple', 'కాంచీపురం ఆలయం', 'காஞ்சிபுரம் கோவில்', 'कांचीपुरम मंदिर', 'Tamil Nadu Temple Yatra', 'తమిళనాడు ఆలయ యాత్ర', 'தமிழ்நாடு கோவில் யாத்திரை', 'तमिलनाडु मंदिर यात्रा'),
      p('arunachalam', 2, 'Sripuram Golden Temple', 'శ్రీపురం గోల్డెన్ టెంపుల్', 'ஸ்ரீபுரம் தங்கக் கோவில்', 'श्रीपुरम गोल्डन टेम्पल', 'Vellore · Tamil Nadu', 'వెల్లూరు · తమిళనాడు', 'வேலூர் · தமிழ்நாடு', 'वेल्लोर · तमिलनाडु'),
      p('arunachalam', 3, 'Arunachalam (Thiruvannamalai)', 'అరుణాచలం (తిరువణ్ణామలై)', 'அருணாசலம் (திருவண்ணாமலை)', 'अरुणाचलम (तिरुवन्नामलाई)', 'Girivalam Pilgrimage', 'గిరి ప్రదక్షిణ యాత్ర', 'கிரிவலம் யாத்திரை', 'गिरिवलम यात्रा'),
      p('arunachalam', 4, 'Rameswaram Temple', 'రామేశ్వరం ఆలయం', 'ராமேஸ்வரம் கோவில்', 'रामेश्वरम मंदिर', 'Ramanathaswamy Jyotirlinga', 'రామనాథస్వామి జ్యోతిర్లింగం', 'ராமநாதசுவாமி ஜோதிர்லிங்கம்', 'रामनाथस्वामी ज्योतिर्लिंग'),
      p('arunachalam', 5, 'Madurai Meenakshi Temple', 'మధురై మీనాక్షి ఆలయం', 'மதுரை மீனாட்சி கோவில்', 'मदुरै मीनाक्षी मंदिर', 'Kanyakumari · Madurai · Palani', 'కన్యాకుమారి · మధురై · పళని', 'கன்னியாகுமரி · மதுரை · பழனி', 'कन्याकुमारी · मदुरै · पलानी'),
    ],
  },
  {
    key: 'kerala',
    journeyId: 6,
    label: { en: 'Kerala', te: 'కేరళ', ta: 'கேரளா', hi: 'केरल' },
    photos: [
      p('kerala', 1, 'Wayanad Hills', 'వయనాడ్ కొండలు', 'வயநாடு மலைப்பகுதி', 'वायनाड हिल्स', 'North Kerala Nature', 'ఉత్తర కేరళ ప్రకృతి', 'வட கேரளா இயற்கை', 'उत्तरी केरल प्रकृति'),
      p('kerala', 2, 'Guruvayur Temple (Thrissur)', 'గురువాయూరు ఆలయం (త్రిశ్శూర్)', 'குருவாயூர் கோவில் (திருச்சூர்)', 'गुरुवायूर मंदिर (त्रिशूर)', 'Sri Krishna Kshetram', 'శ్రీకృష్ణ క్షేత్రం', 'ஸ்ரீ கிருஷ்ணர் தலம்', 'श्री कृष्ण क्षेत्र'),
      p('kerala', 3, 'Munnar Tea Plantations', 'మున్నార్ టీ తోటలు', 'மூணார் தேயிலை தோட்டம்', 'मुन्नार चाय बागान', 'Munnar Hills · Kerala', 'మున్నార్ హిల్స్ · కేరళ', 'மூணார் · கேரளா', 'मुन्नार हिल्स · केरल'),
      p('kerala', 4, 'Alleppey Backwaters Houseboat', 'అలెప్పీ బ్యాక్‌వాటర్స్ హౌస్‌బోట్', 'ஆலப்புழா படகு வீடு', 'अल्लेप्पी बैकवाटर्स हाउसबोट', 'Alappuzha · Kerala', 'అలప్పుజ · కేరళ', 'ஆலப்புழா · கேரளா', 'अलाप्पुझा · केरल'),
      p('kerala', 5, 'Padmanabhaswamy Temple', 'పద్మనాభస్వామి ఆలయం', 'பத்மநாபசுவாமி கோவில்', 'पद्मनाभस्वामी मंदिर', 'Thiruvananthapuram · Kerala', 'తిరువనంతపురం · కేరళ', 'திருவனந்தபுரம் · கேரளா', 'तिरुवनंतपुरम · केरल'),
    ],
  },
  {
    key: 'hyderabad',
    journeyId: 7,
    label: { en: 'Hyderabad', te: 'హైదరాబాద్', ta: 'ஹைதராபாத்', hi: 'हैदराबाद' },
    photos: [
      p('hyderabad', 1, 'Shamshabad Airport (RGIA)', 'శంషాబాద్ ఎయిర్‌పోర్ట్ (RGIA)', 'ஷம்ஷாபாத் விமான நிலையம் (RGIA)', 'शमशाबाद एयरपोर्ट (RGIA)', 'Primary: 24/7 Pickup & Drop', 'ప్రధానం: 24/7 పికప్ & డ్రాప్', 'முதன்மை: 24/7 பிக்கப் & டிராப்', 'मुख्य: 24/7 पिकअप व ड्रॉप'),
      p('hyderabad', 2, 'Charminar', 'చార్మినార్', 'சார்மினார்', 'चारमीनार', 'Heritage Sightseeing (On Request)', 'విజ్ఞప్తిపై హైదరాబాద్ దర్శనం', 'கோரிக்கையின் பேரில் சுற்றுலா', 'अनुरोध पर दर्शन'),
      p('hyderabad', 3, 'Golconda Fort', 'గోల్కొండ కోట', 'கோல்கொண்டா கோட்டை', 'गोलकुंडा किला', 'Hyderabad Heritage', 'హైదరాబాద్ వారసత్వం', 'ஹைதராபாத் பாரம்பரியம்', 'हैदराबाद विरासत'),
      p('hyderabad', 4, 'Hussain Sagar Lake', 'హుస్సేన్ సాగర్ సరస్సు', 'உசேன் சாகர் ஏரி', 'हुसैन सागर झील', 'Hyderabad City Tour', 'హైదరాబాద్ సిటీ టూర్', 'ஹைதராபாத் சுற்றுலா', 'हैदराबाद सिटी टूर'),
      p('hyderabad', 5, 'Birla Mandir', 'బిర్లా మందిర్', 'பிர்லா மந்திர்', 'बिरला मंदिर', 'Evening Darshan', 'సాయంత్రం దర్శనం', 'மாலை தரிசனம்', 'शाम का दर्शन'),
    ],
  },
  {
    key: 'karnataka',
    journeyId: 8,
    label: { en: 'Karnataka', te: 'కర్ణాటక', ta: 'கர்நாடகா', hi: 'कर्नाटक' },
    photos: [
      p('karnataka', 1, 'Kempegowda Airport (BLR)', 'కెంపేగౌడ ఎయిర్‌పోర్ట్ (BLR)', 'கெம்பேகவுடா விமான நிலையம் (BLR)', 'केम्पेगौड़ा एयरपोर्ट (BLR)', 'Primary: 24/7 Pickup & Drop', 'ప్రధానం: 24/7 పికప్ & డ్రాప్', 'முதன்மை: 24/7 பிக்கப் & டிராப்', 'मुख्य: 24/7 पिकअप व ड्रॉप'),
      p('karnataka', 2, 'Mysuru Palace', 'మైసూరు ప్యాలెస్', 'மைசூர் அரண்மனை', 'मैसूर पैलेस', 'Karnataka Heritage Tour', 'కర్ణాటక హెరిటేజ్ టూర్', 'கர்நாடகா சுற்றுலா', 'कर्नाटक हेरिटेज टूर'),
      p('karnataka', 3, 'Coorg Hills & Abbey Falls', 'కూర్గ్ కొండలు & అబ్బే జలపాతం', 'கூர்க் மலை & அபே நீர்வீழ்ச்சி', 'कूर्ग हिल्स व एबी झरना', 'Kodagu · Karnataka', 'కొడగు · కర్ణాటక', 'குடகு · கர்நாடகா', 'कोडगु · कर्नाटक'),
      p('karnataka', 4, 'Murudeshwar Temple', 'మురుడేశ్వర్ ఆలయం', 'முருதேஷ்வர் கோவில்', 'मुरुदेश्वर मंदिर', 'Coastal Karnataka Pilgrimage', 'కర్ణాటక తీర పుణ్యక్షేత్రం', 'கர்நாடகா கடற்கரை தலம்', 'कर्नाटक तटीय तीर्थ'),
      p('karnataka', 5, 'Sringeri Sharada Peetham', 'శృంగేరి శారదా పీఠం', 'சிருங்கேரி சாரதா பீடம்', 'श्रृंगेरी शारदा पीठम', 'Sacred Karnataka Circuit', 'కర్ణాటక ఆలయ యాత్ర', 'கர்நாடகா கோவில் யாத்திரை', 'कर्नाटक मंदिर यात्रा'),
    ],
  },
  {
    key: 'pondicherry',
    journeyId: 9,
    label: { en: 'Pondicherry', te: 'పాండిచ్చేరి', ta: 'புதுச்சேரி', hi: 'पुडुचेरी' },
    photos: [
      p('pondicherry', 1, 'Puducherry Promenade Beach', 'పుదుచ్చేరి బీచ్ రోడ్', 'புதுச்சேரி கடற்கரை', 'पुडुचेरी प्रोमेनेड बीच', 'Coromandel Coast', 'తూర్పు తీర ప్రాంతం', 'கிழக்கு கடற்கரை', 'पूर्वी तट'),
      p('pondicherry', 2, 'White Town Heritage Streets', 'వైట్ టౌన్ వీధులు', 'வெள்ளை நகரம்', 'व्हाइट टाउन पुडुचेरी', 'Puducherry Sightseeing', 'పుదుచ్చేరి సందర్శన', 'புதுச்சேரி சுற்றுலா', 'पुडुचेरी दर्शन'),
      p('pondicherry', 3, 'Auroville Matrimandir', 'ఆరోవిల్ మాతృమందిర్', 'ஆரோவில் மாத்ரிமந்திர்', 'ऑरोविल मातृमंदिर', 'Near Puducherry', 'పుదుచ్చేరి సమీపంలో', 'புதுச்சேரி அருகில்', 'पुडुचेरी के पास'),
      p('pondicherry', 4, 'Nagore Dargah', 'నాగూర్ దర్గా', 'நாகூர் தர்கா', 'नागोर दरगाह', 'Nagapattinam Coast', 'నాగపట్నం తీరం', 'நாகப்பட்டினம் கடற்கரை', 'नागपट्टिनम तट'),
      p('pondicherry', 5, 'Velankanni Shrine', 'వేలాంకణ్ణి మాత ఆలయం', 'வேளாங்கண்ணி மாதா ஆலயம்', 'वेलंकन्नी तीर्थस्थल', 'Our Lady of Good Health', 'ఆరోగ్య మాత పుణ్యక్షేత్రం', 'ஆரோக்கிய மாதா ஆலயம்', 'आरोग्य माता तीर्थ'),
    ],
  },
  {
    key: 'weddings',
    journeyId: 10,
    label: { en: 'Weddings', te: 'పెళ్లిళ్లు', ta: 'திருமணங்கள்', hi: 'शादी / समारोह' },
    photos: [
      {
        id: 'weddings-01',
        src: '/images/dest-wedding.webp',
        title: {
          en: 'Venue Pickup & Drop Service',
          te: 'కళ్యాణ మండపం పికప్ & డ్రాప్',
          ta: 'மண்டப பிக்கப் & டிராப் சேவை',
          hi: 'विवाह स्थल पिकअप व ड्रॉप सेवा',
        },
        subtitle: {
          en: 'Marriages, Receptions & Grand Celebrations',
          te: 'పెళ్లిళ్లు, రిసెప్షన్లు & శుభకార్యాలు',
          ta: 'திருமணம், வரவேற்பு & விசேஷ விழாக்கள்',
          hi: 'शादी, रिसेप्शन व भव्य समारोह',
        },
      },
      {
        id: 'weddings-02',
        src: '/images/hero-desktop.webp',
        title: {
          en: '12+1 Seater AC Tempo Traveller',
          te: '12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్',
          ta: '12+1 சீட்டர் ஏசி டெம்போ டிராவலர்',
          hi: '12+1 सीटर एसी टेम्पो ट्रैवलर',
        },
        subtitle: {
          en: 'AP16 TQ 1010 · Group Guest Transfers',
          te: 'AP16 TQ 1010 · అతిథుల గ్రూప్ రవాణా',
          ta: 'AP16 TQ 1010 · விருந்தினர் குழு பயணம்',
          hi: 'AP16 TQ 1010 · मेहमानों के लिए ग्रुप सेवा',
        },
      },
      {
        id: 'weddings-03',
        src: '/images/tempo-interior-pro.webp',
        title: {
          en: 'Chilled AC Push-Back Cabin',
          te: 'చల్లని ఏసీ పుష్-బ్యాక్ క్యాబిన్',
          ta: 'குளிர்ந்த ஏசி சாய்வு இருக்கைகள்',
          hi: 'आरामदायक एसी पुश-बैक केबिन',
        },
        subtitle: {
          en: 'Comfort for Families & Senior Guests',
          te: 'కుటుంబ సభ్యులు & పెద్దల సౌకర్యం కోసం',
          ta: 'குடும்பம் & மூத்தோருக்கு வசதியானது',
          hi: 'परिवार व बुजुर्गों की आरामदायक यात्रा',
        },
      },
      p('weddings', 4, 'Toyota Innova Crysta (AC)', 'టయోటా ఇన్నోవా క్రిస్టా (ఏసీ)', 'டொயோட்டா இன்னோவா கிரிஸ்டா (ஏசி)', 'टोयोटा इनोवा क्रिस्टा (एसी)', 'Family & Reception Pickup/Drop', 'కుటుంబం & రిసెప్షన్ పికప్/డ్రాప్', 'குடும்பம் & வரவேற்பு பிக்கப்/டிராப்', 'परिवार व रिसेप्शन पिकअप/ड्रॉप'),
      p('weddings', 5, 'Toyota Etios AC Sedan', 'టయోటా ఇటియోస్ ఏసీ సెడాన్', 'டொயோட்டா எட்டியோஸ் ஏசி செடான்', 'टोयोटा इटियोस एसी सेडान', 'Local & Outstation Venue Service', 'స్థానిక & ఔట్‌స్టేషన్ వేడుకల సేవ', 'உள்ளூர் & வெளியூர் விழா சேவை', 'स्थानीय व आउटस्टेशन समारोह सेवा'),
    ],
  },
  {
    key: 'fleet',
    label: { en: 'Our Fleet', te: 'మా వాహనాలు', ta: 'வாகனங்கள்', hi: 'हमारे वाहन' },
    photos: [
      {
        id: 'fleet-01',
        src: '/images/hero-desktop.webp',
        title: {
          en: 'Force Tempo Traveller on Ghat Road',
          te: 'ఘాట్ రోడ్‌లో ఫోర్స్ టెంపో ట్రావెలర్',
          ta: 'மலைப்பாதையில் போர்ஸ் டெம்போ டிராவலர்',
          hi: 'घाट रोड पर फोर्स टेम्पो ट्रैवलर',
        },
        subtitle: {
          en: 'AP16 TQ 1010 · 12+1 Seater AC',
          te: 'AP16 TQ 1010 · 12+1 సీటర్ ఏసీ',
          ta: 'AP16 TQ 1010 · 12+1 சீட்டர் ஏசி',
          hi: 'AP16 TQ 1010 · 12+1 सीटर एसी',
        },
      },
      {
        id: 'fleet-02',
        src: '/images/hero-mobile-card.webp',
        title: {
          en: 'Sri Sai Travels Flagship Coach',
          te: 'శ్రీ సాయి ట్రావెల్స్ ప్రధాన కోచ్',
          ta: 'ஸ்ரீ சாய் டிராவல்ஸ் முதன்மை வேன்',
          hi: 'श्री साईं ट्रैवल्स प्रमुख कोच',
        },
        subtitle: {
          en: 'LED TV · Dual-Zone AC · All-India Permit',
          te: 'ఎల్‌ఈడీ టీవీ · ఏసీ · ఆల్-ఇండియా పర్మిట్',
          ta: 'எல்இடி டிவி · ஏசி · ஆல்-இந்தியா பர்மிட்',
          hi: 'एलईडी टीवी · एसी · ऑल-इंडिया परमिट',
        },
      },
      {
        id: 'fleet-03',
        src: '/images/tempo-interior-pro.webp',
        title: {
          en: 'Luxury Two-Tone AC Cabin',
          te: 'లగ్జరీ టూ-టోన్ ఏసీ క్యాబిన్',
          ta: 'சொகுசு டூ-டோன் ஏசி கேபின்',
          hi: 'लक्ज़री टू-टोन एसी केबिन',
        },
        subtitle: {
          en: 'Push-Back Seats · Privacy Curtains',
          te: 'పుష్-బ్యాక్ సీట్లు · కర్టన్లు',
          ta: 'சாய்வு இருக்கைகள் · திரைச்சீலைகள்',
          hi: 'पुश-बैक सीटें · पर्दे',
        },
      },
      {
        id: 'fleet-04',
        src: '/images/driver-with-van.webp',
        title: {
          en: 'Vasu & Sri Sai Travels Team',
          te: 'వాసు గారు & శ్రీ సాయి ట్రావెల్స్ బృందం',
          ta: 'வாசு & ஸ்ரீ சாய் டிராவல்ஸ் குழு',
          hi: 'वासु जी और श्री साईं ट्रैवल्स टीम',
        },
        subtitle: {
          en: '30+ Years Experience · Direct Owner Service',
          te: '30+ ఏళ్ల అనుభవం · నేరుగా ఓనర్ సేవ',
          ta: '30+ ஆண்டுகள் · நேரடி சேவை',
          hi: '30+ वर्ष अनुभव · सीधी मालिक सेवा',
        },
      },
      {
        id: 'fleet-05',
        src: '/images/dest-airport.webp',
        title: {
          en: 'Chauffeur-Driven AC Cars',
          te: 'డ్రైవర్‌తో కూడిన ఏసీ కార్లు',
          ta: 'ஓட்டுநருடன் ஏசி கார்கள்',
          hi: 'ड्राइवर सहित एसी कारें',
        },
        subtitle: {
          en: 'Innova Crysta · Ertiga · Etios · 24/7 Airport',
          te: 'ఇన్నోవా క్రిస్టా · ఎర్టిగా · ఇటియోస్ · 24/7 ఎయిర్‌పోర్ట్',
          ta: 'இன்னோவா கிரிஸ்டா · எர்டிகா · எட்டியோஸ்',
          hi: 'इनोवा क्रिस्टा · अर्टिगा · इटियोस · 24/7 एयरपोर्ट',
        },
      },
    ],
  },
];

// Index auto-dropped real client uploads per section key
const UPLOAD_MAP = new Map<string, SectionPhoto[]>();
for (const [path, src] of Object.entries(AUTO_SECTION_UPLOADS)) {
  const parts = path.split('/');
  const folder = parts[parts.length - 2] ?? '';
  if (!folder) continue;
  const titleText = formatFilenameTitle(path);
  const existing = UPLOAD_MAP.get(folder) ?? [];
  existing.push({
    id: `upload-${folder}-${existing.length}`,
    src,
    title: { en: titleText, te: titleText, ta: titleText, hi: titleText },
    subtitle: {
      en: 'Sri Sai Travels Ongole · Client Trip',
      te: 'శ్రీ సాయి ట్రావెల్స్ ఒంగోలు · కస్టమర్ ట్రిప్',
      ta: 'ஸ்ரீ சாய் டிராவல்ஸ் ஓங்கோல் · பயணம்',
      hi: 'श्री साईं ट्रैवल्स ओंगोल · ग्राहक यात्रा',
    },
  });
  UPLOAD_MAP.set(folder, existing);
}

export function getGallerySection(key: GallerySectionKey): GallerySectionMeta {
  const base =
    SECTION_GALLERIES.find((s) => s.key === key) ?? SECTION_GALLERIES[0];
  const extras = UPLOAD_MAP.get(key) ?? [];
  if (extras.length === 0) return base;
  return { ...base, photos: [...extras, ...base.photos] };
}

export function getGalleryByJourneyId(journeyId: number): GallerySectionMeta | undefined {
  const found = SECTION_GALLERIES.find((s) => s.journeyId === journeyId);
  return found ? getGallerySection(found.key) : undefined;
}

