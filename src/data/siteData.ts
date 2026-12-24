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

/**
 * Builds an official Google Maps Directions link starting from Ongole
 * (15.492883,80.047844) passing through the listed waypoints in travel order.
 */
export const mapsDirUrl = (destination: string, waypoints?: string[]) => {
  const params = new URLSearchParams({
    api: '1',
    origin: '15.492883,80.047844',
    destination,
    travelmode: 'driving',
  });
  if (waypoints && waypoints.length > 0) {
    params.set('waypoints', waypoints.join('|'));
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
};

/** Mobile Google Maps URLs support only three waypoints. Keep the first three
 * primary stops so mobile users still get a valid multi-stop route instead of
 * losing the headline destination. */
export const mapsDeviceInfo = (url: string): { url: string; trimmed: boolean } => {
  if (typeof window === 'undefined') return { url, trimmed: false };
  const isMobileBrowser = window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (!isMobileBrowser) return { url, trimmed: false };
  const parsed = new URL(url);
  const waypoints = parsed.searchParams.get('waypoints');
  if (waypoints) {
    const stops = waypoints.split('|');
    if (stops.length > 3) {
      parsed.searchParams.set('waypoints', stops.slice(0, 3).join('|'));
      return { url: parsed.toString(), trimmed: true };
    }
  }
  return { url: parsed.toString(), trimmed: false };
};

export const mapsDeviceUrl = (url: string) => mapsDeviceInfo(url).url;
export const FACEBOOK_URL = 'https://www.facebook.com/share/1EHuekWWnj/';
export const INSTAGRAM_URL = 'https://www.instagram.com/srisaitravelsongole';

export const waUrl = (message: string) =>
  `${WHATSAPP_BASE}${encodeURIComponent(message)}`;

export type TripCategory = 'All' | 'Pilgrimage' | 'All-India' | 'Events' | 'Transfers';

export interface Journey {
  id: number;
  code: string;
  title: string;
  route: string;
  duration: string;
  vehicle: string;
  category: Exclude<TripCategory, 'All'>;
  extraCategories?: Exclude<TripCategory, 'All'>[];
  img: string;
  caption: string;
  highlights: string[];
  mapsRouteUrl?: string;
  featured?: boolean;
}

export const matchesCategory = (
  item: { category: string; extraCategories?: string[] },
  filter: string
): boolean =>
  filter === 'All' ||
  item.category === filter ||
  Boolean(item.extraCategories?.includes(filter));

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
    route: 'Ongole → Srisailam · Mantralayam · Ahobilam',
    duration: '2 – 3 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-srisailam.webp',
    caption:
      'Our most requested family pilgrimage (~20 trips/month to Srisailam), covering Jogulamba Shakti Peetham (Alampur), Mantralayam, Yaganti, Mahanandi, Ahobilam & Brahmamgari Matham.',
    highlights: [
      '1. Srisailam (~20 trips/month est.)',
      '2. Jogulamba Shakti Peetham (Alampur) & 3. Mantralayam',
      '4. Yaganti & 5. Mahanandi',
      '6. Ahobilam & 7. Brahmamgari Matham',
    ],
    mapsRouteUrl: mapsDirUrl('Brahmamgari Matham, Andhra Pradesh', [
      'Srisailam Temple, Andhra Pradesh',
      'Jogulamba Shakti Peetham, Alampur',
      'Mantralayam Raghavendra Swamy Temple',
      'Yaganti Temple, Andhra Pradesh',
      'Mahanandi Temple, Andhra Pradesh',
      'Ahobilam Temple, Andhra Pradesh',
    ]),
    featured: true,
  },
  {
    id: 2,
    code: '02',
    title: 'Tirumala Tirupati',
    route: 'Ongole → Tiruchanur · Tirumala · Talakona',
    duration: '1 – 2 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-tirupati.webp',
    caption:
      'Peaceful overnight departures from Ongole covering Padmavathi Ammavari Temple (Tiruchanur), Tirumala Temple & nearby shrines, and Talakona Forest & Waterfalls.',
    highlights: [
      '1. Padmavathi Ammavari Temple (Tiruchanur)',
      '2. Tirumala Temple & Nearby Places',
      '3. Talakona Forest & Waterfalls',
      'Smooth Overnight AC Journey',
    ],
    mapsRouteUrl: mapsDirUrl('Talakona Waterfalls, Andhra Pradesh', [
      'Padmavathi Ammavari Temple, Tiruchanur',
      'Tirumala Venkateswara Temple, Andhra Pradesh',
    ]),
  },
  {
    id: 3,
    code: '03',
    title: 'Vijayawada Kanaka Durga Temple',
    route: 'Ongole → Amaravathi · Vijayawada · Penuganchiprolu',
    duration: 'Same-Day Return',
    vehicle: '12+1 Seater AC Tempo & Cars',
    category: 'Pilgrimage',
    img: '/images/dest-vijayawada.webp',
    caption:
      'Direct morning-to-evening darshan from Ongole covering Amaravathi Amaralingeswara Temple, Kanaka Durga Temple (Vijayawada), and Penuganchiprolu Lakshmi Tirupathamma Temple.',
    highlights: [
      '1. Amaravathi Amaralingeswara Temple',
      '2. Kanaka Durga Temple (Vijayawada)',
      '3. Penuganchiprolu Lakshmi Tirupathamma Temple',
      'Same-Day Comfortable Return',
    ],
    mapsRouteUrl: mapsDirUrl('Penuganchiprolu Lakshmi Tirupathamma Temple', [
      'Amaralingeswara Temple, Amaravathi',
      'Kanaka Durga Temple, Vijayawada',
    ]),
  },
  {
    id: 4,
    code: '04',
    title: 'Dwaraka Tirumala & Annavaram',
    route: 'Ongole → Dwaraka Tirumala · Draksharamam · Annavaram',
    duration: '2 – 3 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-godavari.webp',
    caption:
      'Pilgrimage covering Dwaraka Tirumala, Vadapalli Venkateswara Swamy, Draksharamam Temple, Pithapuram Datta Peetham & Annavaram.',
    highlights: [
      '1. Dwaraka Tirumala',
      '2. Vadapalli Venkateswara Swamy Temple',
      '3. Draksharamam & 4. Pithapuram Datta Peetham',
      '5. Annavaram Satyanarayana Swamy Temple',
    ],
    mapsRouteUrl: mapsDirUrl('Annavaram Satyanarayana Swamy Temple', [
      'Dwaraka Tirumala Temple, Andhra Pradesh',
      'Vadapalli Venkateswara Swamy Temple',
      'Draksharamam Bhimeswara Temple',
      'Pithapuram Datta Peetham, Andhra Pradesh',
    ]),
  },
  {
    id: 5,
    code: '05',
    title: 'Arunachalam & Kanchipuram Yatra',
    route: 'Ongole → Kanchipuram · Arunachalam · Kanyakumari · Palani',
    duration: '3 – 6 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'Pilgrimage',
    img: '/images/dest-arunachalam.webp',
    caption:
      'Complete Tamil Nadu temple yatras covering Kanchipuram, Sripuram Golden Temple (Vellore), Arunachalam, Chidambaram, Rameswaram, Kanyakumari, Madurai Meenakshi & Palani.',
    highlights: [
      '1. Kanchipuram → 2. Sripuram (Vellore) → 3. Arunachalam',
      '4. Chidambaram → 5. Rameswaram',
      '6. Kanyakumari (Sunrise & Triveni Sangam)',
      '7. Madurai Meenakshi → 8. Palani',
    ],
    mapsRouteUrl: mapsDirUrl('Palani Murugan Temple, Tamil Nadu', [
      'Kanchipuram, Tamil Nadu',
      'Sripuram Golden Temple, Vellore',
      'Arunachaleswarar Temple, Tiruvannamalai',
      'Chidambaram Nataraja Temple',
      'Rameswaram Temple, Tamil Nadu',
      'Kanyakumari, Tamil Nadu',
      'Meenakshi Amman Temple, Madurai',
    ]),
  },
  {
    id: 6,
    code: '06',
    title: 'Kerala Backwaters & Munnar Hills',
    route: 'Ongole → Wayanad · Munnar · Alleppey · Trivandrum',
    duration: '5 – 8 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    img: '/images/dest-kerala.webp',
    caption:
      'Custom Kerala family holidays covering Wayanad, Guruvayur (Thrissur), Munnar Hills, Thekkady, Alleppey Backwaters, Varkala & Anantha Padmanabhaswamy Temple (Thiruvananthapuram).',
    highlights: [
      '1. Wayanad → 2. Guruvayur (Thrissur)',
      '3. Munnar Hills → 4. Thekkady',
      '5. Alleppey (Alappuzha) Backwaters → 6. Varkala',
      '7. Anantha Padmanabhaswamy (Thiruvananthapuram)',
    ],
    mapsRouteUrl: mapsDirUrl('Padmanabhaswamy Temple, Thiruvananthapuram', [
      'Wayanad, Kerala',
      'Guruvayur Temple, Thrissur',
      'Munnar, Kerala',
      'Thekkady, Kerala',
      'Alappuzha, Kerala',
      'Varkala, Kerala',
    ]),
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
    mapsRouteUrl: mapsDirUrl('Rajiv Gandhi International Airport, Shamshabad, Hyderabad'),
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
      'Primarily for 24/7 Kempegowda Airport (BLR) pickups & drops. Custom Karnataka tours (on request) cover Mysuru, Coorg, Kukke Subrahmanya, Dharmasthala, Mangaluru, Udupi, Murudeshwar, Gokarna, Dandeli & Sringeri Peetham.',
    highlights: [
      'Primary Focus: 24/7 BLR Airport Pickup & Drop',
      '1. Mysuru → 2. Coorg → 3. Kukke → 4. Dharmasthala',
      '5. Mangaluru → 6. Udupi → 7. Murudeshwar',
      '8. Gokarna → 9. Dandeli → 10. Sringeri Peetham',
    ],
    mapsRouteUrl: mapsDirUrl('Sringeri Sharada Peetham, Karnataka', [
      'Mysuru, Karnataka',
      'Madikeri, Coorg, Karnataka',
      'Kukke Subrahmanya Temple, Karnataka',
      'Dharmasthala Temple, Karnataka',
      'Mangaluru, Karnataka',
      'Udupi Sri Krishna Temple, Karnataka',
      'Murudeshwar Temple, Karnataka',
      'Gokarna, Karnataka',
      'Dandeli, Karnataka',
    ]),
  },
  {
    id: 9,
    code: '09',
    title: 'Pondicherry, Nagore & Velankanni',
    route: 'Ongole → Puducherry · Nagore · Velankanni',
    duration: '2 – 4 Days',
    vehicle: '12+1 Seater AC Tempo Traveller',
    category: 'All-India',
    extraCategories: ['Pilgrimage'],
    img: '/images/dest-pondicherry.webp',
    caption:
      'Scenic coastal pilgrimages and getaways covering Puducherry (Pondicherry) & nearby tourist places, Nagore Dargah, Nagapattinam & Velankanni Shrine.',
    highlights: [
      '1. Puducherry (Pondicherry) & Nearby Places',
      '2. Nagore Dargah',
      '3. Nagapattinam Coastal Heritage',
      '4. Velankanni Shrine',
    ],
    mapsRouteUrl: mapsDirUrl('Velankanni Shrine, Tamil Nadu', [
      'Puducherry',
      'Nagore Dargah, Tamil Nadu',
      'Nagapattinam, Tamil Nadu',
    ]),
  },
  {
    id: 10,
    code: '10',
    title: 'Weddings & Grand Celebrations',
    route: 'Ongole · Outstation · All Locations',
    duration: 'Custom Event Fleet',
    vehicle: '12+1 Seater AC Tempo & AC Cars',
    category: 'Events',
    img: '/images/dest-wedding.webp',
    caption:
      'Tempo Traveller and chauffeur-driven AC car services for marriages, receptions, guest transfers, and any grand celebration - locally or outstation.',
    highlights: [
      '12+1 Seater AC Tempo & AC Car Fleet',
      'Marriages, Receptions & Grand Celebrations',
      'Local & Outstation Venue Coverage',
      'Uniformed Chauffeurs & Event Coordinator',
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
