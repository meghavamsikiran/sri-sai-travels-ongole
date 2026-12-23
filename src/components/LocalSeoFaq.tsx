import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { Lang } from '../data/translations';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_COPY: Record<
  Lang,
  { eyebrow: string; titleStart: string; titleAccent: string; items: FaqItem[] }
> = {
  en: {
    eyebrow: 'Common Questions',
    titleStart: 'Everything You Need Before',
    titleAccent: 'Booking.',
    items: [
      {
        q: 'Which seating options are available for AC Tempo Traveller service in Ongole?',
        a: 'We operate 12+1 seater AC Force Tempo Travellers equipped with push-back leatherette seats, LED TV, privacy curtains, and luggage carriers — plus AC cars (Toyota Innova Crysta, Ertiga, and Etios).',
      },
      {
        q: 'Do you provide Tempo Traveller from Ongole to Srisailam, Mahanandi & Yaganti?',
        a: 'Yes. We run around 20 Srisailam trips every month, covering Srisailam, Jogulamba Shakti Peetham (Alampur), Mantralayam, Yaganti, Mahanandi, Ahobilam & Brahmamgari Matham.',
      },
      {
        q: 'Can we book for Tirupati, Dwaraka Tirumala, Arunachalam, Pondicherry, Kerala or Karnataka?',
        a: 'Yes. With All-India tourist permits, we organize Tirumala Tirupati, Vijayawada Kanaka Durga, Dwaraka Tirumala to Annavaram, Kanchipuram to Arunachalam, Madurai & Kanyakumari, Puducherry to Velankanni, Kerala (Wayanad to Trivandrum), and Karnataka tours from Ongole.',
      },
      {
        q: 'Are you available 24 hours for airport pickups and drops?',
        a: 'Yes. Our cars and 12+1 seater Tempo Travellers operate 24/7 for Vijayawada, Hyderabad (RGIA), and Bengaluru (BLR) airport pickups and drops.',
      },
      {
        q: 'Do you provide Tempo Travellers and cars for marriages and celebrations?',
        a: 'Yes. We provide 12+1 seater AC Tempo Travellers and AC cars for marriages, receptions, guest pickups, and any grand celebration — locally from Ongole and for outstation venues across Andhra Pradesh, Telangana, and beyond.',
      },
    ],
  },
  te: {
    eyebrow: 'తరచుగా అడిగే ప్రశ్నలు',
    titleStart: 'బుకింగ్ ముందు',
    titleAccent: 'తెలుసుకోవాల్సిన వివరాలు.',
    items: [
      {
        q: 'ఒంగోలులో ఏ సీటింగ్ ఏసీ టెంపో ట్రావెలర్లు అందుబాటులో ఉన్నాయి?',
        a: 'మా వద్ద 12+1 సీటర్ ఏసీ ఫోర్స్ టెంపో ట్రావెలర్లు (పుష్-బ్యాక్ సీట్లు, ఎల్‌ఈడీ టీవీ, కర్టన్లతో) మరియు ఇన్నోవా క్రిస్టా, ఎర్టిగా, ఇటియోస్ కార్లు ఉన్నాయి.',
      },
      {
        q: 'ఒంగోలు నుండి శ్రీశైలం, మహానంది & యాగంటి టెంపో ట్రావెలర్ దొరుకుతుందా?',
        a: 'అవును. నెలకు సుమారు 20 శ్రీశైలం ట్రిప్‌లు నిర్వహిస్తున్నాము — శ్రీశైలం, జోగులాంబ, మంత్రాలయం, యాగంటి, మహానంది, అహోబిలం & బ్రహ్మంగారి మఠం కవర్ చేస్తాము.',
      },
      {
        q: 'తిరుపతి, ద్వారకా తిరుమల, అరుణాచలం, పాండిచ్చేరి, కేరళ లేదా కర్ణాటక టూర్లకు బుక్ చేయవచ్చా?',
        a: 'అవును. ఆల్-ఇండియా పర్మిట్‌తో తిరుమల తిరుపతి, విజయవాడ, ద్వారకా తిరుమల, అన్నవరం, అరుణాచలం, మధురై, రామేశ్వరం, పాండిచ్చేరి, నాగూర్–వేలాంకణ్ణి, కేరళ & కర్ణాటక యాత్రలకు సిద్ధంగా ఉన్నాము.',
      },
      {
        q: 'ఎయిర్‌పోర్ట్ పికప్ & డ్రాప్ కోసం 24 గంటలూ అందుబాటులో ఉంటారా?',
        a: 'అవును. విజయవాడ, హైదరాబాద్ (RGIA) మరియు బెంగళూరు (BLR) ఎయిర్‌పోర్ట్ పికప్/డ్రాప్ సేవలు 24/7 అందిస్తాము.',
      },
      {
        q: 'పెళ్లిళ్లు మరియు శుభకార్యాలకు టెంపో, కార్లు ఇస్తారా?',
        a: 'అవును. ఒంగోలులోనే కాకుండా ఇతర ప్రాంతాల్లో కూడా పెళ్లిళ్లు, రిసెప్షన్లు మరియు ఏ శుభకార్యానికైనా 12+1 సీటర్ ఏసీ టెంపో ట్రావెలర్లు & ఏసీ కార్లు అందిస్తాము.',
      },
    ],
  },
  hi: {
    eyebrow: 'अक्सर पूछे जाने वाले सवाल',
    titleStart: 'बुकिंग से पहले',
    titleAccent: 'जरूरी जानकारी।',
    items: [
      {
        q: 'ओंगोल में एसी टेम्पो ट्रैवलर के कौन-कौन से सीटर विकल्प उपलब्ध हैं?',
        a: 'हमारे पास 12+1 सीटर एसी फोर्स टेम्पो ट्रैवलर (पुश-बैक सीटें, एलईडी टीवी और पर्दों के साथ) तथा इनोवा क्रिस्टा, अर्टिगा और इटियोस एसी कारें उपलब्ध हैं।',
      },
      {
        q: 'क्या ओंगोल से श्रीशैलम, महानंदी और यागंती के लिए टेम्पो मिलता है?',
        a: 'जी हाँ। अनुभवी नल्लमला घाट-रोड ड्राइवरों के साथ श्रीशैलम (~20 मासिक यात्राएँ), जोगुलम्बा, मंत्रालयम, यागंती, महानंदी, अहोबिलम और ब्रह्ममगारी मठ हमारा प्रमुख पैकेज है।',
      },
      {
        q: 'क्या तिरुपति, विजयवाड़ा, हैदराबाद, बेंगलुरु या ऑल-इंडिया टूर के लिए बुकिंग होती है?',
        a: 'जी हाँ। ऑल-इंडिया टूरिस्ट परमिट के साथ तिरुपति, विजयवाड़ा, द्वारका तिरुमला, अन्नवरम, हैदराबाद एयरपोर्ट, बेंगलुरु एयरपोर्ट, कर्नाटक, अरुणाचलम, पुडुचेरी, नागोर-वेलंकन्नी और केरल के लिए यात्रा उपलब्ध है।',
      },
      {
        q: 'क्या एयरपोर्ट और ओंगोल रेलवे स्टेशन पिकअप के लिए 24 घंटे सेवा उपलब्ध है?',
        a: 'जी हाँ। विजयवाड़ा, हैदराबाद (RGIA) और बेंगलुरु (BLR) एयरपोर्ट ड्रॉप/पिकअप के लिए 24/7 सेवा उपलब्ध है।',
      },
      {
        q: 'क्या शादी और समारोह के लिए टेम्पो व कार उपलब्ध हैं?',
        a: 'जी हाँ। ओंगोल के साथ-साथ किसी भी शहर में शादी, रिसेप्शन और हर बड़े समारोह के लिए 12+1 सीटर एसी टेम्पो ट्रैवलर और एसी कारें उपलब्ध रहती हैं।',
      },
    ],
  },
  ta: {
    eyebrow: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
    titleStart: 'முன்பதிவுக்கு முன்',
    titleAccent: 'தெரிந்துகொள்ள வேண்டியவை.',
    items: [
      {
        q: 'ஓங்கோலில் என்னென்ன ஏசி டெம்போ டிராவலர் இருக்கை வகைகள் உள்ளன?',
        a: 'எங்களிடம் 12+1 சீட்டர் ஏசி போர்ஸ் டெம்போ டிராவலர் (புஷ்-பேக் இருக்கைகள், எல்இடி டிவி, திரைச்சீலைகள்) மற்றும் இன்னோவா கிரிஸ்டா, எர்டிகா, எட்டியோஸ் ஏசி கார்கள் உள்ளன.',
      },
      {
        q: 'ஓங்கோலில் இருந்து ஸ்ரீசைலம், மகாநந்தி, யாகந்திக்கு டெம்போ கிடைக்குமா?',
        a: 'ஆம். அனுபவம் வாய்ந்த நல்லமலை மலைப்பாதை ஓட்டுநர்களுடன் ஸ்ரீசைலம், ஜோகுலாம்பா, மந்திராலயம், யாகந்தி, மகாநந்தி, அஹோபிலம் மற்றும் பிரம்மம்காரி மடம் யாத்திரைகள் எங்கள் சிறப்பு சேவை.',
      },
      {
        q: 'திருப்பதி, அருணாசலம், புதுச்சேரி, நாகூர்-வேளாங்கண்ணி, கேரளா மற்றும் கர்நாடகா செல்லலாமா?',
        a: 'ஆம். ஆல்-இந்தியா டூரிஸ்ட் பர்மிட்டுடன் திருப்பதி, விஜயவாடா, துவாரகா திருமலை, அன்னவரம், அருணாசலம், காஞ்சிபுரம், மதுரை, ராமேஸ்வரம், கன்னியாகுமரி, புதுச்சேரி, நாகூர், வேளாங்கண்ணி, கேரளா மற்றும் கர்நாடகா சுற்றுலாக்களுக்கு செல்லலாம்.',
      },
      {
        q: 'விமான நிலைய பிக்கப் மற்றும் டிராப் 24 மணி நேரமும் கிடைக்குமா?',
        a: 'ஆம். ஹைதராபாத் (RGIA), விஜயவாடா மற்றும் பெங்களூரு (BLR) விமான நிலைய பிக்கப் மற்றும் டிராப் சேவைகள் 24/7 கிடைக்கும்.',
      },
      {
        q: 'திருமணம் மற்றும் விழாக்களுக்கு டெம்போ, கார்கள் கிடைக்குமா?',
        a: 'ஆம். ஓங்கோல் மட்டுமின்றி வெளியூர்களிலும் திருமணம், வரவேற்பு மற்றும் அனைத்து விசேஷ விழாக்களுக்கும் 12+1 சீட்டர் ஏசி டெம்போ மற்றும் ஏசி கார்கள் வழங்கப்படும்.',
      },
    ],
  },
};

export function LocalSeoFaq({ lang }: { lang: Lang }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const copy = FAQ_COPY[lang];

  return (
    <section
      id="faq"
      className="border-t border-white/[0.08] bg-[#120D0B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#E28F6E]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase">
              {copy.eyebrow}
            </span>
            <span className="h-[1px] w-7 bg-[#E28F6E]" />
          </div>
          <h2 className="font-display mt-4 text-3xl font-medium text-[#FAF3EC] sm:text-5xl">
            {copy.titleStart}{' '}
            <em className="text-[#E28F6E] italic">{copy.titleAccent}</em>
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/[0.1] rounded-2xl border border-[#E28F6E]/18 bg-[#19120F] px-6 sm:px-8">
          {copy.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            const triggerId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={triggerId} className="py-5">
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E]"
                >
                  <span className="text-sm font-semibold text-[#FAF3EC] sm:text-[15px]">
                    {item.q}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[#E28F6E] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-[#B9A99E]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
