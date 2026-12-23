import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates static crawlable HTML entry points for every dedicated SEO route
 * so Googlebot & social scrapers see unique escaped <title>, <meta>, canonical,
 * og:url, clean JSON-LD (no false homepage FAQPage on sub-pages + BreadcrumbList),
 * and route-specific <noscript> content immediately without executing JavaScript.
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

function replaceOrThrow(source, pattern, replacement, label) {
  if (!pattern.test(source)) {
    throw new Error(`[prerender] Failed to match ${label} in dist/index.html`);
  }
  return source.replace(pattern, replacement);
}

const jsonLdMatch = template.match(
  /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
);
if (!jsonLdMatch) {
  throw new Error('[prerender] Could not find JSON-LD script block in dist/index.html');
}
const baseSchema = JSON.parse(jsonLdMatch[1]);

const ROUTES = [
  {
    slug: 'about',
    name: 'About',
    title: 'About Us — Sri Sai Travels Ongole',
    description:
      'Three decades of punctual pilgrimage and family travel from Ongole across AP, Telangana & All-India. Call +91 94925 49639.',
    heading: 'About Sri Sai Travels, Ongole',
  },
  {
    slug: 'services',
    name: 'Services',
    title: 'Our Services — Sri Sai Travels Ongole',
    description:
      '24/7 chauffeur-driven 12+1 Seater AC Force Tempo Travellers with LED TV and Innova Crysta, Ertiga & Etios cars in Ongole.',
    heading: 'Tempo Travellers, AC Cars & Airport Transfers',
  },
  {
    slug: 'gallery',
    name: 'Gallery',
    title: 'Fleet & Trip Gallery — Sri Sai Travels Ongole',
    description:
      'Browse family trips, pilgrimage tours, and our 12+1 Seater AC Force Tempo Traveller fleet from Ongole.',
    heading: 'Real Journeys From Ongole',
  },
  {
    slug: 'contact',
    name: 'Contact',
    title: 'Contact Us — Sri Sai Travels Ongole',
    description:
      'Call +91 94925 49639 or WhatsApp Sri Sai Travels Ongole for 12+1 Seater AC Tempo Travellers and chauffeur-driven cars.',
    heading: 'Direct Owner Booking Desk',
  },
  {
    slug: 'book',
    name: 'Book Now',
    title: 'Book a Ride — Sri Sai Travels Ongole',
    description:
      'Choose your date, destination, vehicle, and guests for an instant WhatsApp quote from Sri Sai Travels Ongole.',
    heading: 'Book Your Tempo or Car',
  },
  {
    slug: 'srisailam-tempo-traveller-ongole',
    name: 'Srisailam Tempo',
    title: 'Ongole to Srisailam Tempo — Sri Sai Travels',
    description:
      '~20 monthly trips from Ongole to Srisailam, Mahanandi, Yaganti, Ahobilam, Brahmamgari Matham, Jogulamba & Mantralayam. Call +91 94925 49639.',
    heading: 'Ongole to Srisailam, Mahanandi & Yaganti Tempo Traveller',
  },
  {
    slug: 'tirupati-tempo-traveller-ongole',
    name: 'Tirupati Tempo',
    title: 'Ongole to Tirupati Tempo — Sri Sai Travels',
    description:
      'Overnight 12+1 Seater AC Tempo Traveller and cars from Ongole to Tirumala, Padmavathi Ammavari Temple & Talakona Forest. Call +91 94925 49639.',
    heading: 'Ongole to Tirumala Tirupati & Talakona Tempo Traveller',
  },
  {
    slug: 'vijayawada-hyderabad-car-tempo-ongole',
    name: 'Vijayawada & Hyderabad',
    title: 'Ongole to Vijayawada & Hyderabad — Sri Sai Travels',
    description:
      'Vijayawada Kanaka Durga, Penuganchiprolu, Amaravathi, Dwaraka Tirumala, Annavaram & 24/7 Hyderabad (RGIA) airport transfers. Call +91 94925 49639.',
    heading: 'Ongole to Vijayawada, Godavari Temples & Hyderabad Airport',
  },
  {
    slug: 'all-india-tempo-traveller-ongole',
    name: 'All-India Tours',
    title: 'All-India Tempo Tours — Sri Sai Travels Ongole',
    description:
      'All-India 12+1 AC Tempo tours from Ongole to Arunachalam, Madurai, Rameswaram, Pondicherry, Nagore–Velankanni, Kerala & Karnataka. Call +91 94925 49639.',
    heading: 'All-India Tempo Traveller Packages from Ongole',
  },
];

for (const route of ROUTES) {
  const url = `${SITE_URL}/${route.slug}`;
  const title = escHtml(route.title);
  const desc = escHtml(route.description);
  const heading = escHtml(route.heading);

  // Build sub-page JSON-LD without homepage-only FAQPage, adding BreadcrumbList
  const routeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      ...baseSchema['@graph'].filter((item) => item['@type'] !== 'FAQPage'),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: route.name,
            item: url,
          },
        ],
      },
    ],
  };

  let html = template;
  html = replaceOrThrow(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, 'title');
  html = replaceOrThrow(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${desc}" />`,
    'meta description'
  );
  html = replaceOrThrow(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
    'canonical'
  );
  html = replaceOrThrow(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
    'og:title'
  );
  html = replaceOrThrow(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
    `<meta property="og:description" content="${desc}" />`,
    'og:description'
  );
  html = replaceOrThrow(
    html,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`,
    'og:url'
  );
  html = replaceOrThrow(
    html,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
    'twitter:title'
  );
  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="twitter:description" content="${desc}" />`,
    'twitter:description'
  );
  html = replaceOrThrow(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n      ${JSON.stringify(routeSchema, null, 2).replace(/\n/g, '\n      ')}\n    </script>`,
    'JSON-LD'
  );
  html = replaceOrThrow(
    html,
    /<h1>Sri Sai Travels Ongole — AC Tempo Traveller &amp; Chauffeur-Driven Cars<\/h1>\s*<p>[\s\S]*?<\/p>/,
    `<h1>${heading}</h1>\n        <p>${desc}</p>\n        <p><a href="/" style="color:#E28F6E">Home</a> · <a href="/services" style="color:#E28F6E">Services</a> · <a href="/gallery" style="color:#E28F6E">Gallery</a> · <a href="/book" style="color:#E28F6E">Book Now</a> · <a href="/contact" style="color:#E28F6E">Contact</a></p>`,
    'noscript heading'
  );

  const outDir = path.join(distDir, route.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`Prerendered SEO route: /${route.slug}/index.html`);
}
