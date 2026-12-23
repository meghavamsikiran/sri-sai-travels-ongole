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
    route: 'Ongole → Nallamala & Rayalaseema Circuit',
    duration: '2 – 3 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-srisailam.webp',
    caption:
      'Our most requested family pilgrimage (~20 trips every month to Srisailam), covering Mahanandi, Yaganti, Ahobilam, Brahmamgari Matham, Jogulamba Shakti Peetham & Mantralayam.',
    highlights: [
      'Srisailam (~20 trips/month est.)',
      'Mahanandi, Yaganti & Ahobilam',
      'Brahmamgari Matham & Jogulamba Shakti Peetham',
      'Mantralayam Raghavendra Swamy Temple',
    ],
    featured: true,
  },
  {
    id: 2,
    code: '02',
    title: 'Tirumala Tirupati',
    route: 'Ongole → Tirumala & Talakona',
    duration: '1 – 2 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-tirupati.webp',
    caption:
      'Peaceful overnight departures from Ongole covering Tirumala Temple and nearby shrines, Padmavathi Ammavari Temple, and Talakona Forest.',
    highlights: [
      'Tirumala Temple & Nearby Places',
      'Padmavathi Ammavari Temple (Tiruchanur)',
      'Talakona Forest & Waterfalls',
      'Smooth Overnight AC Journey',
    ],
  },
  {
    id: 3,
    code: '03',
    title: 'Vijayawada Kanaka Durga Temple',
    route: 'Ongole → Indrakeeladri & Amaravathi',
    duration: 'Same-Day Return',
    vehicle: '12+1 Seater AC Tempo & Cars',
    category: 'Pilgrimage',
    img: '/images/dest-vijayawada.webp',
    caption:
      'Direct morning-to-evening darshan covering Kanaka Durga Temple, Penuganchiprolu Lakshmi Tirupathamma Temple, and Amaravathi Amaralingeswara Temple.',
    highlights: [
      'Kanaka Durga Temple (Vijayawada)',
      'Penuganchiprolu Lakshmi Tirupathamma Temple',
      'Amaravathi Amaralingeswara Temple',
      'Same-Day Comfortable Return',
    ],
  },
  {
    id: 4,
    code: '04',
    title: 'Dwaraka Tirumala & Annavaram',
    route: 'Ongole → Godavari Temple Circuit',
    duration: '2 – 3 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-godavari.webp',
    caption:
      'Sacred Godavari-region pilgrimage covering Dwaraka Tirumala, Annavaram, Pithapuram Datta Peetham, Vadapalli Venkateswara Swamy & Draksharamam Temple.',
    highlights: [
      'Dwaraka Tirumala & Annavaram',
      'Pithapuram Datta Peetham',
      'Vadapalli Venkateswara Swamy Temple',
      'Draksharamam Temple (Pancharama)',
    ],
  },
  {
    id: 5,
    code: '05',
    title: 'Arunachalam & Kanchipuram Yatra',
    route: 'Ongole → Tamil Nadu Temple Circuit',
    duration: '3 – 6 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    img: '/images/dest-arunachalam.webp',
    caption:
      'Complete Tamil Nadu temple yatras covering Arunachalam, Kanchipuram, Sripuram Golden Temple, Madurai Meenakshi, Kanyakumari, Rameswaram, Palani & Chidambaram.',
    highlights: [
      'Arunachalam, Kanchipuram & Sripuram Golden Temple',
      'Madurai Meenakshi & Rameswaram',
      'Kanyakumari Sunrise & Triveni Sangam',
      'Palani & Chidambaram Nataraja Temple',
    ],
  },
  {
    id: 6,
    code: '06',
    title: 'Kerala Backwaters & Munnar Hills',
    route: 'Ongole → Thiruvananthapuram · Munnar · Wayanad',
    duration: '5 – 8 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    img: '/images/dest-kerala.webp',
    caption:
      'Custom Kerala family holidays covering backwaters, Munnar Hills, Anantha Padmanabhaswamy Temple, Guruvayur, Varkala, Wayanad, Alleppey & Thekkady.',
    highlights: [
      'Kerala Backwaters, Alleppey & Thekkady',
      'Munnar Hills, Wayanad & Varkala',
      'Anantha Padmanabhaswamy Temple (Thiruvananthapuram)',
      'Guruvayur Sri Krishna Temple (Thrissur)',
    ],
  },
  {
    id: 7,
    code: '07',
    title: 'Hyderabad Heritage & Airport',
    route: 'Primary: 24/7 RGIA Airport Pickup/Drop',
    duration: 'On-Demand / 1 – 2 Days',
    vehicle: 'Innova Crysta · Ertiga · Etios · Tempo',
    category: 'Transfers',
    img: '/images/dest-hyderabad.webp',
    caption:
      'Primarily dedicated to 24/7 Shamshabad (RGIA) Airport pickups & drops from Ongole. Heritage sightseeing trips in Hyderabad are arranged on special request.',
    highlights: [
      'Primary Focus: 24/7 RGIA Airport Pickup & Drop',
      'Flight-Delay Friendly Punctual Tracking',
      'AC Cars & 12+1 Seater Tempo Available',
      'Hyderabad Sightseeing Available on Request',
    ],
  },
  {
    id: 8,
    code: '08',
    title: 'Bengaluru Airport & Karnataka Heritage',
    route: 'Primary: 24/7 BLR Airport Pickup/Drop',
    duration: 'On-Demand / 3 – 7 Days',
    vehicle: 'AC Cars & 12+1 Seater Tempo',
    category: 'Transfers',
    img: '/images/dest-karnataka.webp',
    caption:
      'Primarily for 24/7 Kempegowda Airport (BLR) pickups & drops. Custom Karnataka tours (on request) cover Mysuru, Coorg, Mangaluru, Udupi, Kukke Subrahmanya, Dharmasthala, Gokarna, Dandeli, Murudeshwar & Sringeri.',
    highlights: [
      'Primary Focus: 24/7 BLR Airport Pickup & Drop',
      'Mysuru, Coorg, Mangaluru & Udupi',
      'Kukke Subrahmanya, Dharmasthala & Sringeri Peetham',
      'Gokarna, Dandeli & Murudeshwar Temple',
    ],
  },
  {
    id: 9,
    code: '09',
    title: 'Pondicherry, Nagore & Velankanni',
    route: 'Ongole → Puducherry · Nagapattinam Coast',
    duration: '2 – 4 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    img: '/images/dest-pondicherry.webp',
    caption:
      'Scenic coastal pilgrimages and getaways covering Puducherry (Pondicherry) tourist spots, Nagore Dargah, Nagapattinam, and Velankanni Shrine.',
    highlights: [
      'Puducherry (Pondicherry) & Nearby Places',
      'Nagore Dargah (Nagore)',
      'Nagapattinam Coastal Heritage',
      'Velankanni Matha Shrine (Velankanni)',
    ],
  },
  {
    id: 10,
    code: '10',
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
      'Guest Pickups & Shuttle Service',
      'Uniformed Courteous Chauffeurs',
      'On-Call Event Coordinator',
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
      'Private, punctual sedans and premium MPVs for executive business visits, Vijayawada, Hyderabad (RGIA), and Bengaluru (BLR) airport transfers, and small-family darshan trips.',
    image: '/images/dest-airport.webp',
    specs: [
      'Innova Crysta · Ertiga · Etios',
      'Chilled Cabin AC',
      '24/7 Early-Morning Dispatch',
      'Airport & Station Tracking',
      'Transparent Per-Km Billing',
      'Courteous Highway Drivers',
    ],
    idealFor: 'Airport Transfers · Business Trips · Family Darshan',
  },
];
