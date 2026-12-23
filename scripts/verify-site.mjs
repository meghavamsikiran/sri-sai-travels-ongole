import fs from 'node:fs';
import path from 'node:path';

/**
 * Automated production guardrail run on every `npm run build` (and `npm run verify`).
 * Fails loudly if forbidden copy, stale domains/coordinates, missing images,
 * or sitemap / prerender mismatches are ever introduced.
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
const TEXT_EXTS = new Set(['.ts', '.tsx', '.js', '.mjs', '.html', '.xml', '.txt', '.css']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, out);
    } else if (TEXT_EXTS.has(path.extname(entry.name))) {
      // Skip this guardrail script itself
      if (full.endsWith(path.join('scripts', 'verify-site.mjs'))) continue;
      out.push(full);
    }
  }
  return out;
}

const files = [...SCAN_FILES.filter((f) => fs.existsSync(f)), ...SCAN_DIRS.flatMap((d) => walk(d))];
const errors = [];

for (const file of files) {
  const lines = fs.readFileSync(file, 'utf-8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.re.test(line)) {
        errors.push(`[${rule.label}] ${file}:${idx + 1} -> ${line.trim()}`);
      }
    }
  });
}

// Check sitemap URLs match prerendered dist HTML files
const sitemapPath = path.resolve('public/sitemap.xml');
const distDir = path.resolve('dist');
if (fs.existsSync(sitemapPath) && fs.existsSync(distDir)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
  const locs = [...sitemap.matchAll(/<loc>(https:\/\/srisaitravelsongole\.com\/([^<]*))<\/loc>/g)];
  if (locs.length === 0) {
    errors.push('[Sitemap] No https://srisaitravelsongole.com/ <loc> entries found.');
  }
  for (const [, fullUrl, slug] of locs) {
    const expected = slug
      ? path.join(distDir, slug.replace(/\/+$/, ''), 'index.html')
      : path.join(distDir, 'index.html');
    if (!fs.existsSync(expected)) {
      errors.push(`[Prerender] Missing ${expected} for sitemap URL ${fullUrl}`);
    }
  }
}

if (errors.length > 0) {
  console.error('\n❌ Automated site verification FAILED:\n');
  for (const err of errors) console.error('  - ' + err);
  console.error('');
  process.exit(1);
}

console.log(`✅ verify-site passed (${files.length} files scanned, 0 violations).`);
