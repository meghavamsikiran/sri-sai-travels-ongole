import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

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
    title: 'About Us - Sri Sai Travels Ongole',
    description:
      'Three decades of punctual pilgrimage and family travel from Ongole across AP, Telangana & All-India. Call +91 94925 49639.',
    heading: 'About Sri Sai Travels, Ongole',
  },
  {
    slug: 'services',
    name: 'Services',
    title: 'Tempo Travels in Ongole & AC Cars - Sri Sai Travels',
    description:
      'Tempo Travels in Ongole with 24/7 chauffeur-driven 12+1 Seater AC Force Tempo Travellers (LED TV) and Innova Crysta, Ertiga & Etios cars.',
    heading: 'Tempo Travellers, AC Cars & Airport Transfers',
  },
  {
    slug: 'gallery',
    name: 'Gallery',
    title: 'Fleet & Trip Gallery - Sri Sai Travels Ongole',
    description:
      'Browse family trips, pilgrimage tours, and our 12+1 Seater AC Force Tempo Traveller fleet from Ongole.',
    heading: 'Real Journeys From Ongole',
  },
  {
    slug: 'contact',
    name: 'Contact',
    title: 'Contact Us - Sri Sai Travels Ongole',
    description:
      'Call +91 94925 49639 or WhatsApp Sri Sai Travels Ongole for 12+1 Seater AC Tempo Travellers and chauffeur-driven cars.',
    heading: 'Direct Owner Booking Desk',
  },
  {
    slug: 'book',
    name: 'Book Now',
    title: 'Book a Ride - Sri Sai Travels Ongole',
    description:
      'Share your date, destination, vehicle and guest count to ask Sri Sai Travels Ongole for a quote on WhatsApp.',
    heading: 'Book Your Tempo or Car',
  },
  {
    slug: 'review',
    name: 'Write a Review',
    title: 'Write a Google Review - Sri Sai Travels Ongole',
    description:
      'Thank you for travelling with Sri Sai Travels Ongole. Pick your trip and vehicle to share a quick Google review.',
    heading: 'Share Your Journey Review',
  },
  {
    slug: 'srisailam-tempo-traveller-ongole',
    name: 'Srisailam Tempo',
    title: 'Ongole to Srisailam Tempo - Sri Sai Travels',
    description:
      '~20 monthly trips from Ongole to Srisailam, Mahanandi, Yaganti, Ahobilam, Brahmamgari Matham, Jogulamba & Mantralayam. Call +91 94925 49639.',
    heading: 'Ongole to Srisailam, Mahanandi & Yaganti Tempo Traveller',
  },
  {
    slug: 'tirupati-tempo-traveller-ongole',
    name: 'Tirupati Tempo',
    title: 'Ongole to Tirupati Tempo - Sri Sai Travels',
    description:
      'Overnight 12+1 Seater AC Tempo Traveller and cars from Ongole to Tirumala, Padmavathi Ammavari Temple & Talakona Forest. Call +91 94925 49639.',
    heading: 'Ongole to Tirumala Tirupati & Talakona Tempo Traveller',
  },
  {
    slug: 'vijayawada-hyderabad-car-tempo-ongole',
    name: 'Vijayawada & Hyderabad',
    title: 'Ongole to Vijayawada & Hyderabad - Sri Sai Travels',
    description:
      'Vijayawada Kanaka Durga, Penuganchiprolu, Amaravathi, Dwaraka Tirumala, Annavaram & 24/7 Hyderabad (RGIA) airport transfers. Call +91 94925 49639.',
    heading: 'Ongole to Vijayawada, Annavaram & Hyderabad Airport',
  },
  {
    slug: 'all-india-tempo-traveller-ongole',
    name: 'All-India Tours',
    title: 'All-India Tempo Tours - Sri Sai Travels Ongole',
    description:
      'All-India 12+1 AC Tempo tours from Ongole to Arunachalam, Madurai, Rameswaram, Pondicherry, Nagore–Velankanni, Kerala & Karnataka. Call +91 94925 49639.',
    heading: 'All-India Tempo Traveller Packages from Ongole',
  },
  {
    slug: 'tempo-travels-ongole',
    name: 'Tempo Travels Ongole',
    title: 'Ongole Tempo Travels - Tempo Travels in Ongole | Sri Sai Travels',
    description:
      'Trusted Tempo Travels in Ongole with 30+ years experience. Priority 12+1 Seater AC Force Tempo Traveller with push-back seats & LED TV, plus Innova Crysta, Ertiga & Etios cars. Call +91 94925 49639.',
    heading: 'Ongole Tempo Travels - 12+1 Seater AC Tempo Traveller & Cars',
  },
  {
    slug: 'wedding-tempo-traveller-ongole',
    name: 'Wedding Tempo & Cars',
    title: 'Wedding Tempo Traveller & AC Cars in Ongole - Sri Sai Travels',
    description:
      'Punctual 12+1 Seater AC Tempo Travellers & chauffeur-driven AC cars in Ongole for weddings, receptions, muhurtham transfers & guest pickups. Custom packages available. Call +91 94925 49639.',
    heading: 'Wedding Tempo Traveller & Guest Transport in Ongole',
  },
  {
    slug: 'hyderabad-airport-tempo-car-ongole',
    name: 'Hyderabad Airport',
    title: 'Ongole to Hyderabad Airport (RGIA) Tempo & Car - 24/7 | Sri Sai Travels',
    description:
      '24/7 Ongole to Hyderabad (RGIA), Bengaluru (BLR) & Vijayawada airport pickup and drop in 12+1 Seater AC Force Tempo Traveller or Innova Crysta, Ertiga & Etios cars. Call +91 94925 49639.',
    heading: '24/7 Ongole to Hyderabad (RGIA) & Bengaluru Airport Tempo & Cars',
  },
];

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const [{ RoutePage }, { StaticInfoPage }, { ReviewPage }, { ROUTE_GUIDES }] = await Promise.all([
  vite.ssrLoadModule('/src/components/RoutePage.tsx'),
  vite.ssrLoadModule('/src/components/StaticInfoPage.tsx'),
  vite.ssrLoadModule('/src/components/ReviewPage.tsx'),
  vite.ssrLoadModule('/src/data/routes.ts'),
]);

for (const route of ROUTES) {
  const url = `${SITE_URL}/${route.slug}`;
  const title = escHtml(route.title);
  const desc = escHtml(route.description);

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
  html = html.replace(/    <link rel="preload" as="image"[^>]*\/>\n/g, '');
  const routeGuide = ROUTE_GUIDES.find((item) => item.slug === route.slug);
  const body = routeGuide
    ? renderToString(React.createElement(RoutePage, { route: routeGuide, lang: 'en', onNavigate: () => {} }))
    : route.slug === 'review'
      ? renderToString(React.createElement(ReviewPage, { lang: 'en', onNavigate: () => {} }))
      : renderToString(React.createElement(StaticInfoPage, {
          slug: `/${route.slug}`,
          lang: 'en',
          onNavigate: () => {},
          onOpenSectionLightbox: () => {},
        }));
  html = replaceOrThrow(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`, 'route body');
  html = replaceOrThrow(html, /<title>.*?<\/title>/s, `<title>${title}</title>`, 'title');
  html = replaceOrThrow(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${desc}" />`,
    'meta description'
  );
  html = html.replace(/    <noscript>[\s\S]*?<\/noscript>\n/, '');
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

  const outDir = path.join(distDir, route.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  console.log(`Prerendered SEO route: /${route.slug}/index.html`);
}
await vite.close();
