import fs from 'node:fs';
import path from 'node:path';

/**
 * Automated production guardrail run on every `npm run build` (and `npm run verify`).
 * Enforces:
 * - Forbidden copy, stale domains, and old coordinates
 * - Route parity between src/, scripts/prerender-routes.mjs, public/sitemap.xml, and dist/
 * - Every referenced /images/* asset exists in public/
 * - FAQPage JSON-LD exists only on homepage (dist/index.html), never sub-pages
 */

const FORBIDDEN_PATTERNS = [
  { label: 'Forbidden "rental" wording', re: /rental/i },
  { label: 'Forbidden "14-seater" capacity', re: /14[- ]?seater/i },
  { label: 'Forbidden "17-seater" capacity', re: /17[- ]?seater/i },
  { label: 'Forbidden "1996" founding year', re: /\b1996\b/ },
  { label: 'Stale vercel.app domain', re: /vercel\.app/i },
  { label: 'Stale maps.app.goo.gl shortlink', re: /maps\.app\.goo\.gl/i },
  { label: 'Old latitude 15.5057', re: /15\.5057/ },
  { label: 'Old longitude 80.0499', re: /80\.0499/ },
  { label: 'Unreplaced TODO/FIXME', re: /\b(?:TODO|FIXME)\b/ },
];

const SCAN_DIRS = ['src', 'public', 'scripts'];
const SCAN_FILES = ['index.html'];
const TEXT_EXTS = new Set(['.ts', '.tsx', '.js', '.mjs', '.html', '.xml', '.txt', '.css', '.webmanifest']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (TEXT_EXTS.has(path.extname(entry.name))) {
      if (full.endsWith(path.join('scripts', 'verify-site.mjs'))) continue;
      out.push(full);
    }
  }
  return out;
}

const files = [...SCAN_FILES.filter((f) => fs.existsSync(f)), ...SCAN_DIRS.flatMap((d) => walk(d))];
const errors = [];

for (const file of files) {
  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.re.test(line)) {
        errors.push(`[${rule.label}] ${file}:${idx + 1} -> ${line.trim()}`);
      }
    }
  });

  // Check /images/* asset references exist in public/
  const imgRefs = content.matchAll(/\/images\/[A-Za-z0-9._-]+\.(?:webp|jpg|jpeg|png|svg)/g);
  for (const [imgPath] of imgRefs) {
    const diskPath = path.resolve('public', imgPath.slice(1));
    if (!fs.existsSync(diskPath)) {
      errors.push(`[Missing Asset] ${file} references ${imgPath}, but ${diskPath} does not exist.`);
    }
  }
}

// Check route parity across src/data/routes.ts, StaticInfoPage slugs, prerender-routes.mjs, sitemap.xml, and dist/
const sitemapPath = path.resolve('public/sitemap.xml');
const prerenderPath = path.resolve('scripts/prerender-routes.mjs');
const routesSrcPath = path.resolve('src/data/routes.ts');
const distDir = path.resolve('dist');

const staticSlugs = ['about', 'services', 'gallery', 'contact', 'book', 'review'];
const routeSlugs = fs.existsSync(routesSrcPath)
  ? [...fs.readFileSync(routesSrcPath, 'utf-8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
  : [];
const expectedSlugs = [...new Set([...staticSlugs, ...routeSlugs])];

if (fs.existsSync(prerenderPath)) {
  const prerenderSrc = fs.readFileSync(prerenderPath, 'utf-8');
  const prerenderSlugs = [...prerenderSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
  for (const slug of expectedSlugs) {
    if (!prerenderSlugs.includes(slug)) {
      errors.push(`[Prerender Parity] Missing slug "${slug}" in scripts/prerender-routes.mjs.`);
    }
  }
}

if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
  const allLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expectedUrls = new Set([
    'https://srisaitravelsongole.com/',
    ...expectedSlugs.map((slug) => `https://srisaitravelsongole.com/${slug}`),
  ]);
  if (new Set(allLocs).size !== allLocs.length) {
    errors.push('[Sitemap] Duplicate URLs found.');
  }
  for (const url of allLocs) {
    if (!expectedUrls.has(url)) {
      errors.push(`[Sitemap] Unexpected or noncanonical URL: ${url}`);
    }
  }
  for (const url of expectedUrls) {
    if (!allLocs.includes(url)) errors.push(`[Sitemap] Missing URL: ${url}`);
  }
  for (const [, date] of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    const timestamp = Date.parse(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(timestamp) ||
        new Date(timestamp).toISOString().slice(0, 10) !== date ||
        timestamp > Date.now()) {
      errors.push(`[Sitemap] Invalid or future lastmod date: ${date}`);
    }
  }
  const robots = fs.existsSync('public/robots.txt')
    ? fs.readFileSync('public/robots.txt', 'utf-8') : '';
  if (!/^Sitemap:\s*https:\/\/srisaitravelsongole\.com\/sitemap\.xml\s*$/m.test(robots)) {
    errors.push('[Sitemap] robots.txt must advertise the canonical sitemap URL.');
  }
  const locs = [...sitemap.matchAll(/<loc>(https:\/\/srisaitravelsongole\.com\/([^<]*))<\/loc>/g)];
  if (locs.length === 0) {
    errors.push('[Sitemap] No https://srisaitravelsongole.com/ <loc> entries found.');
  }
  const sitemapSlugs = locs.map(([, , slug]) => slug.replace(/\/+$/, '')).filter(Boolean);
  for (const slug of expectedSlugs) {
    if (!sitemapSlugs.includes(slug)) {
      errors.push(`[Sitemap Parity] Missing slug "${slug}" in public/sitemap.xml.`);
    }
  }

  if (fs.existsSync(distDir)) {
    for (const [, fullUrl, slug] of locs) {
      const cleanSlug = slug.replace(/\/+$/, '');
      const expected = cleanSlug
        ? path.join(distDir, cleanSlug, 'index.html')
        : path.join(distDir, 'index.html');
      if (!fs.existsSync(expected)) {
        errors.push(`[Prerender] Missing ${expected} for sitemap URL ${fullUrl}`);
      } else {
        const html = fs.readFileSync(expected, 'utf-8');
        const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
        if (canonical?.[1] !== fullUrl) {
          errors.push(`[Canonical] ${fullUrl} does not match its built page canonical.`);
        }
        if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) {
          errors.push(`[Sitemap] ${fullUrl} is marked noindex.`);
        }
        if (cleanSlug && html.includes('"FAQPage"')) {
          errors.push(`[Schema] Sub-page ${cleanSlug}/index.html must not include homepage FAQPage JSON-LD.`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error('\n❌ Automated site verification FAILED:\n');
  for (const err of errors) console.error('  - ' + err);
  console.error('');
  process.exit(1);
}

console.log(
  `✅ verify-site passed (${files.length} files scanned, ${expectedSlugs.length} sub-routes verified, 0 violations).`
);
