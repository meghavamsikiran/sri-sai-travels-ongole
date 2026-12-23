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
        a: 'Yes. Ongole to Srisailam, Mahanandi, and Yaganti is our signature pilgrimage package, driven by seasoned Nallamala ghat-road chauffeurs.',
      },
      {
        q: 'Can we book for Tirupati, Vijayawada, Hyderabad or All-India tours?',
        a: 'Yes. With All-India tourist permits, we organize Tirumala Tirupati, Vijayawada Kanaka Durga, Hyderabad, Arunachalam, Shirdi, Kerala, Varanasi, and custom family tours directly from Ongole.',
      },
      {
        q: 'Are you available 24 hours for airport and Ongole railway station pickups?',
        a: 'Yes. Our cars and Tempo Travellers operate 24/7 for early-morning Vijayawada & Hyderabad airport drops and fast pickups from Ongole Railway Station and Bus Stand.',
      },
      {
        q: 'Do you provide Tempo Travellers for marriages and family functions?',
        a: 'Yes. We coordinate multiple 12+1 seater Tempo Travellers and cars for weddings, receptions, and guest shuttles across Ongole and Prakasam District.',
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
        a: 'అవును. నల్లమల ఘాట్ రోడ్ అనుభవం ఉన్న డ్రైవర్లతో శ్రీశైలం, మహానంది మరియు యాగంటి యాత్రలు మా ప్రధాన సేవ.',
      },
      {
        q: 'తిరుపతి, విజయవాడ, హైదరాబాద్ మరియు ఆల్-ఇండియా టూర్లకు బుక్ చేయవచ్చా?',
        a: 'అవును. ఆల్-ఇండియా పర్మిట్‌తో తిరుపతి, విజయవాడ దుర్గమ్మ గుడి, హైదరాబాద్, అరుణాచలం, షిర్డీ, కేరళ మరియు వారణాసి టూర్లకు మా వాహనాలు అందుబాటులో ఉన్నాయి.',
      },
      {
        q: 'ఎయిర్‌పోర్ట్ మరియు ఒంగోలు రైల్వే స్టేషన్ పికప్ కోసం 24 గంటలూ అందుబాటులో ఉంటారా?',
        a: 'అవును. విజయవాడ, హైదరాబాద్ ఎయిర్‌పోర్ట్ డ్రాప్/పికప్ మరియు ఒంగోలు రైల్వే స్టేషన్ / బస్‌స్టాండ్ సేవలు 24 గంటలూ అందిస్తాము.',
      },
      {
        q: 'పెళ్లిళ్లు మరియు ఫంక్షన్ల కోసం టెంపో వాహనాలు ఇస్తారా?',
        a: 'అవును. ఒంగోలు మరియు ప్రకాశం జిల్లాలో పెళ్లిళ్లు, రిసెప్షన్లు మరియు బంధువుల రాకపోకలకు బహుళ టెంపోలు మరియు కార్లను ఏర్పాటు చేస్తాము.',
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
        a: 'जी हाँ। अनुभवी नल्लमला घाट-रोड ड्राइवरों के साथ श्रीशैलम, महानंदी और यागंती यात्रा हमारा सबसे लोकप्रिय पैकेज है।',
      },
      {
        q: 'क्या तिरुपति, विजयवाड़ा, हैदराबाद या ऑल-इंडिया टूर के लिए बुकिंग होती है?',
        a: 'जी हाँ। ऑल-इंडिया टूरिस्ट परमिट के साथ तिरुपति, विजयवाड़ा, हैदराबाद, अरुणाचलम, शिरडी, केरल और वाराणसी के लिए कस्टम टूर उपलब्ध हैं।',
      },
      {
        q: 'क्या एयरपोर्ट और ओंगोल रेलवे स्टेशन पिकअप के लिए 24 घंटे सेवा उपलब्ध है?',
        a: 'जी हाँ। विजयवाड़ा और हैदराबाद एयरपोर्ट ड्रॉप/पिकअप तथा ओंगोल रेलवे स्टेशन और बस-स्टैंड के लिए 24/7 सेवा उपलब्ध है।',
      },
      {
        q: 'क्या शादी और फंक्शन के लिए टेम्पो ट्रैवलर बुक किए जा सकते हैं?',
        a: 'जी हाँ। ओंगोल और प्रकाशम जिले में शादी, रिसेप्शन और मेहमानों के पिकअप के लिए कई टेम्पो और कारें उपलब्ध रहती हैं।',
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
