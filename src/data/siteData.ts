export const PHONE_DISPLAY = '+91 94925 49639';
export const PHONE_LINK = 'tel:+919492549639';
export const EMAIL_DISPLAY = 'srisaitravelsongole@gmail.com';
export const EMAIL_LINK = 'mailto:srisaitravelsongole@gmail.com';
export const WHATSAPP_BASE = 'https://wa.me/919492549639?text=';
export const GOOGLE_REVIEW_URL = 'https://g.page/r/CYo-sNavqnu4EBM/review';
export const GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place//data=!4m2!3m1!1s0xb3b00179b74678b:0xb87baaafd6b03e8a';
export const MAPS_COORDS_URL = 'https://maps.google.com/?q=15.492883,80.047844';
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=15.492883,80.047844&z=16&output=embed';
export const FACEBOOK_URL = 'https://www.facebook.com/share/1EHuekWWnj/';
export const INSTAGRAM_URL = 'https://www.instagram.com/srisaitravelsongole';

export const waUrl = (message: string) =>
  `${WHATSAPP_BASE}${encodeURIComponent(message)}`;

/**
 * Opens Google's review page in a centered popup window over the current page
 * (Google blocks iframe embedding via X-Frame-Options). Falls back to normal link if blocked.
 */
export const openReviewPopup = (
  e: { preventDefault: () => void },
  url = GOOGLE_REVIEW_URL
) => {
  const width = 620;
  const height = 740;
  const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2));
  const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2));
  const features = `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,noopener,noreferrer`;
  const win = window.open(url, 'sst_google_review', features);
  if (win) {
    e.preventDefault();
    win.focus?.();
  }
};

export type TripCategory = 'All' | 'Pilgrimage' | 'All-India' | 'Events' | 'Transfers';

export interface Journey {
  id: number;
  code: string;
  title: string;
  route: string;
  duration: string;
  vehicle: string;
  category: Exclude<TripCategory, 'All'>;
  img: string;
  caption: string;
  highlights: string[];
  featured?: boolean;
}

export const CATEGORIES: TripCategory[] = [
  'All',
  'Pilgrimage',
  'All-India',
  'Events',
  'Transfers',
];

export const JOURNEYS: Journey[] = [
  {
    id: 1,
    code: '01',
    title: 'Srisailam, Mahanandi & Yaganti',
    route: 'Ongole → Nallamala Ghat Circuit',
    duration: '2 – 3 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-srisailam.webp',
    caption:
      'Our most requested family pilgrimage through the misty Nallamala forests, driven by seasoned ghat-road chauffeurs.',
    highlights: [
      'Mallikarjuna Jyotirlinga Darshan',
      'Mahanandi & Yaganti Temple Visits',
      'Experienced Ghat-Road Driver',
      'Push-Back AC Seats & LED TV',
    ],
    featured: true,
  },
  {
    id: 2,
    code: '02',
    title: 'Tirumala Tirupati & Kanipakam',
    route: 'Ongole → Seven Hills',
    duration: '1 – 2 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-tirupati.webp',
    caption:
      'Peaceful overnight departures from Ongole with punctual temple drop-offs for families and senior citizens.',
    highlights: [
      'Tirumala & Padmavathi Ammavari',
      'Kanipakam Vinayaka Add-On',
      'Smooth Overnight AC Journey',
      'Flexible Darshan Wait Timing',
    ],
  },
  {
    id: 3,
    code: '03',
    title: 'Vijayawada Kanaka Durga Temple',
    route: 'Ongole → Indrakeeladri & Amaravati',
    duration: 'Same-Day Return',
    vehicle: '12+1 Seater AC Tempo & Cars',
    category: 'Pilgrimage',
    img: '/images/dest-vijayawada.webp',
    caption:
      'Direct morning-to-evening darshan trips along the Krishna River with spotless vehicles and courteous service.',
    highlights: [
      'Kanaka Durga Hilltop Darshan',
      'Prakasam Barrage & Amaravati',
      'Same-Day Comfortable Return',
      'Ideal for Small & Large Families',
    ],
  },
  {
    id: 4,
    code: '04',
    title: 'Arunachalam & Kanchipuram Yatra',
    route: 'Ongole → Tamil Nadu Temple Circuit',
    duration: '3 – 4 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    img: '/images/dest-arunachalam.webp',
    caption:
      'Dedicated full-moon Girivalam and South India temple yatras with interstate permits and rested drivers.',
    highlights: [
      'Annamalaiyar Temple & Girivalam',
      'Kanchipuram & Golden Temple Vellore',
      'All-India Interstate Permits Included',
      'Luggage Carrier for Long Yatra',
    ],
  },
  {
    id: 5,
    code: '05',
    title: 'Hyderabad Heritage & Airport',
    route: 'Ongole → Old City & RGIA Airport',
    duration: '1 – 3 Days',
    vehicle: 'AC Tempo & Innova Crysta',
    category: 'Transfers',
    img: '/images/dest-hyderabad.webp',
    caption:
      'Direct departures to Charminar, Ramoji Film City, Yadadri, corporate meetings, and Shamshabad Airport.',
    highlights: [
      'Charminar, Birla Mandir & Ramoji',
      '24/7 Shamshabad Airport Transfers',
      'Reliable On-Time Pickup Tracking',
      'Sedan, Ertiga, Innova & Tempo',
    ],
  },
  {
    id: 6,
    code: '06',
    title: 'Kerala Backwaters & Munnar Hills',
    route: 'Ongole → Kochi · Munnar · Alleppey',
    duration: '5 – 7 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    img: '/images/dest-kerala.webp',
    caption:
      'Custom All-India family holidays crafted at transparent per-km rates with comfortable long-haul touring vans.',
    highlights: [
      'Custom Multi-State Itinerary',
      'Spacious Reclining Family Cabin',
      'Clean Daily Sanitized Vehicle',
      'Transparent Fuel & Toll Pricing',
    ],
  },
  {
    id: 7,
    code: '07',
    title: 'Weddings & Grand Celebrations',
    route: 'Ongole & Prakasam District',
    duration: 'Custom Event Fleet',
    vehicle: '12+1 Seater Tempo Fleet',
    category: 'Events',
    img: '/images/dest-wedding.webp',
    caption:
      'Seamless guest shuttles, marriage baraat convoys, and reception transport handled with punctuality and warmth.',
    highlights: [
      'Multiple Tempo & Car Coordination',
      'Railway & Bus-Stand Guest Pickups',
      'Uniformed Courteous Chauffeurs',
      'On-Call Event Coordinator',
    ],
  },
  {
    id: 8,
    code: '08',
    title: 'Airport, Railway & Bus-Stand Transfers',
    route: '24/7 Dispatch · Ongole, BZA & HYD',
    duration: 'On-Demand',
    vehicle: 'Toyota Innova Crysta · Ertiga · Etios',
    category: 'Transfers',
    img: '/images/dest-airport.webp',
    caption:
      'Chauffeur-driven AC cars ready round the clock for early-morning airport drops and urgent station pickups.',
    highlights: [
      'Fast Ongole Station & Bus Dispatch',
      '4 AM Early-Morning Airport Drops',
      'Flight & Train Delay Accommodation',
      'Clean Chilled AC Cabins',
    ],
  },
];

export interface FleetOption {
  id: string;
  label: string;
  capacity: string;
  tagline: string;
  description: string;
  image: string;
  specs: string[];
  idealFor: string;
}

export const FLEET_OPTIONS: FleetOption[] = [
  {
    id: 'tempo-12',
    label: '12+1 Seater Tempo',
    capacity: '12 Guests + Driver',
    tagline: 'Flagship Force Traveller · AC + LED TV',
    description:
      'Our signature long-distance group coach built for pilgrimages, extended families, and All-India yatras. Generous aisle room, high-roof standing clearance, and dual-zone cooling across every row.',
    image: '/images/hero-desktop.webp',
    specs: [
      'Dual-Zone Roof AC',
      'LED TV & Surround Audio',
      'Push-Back Leatherette Seats',
      'Heavy-Duty Luggage Carrier',
      'Individual Curtains & Reading Lights',
      'All-India Tourist Permit',
    ],
    idealFor: 'Srisailam · Tirupati · Arunachalam · Weddings · All-India Tours',
  },
  {
    id: 'tempo-interior',
    label: 'Luxury Cabin',
    capacity: '12 Guests + Driver',
    tagline: 'Spotless Two-Tone Leatherette Interiors',
    description:
      'Step inside a calm, spotless cabin designed for effortless multi-day travel. Cushioned cognac-and-cream reclining seats, pleated privacy curtains, overhead storage racks, and gentle suspension for ghat roads.',
    image: '/images/tempo-interior-pro.webp',
    specs: [
      'Reclining Captain-Style Seating',
      'Spotless Sanitized Upholstery',
      'Full Window Privacy Curtains',
      'Overhead Baggage Racks',
      'Mobile Charging Access',
      'Senior-Citizen Friendly Entry Step',
    ],
    idealFor: 'Family Holidays · Senior Pilgrimages · Corporate Outings',
  },
  {
    id: 'cars',
    label: 'AC Cars',
    capacity: '4 to 7 Guests',
    tagline: 'Toyota Innova Crysta · Maruti Ertiga · Toyota Etios',
    description:
      'Private, punctual sedans and premium MPVs for executive business visits, Vijayawada and Hyderabad airport transfers, urgent Ongole railway pickups, and small-family darshan trips.',
    image: '/images/dest-airport.webp',
    specs: [
      'Innova Crysta · Ertiga · Etios',
      'Chilled Cabin AC',
      '24/7 Early-Morning Dispatch',
      'Airport & Station Tracking',
      'Transparent Per-Km Billing',
      'Courteous Highway Drivers',
    ],
    idealFor: 'Airport Transfers · Business Trips · Quick Station Pickups',
  },
];

