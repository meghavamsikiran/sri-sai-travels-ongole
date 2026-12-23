import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates static crawlable HTML entry points for every dedicated SEO route
 * so Googlebot & WhatsApp/Facebook scrapers see unique escaped <title>, <meta>,
 * canonical, og:url, and <h1> immediately without executing JavaScript.
 */
const SITE_URL = 'https://srisaitravelsongole.com';
const distDir = path.resolve('dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const escHtml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const ROUTES = [
  {
    slug: 'about',
    title: 'About Sri Sai Travels Ongole | 30+ Years Experience',
    description:
      'Three decades of calm, punctual pilgrimage and family travel from Ongole across Andhra Pradesh, Telangana, Tamil Nadu & All-India. Direct owner desk: 094925 49639.',
    heading: 'About Sri Sai Travels, Ongole',
  },
  {
    slug: 'services',
    title: 'Services | 12+1 Tempo Traveller & AC Cars — Sri Sai Travels Ongole',
    description:
      '24/7 chauffeur-driven 12+1 Seater AC Force Tempo Travellers with LED TV and Innova Crysta, Ertiga & Etios cars from Ongole.',
    heading: 'Tempo Travellers, AC Cars & Airport Transfers',
  },
  {
    slug: 'gallery',
    title: 'Client Trips & Fleet Album | Sri Sai Travels Ongole',
    description:
      'Browse real family trips, pilgrimage tours, and our 12+1 Seater AC Force Tempo Traveller fleet from Ongole.',
    heading: 'Real Journeys From Ongole',
  },
  {
    slug: 'contact',
    title: 'Contact Us | Sri Sai Travels Ongole — 24/7 Direct Booking Desk',
    description:
      'Contact Sri Sai Travels Ongole on +91 94925 49639 or send a WhatsApp quote request for Tempo Travellers and AC cars.',
    heading: 'Direct Owner Booking Desk',
  },
  {
    slug: 'book',
    title: 'Book Now | Instant WhatsApp Quote — Sri Sai Travels Ongole',
    description:
      'Select your travel date, destination, vehicle, and guest count for an instant WhatsApp quote from Sri Sai Travels Ongole.',
    heading: 'Book Your Tempo or Car',
  },
  {
    slug: 'srisailam-tempo-traveller-ongole',
    title: 'Ongole to Srisailam Tempo Traveller | Mahanandi & Yaganti — Sri Sai Travels',
    description:
      'Book 12+1 Seater AC Force Tempo Traveller from Ongole to Srisailam, Mahanandi & Yaganti with experienced Nallamala ghat-road drivers. LED TV, push-back seats, 24/7 dispatch. Call 094925 49639.',
    heading: 'Ongole to Srisailam, Mahanandi & Yaganti Tempo Traveller',
  },
  {
    slug: 'tirupati-tempo-traveller-ongole',
    title: 'Ongole to Tirupati Tempo Traveller & Car Travels | Kanipakam — Sri Sai Travels',
    description:
      'Comfortable overnight AC Tempo Traveller (12+1 seater) and cars from Ongole to Tirumala Tirupati, Padmavathi Ammavari & Kanipakam. Trusted 30+ years service. Call 094925 49639.',
    heading: 'Ongole to Tirumala Tirupati & Kanipakam Tempo Traveller',
  },
  {
    slug: 'vijayawada-hyderabad-car-tempo-ongole',
    title: 'Ongole to Vijayawada & Hyderabad Car & Tempo | Airport Transfers — Sri Sai Travels',
    description:
      '24/7 chauffeur-driven AC cars & Tempo Travellers from Ongole to Vijayawada Kanaka Durga Temple, Gannavaram Airport, Hyderabad & RGIA Shamshabad Airport. Call 094925 49639.',
    heading: 'Ongole to Vijayawada, Hyderabad & Airport Pickup/Drop',
  },
  {
    slug: 'all-india-tempo-traveller-ongole',
    title: 'All-India Tempo Traveller Tours from Ongole | Arunachalam, Shirdi & Kerala',
    description:
      'Custom All-India AC Tempo Traveller packages from Ongole to Arunachalam, Kanchipuram, Kerala, Shirdi & Varanasi. All-India permits, experienced highway drivers. Call 094925 49639.',
    heading: 'All-India Tempo Traveller Packages from Ongole',
  },
];

for (const route of ROUTES) {
  const url = `${SITE_URL}/${route.slug}`;
  const title = escHtml(route.title);
  const desc = escHtml(route.description);
  const heading = escHtml(route.heading);

  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${desc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
    `<meta property="og:description" content="${desc}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="twitter:description" content="${desc}" />`
  );
  html = html.replace(
    /<h1>Sri Sai Travels Ongole — AC Tempo Traveller &amp; Chauffeur-Driven Cars<\/h1>\s*<p>[\s\S]*?<\/p>/,
    `<h1>${heading}</h1>\n        <p>${desc}</p>`
  );

  const outDir = path.join(distDir, route.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`Prerendered SEO route: /${route.slug}/index.html`);
}
