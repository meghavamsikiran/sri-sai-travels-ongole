/**
 * Zero-dependency multilingual, cross-script, typo-tolerant search engine.
 * Handles English, Telugu, Tamil, Hindi (Devanagari), and mixed scripts
 * (Tenglish / Tanglish / Hinglish) with Indian phonetic folding and
 * Damerau-Levenshtein edit distance.
 */

const ZERO_WIDTH_RE = /[\u200B-\u200F\uFEFF]/g;
const PUNCT_RE = /[^\p{L}\p{M}\p{N}\s]+/gu;

/**
 * Compact Telugu / Devanagari / Tamil → Latin phonetic transliteration map.
 * Enables cross-script matching and spelling-mistake recovery when users
 * type Telugu, Hindi, or Tamil with swapped vowels/matras/aspirates.
 */
const INDIC_TO_LATIN: Record<string, string> = {
  // ── Telugu (U+0C00–U+0C7F) ──
  'అ': 'a', 'ఆ': 'a', 'ఇ': 'i', 'ఈ': 'i', 'ఉ': 'u', 'ఊ': 'u', 'ఋ': 'ru', 'ౠ': 'ru',
  'ఎ': 'e', 'ఏ': 'e', 'ఐ': 'ai', 'ఒ': 'o', 'ఓ': 'o', 'ఔ': 'au',
  'క': 'k', 'ఖ': 'k', 'గ': 'g', 'ఘ': 'g', 'ఙ': 'n',
  'చ': 'c', 'ఛ': 'c', 'జ': 'j', 'ఝ': 'j', 'ఞ': 'n',
  'ట': 't', 'ఠ': 't', 'డ': 'd', 'ఢ': 'd', 'ణ': 'n',
  'త': 't', 'థ': 't', 'ద': 'd', 'ధ': 'd', 'న': 'n',
  'ప': 'p', 'ఫ': 'f', 'బ': 'b', 'భ': 'b', 'మ': 'm',
  'య': 'y', 'ర': 'r', 'ఱ': 'r', 'ల': 'l', 'ళ': 'l', 'ఴ': 'l',
  'వ': 'v', 'శ': 's', 'ష': 's', 'స': 's', 'హ': 'h',
  'ా': 'a', 'ి': 'i', 'ీ': 'i', 'ు': 'u', 'ూ': 'u', 'ృ': 'ru', 'ౄ': 'ru',
  'ె': 'e', 'ే': 'e', 'ై': 'ai', 'ొ': 'o', 'ో': 'o', 'ౌ': 'au',
  '్': '', 'ం': 'n', 'ః': 'h', 'ఁ': 'n',

  // ── Devanagari / Hindi (U+0900–U+097F) ──
  'अ': 'a', 'आ': 'a', 'इ': 'i', 'ई': 'i', 'उ': 'u', 'ऊ': 'u', 'ऋ': 'ru',
  'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऑ': 'o', 'ऍ': 'e',
  'क': 'k', 'ख': 'k', 'ग': 'g', 'घ': 'g', 'ङ': 'n',
  'च': 'c', 'छ': 'c', 'ज': 'j', 'झ': 'j', 'ञ': 'n',
  'ट': 't', 'ठ': 't', 'ड': 'd', 'ढ': 'd', 'ण': 'n',
  'त': 't', 'थ': 't', 'द': 'd', 'ध': 'd', 'न': 'n',
  'प': 'p', 'फ': 'f', 'ब': 'b', 'भ': 'b', 'म': 'm',
  'य': 'y', 'र': 'r', 'ऱ': 'r', 'ल': 'l', 'ळ': 'l', 'ऴ': 'l',
  'व': 'v', 'श': 's', 'ष': 's', 'स': 's', 'ह': 'h',
  'क़': 'k', 'ख़': 'k', 'ग़': 'g', 'ज़': 'j', 'ड़': 'd', 'ढ़': 'd', 'फ़': 'f',
  'ा': 'a', 'ि': 'i', 'ी': 'i', 'ु': 'u', 'ू': 'u', 'ृ': 'ru',
  'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ॉ': 'o', 'ॅ': 'e',
  '्': '', 'ं': 'n', 'ँ': 'n', 'ः': 'h', '़': '',

  // ── Tamil (U+0B80–U+0BFF) ──
  'அ': 'a', 'ஆ': 'a', 'இ': 'i', 'ஈ': 'i', 'உ': 'u', 'ஊ': 'u',
  'எ': 'e', 'ஏ': 'e', 'ஐ': 'ai', 'ஒ': 'o', 'ஓ': 'o', 'ஔ': 'au',
  'க': 'k', 'ங': 'n', 'ச': 'c', 'ஞ': 'n', 'ட': 't', 'ண': 'n',
  'த': 't', 'ந': 'n', 'ன': 'n', 'ப': 'p', 'ம': 'm',
  'ய': 'y', 'ர': 'r', 'ற': 'r', 'ல': 'l', 'ள': 'l', 'ழ': 'l',
  'வ': 'v', 'ஜ': 'j', 'ஷ': 's', 'ஸ': 's', 'ஹ': 'h', 'ஶ': 's',
  'ா': 'a', 'ி': 'i', 'ீ': 'i', 'ு': 'u', 'ூ': 'u',
  'ெ': 'e', 'ே': 'e', 'ை': 'ai', 'ொ': 'o', 'ோ': 'o', 'ௌ': 'au',
  '்': '', 'ஃ': 'h',
};

const INDIC_CONSONANTS_RE = /[\u0915-\u0939\u0958-\u095F\u0B95-\u0BB9\u0C15-\u0C39]/;
const INDIC_MATRA_OR_VIRAMA_RE = /[\u093E-\u094D\u0955-\u0957\u0BBE-\u0BCD\u0C3E-\u0C4D\u0C55-\u0C56]/;
const HAS_INDIC_RE = /\p{Script=Devanagari}|\p{Script=Tamil}|\p{Script=Telugu}/u;

export function normalizeText(raw: string): string {
  return raw
    .normalize('NFKC')
    .replace(ZERO_WIDTH_RE, '')
    .toLowerCase()
    .replace(PUNCT_RE, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Transliterates Indic characters into a simplified Latin phonetic string
 * (inherent 'a' inserted loosely between consonants so "శ్రీశైలం" ≈ "srisailam",
 * "திருப்பதி" ≈ "tiruppati", "श्रीशैलम" ≈ "srisailam").
 */
export function indicToRoman(input: string): string {
  if (!HAS_INDIC_RE.test(input)) return input;
  const chars = Array.from(input);
  let out = '';
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const mapped = INDIC_TO_LATIN[ch];
    if (mapped !== undefined) {
      out += mapped;
      // Add inherent 'a' after bare consonant when next char is another consonant
      if (INDIC_CONSONANTS_RE.test(ch)) {
        const next = chars[i + 1];
        if (next && INDIC_CONSONANTS_RE.test(next) && !INDIC_MATRA_OR_VIRAMA_RE.test(next)) {
          out += 'a';
        }
      }
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * Folds Indian-language spelling ambiguities into a compact phonetic skeleton.
 * e.g. "Thirupathi" / "Tirupathy" / "Tirupati" → "tirupati"
 *      "Shrisailam" / "Srisilam" / "Sri Sailam" → "sriselam"
 *      "Murudeswar" / "Murudeshwar" → "murudesvar"
 *      "Velangi" / "Velankanni" / "Velanganni" → "velankani" / "velangi"
 */
export function toPhoneticSkeleton(raw: string): string {
  let s = normalizeText(indicToRoman(raw));
  if (!s) return '';

  // Strip combining marks left on Latin characters
  s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');

  // Tamil / South Indian consonant voicing & transliteration harmonization
  s = s
    .replace(/ph/g, 'f')
    .replace(/bh/g, 'b')
    .replace(/dh/g, 'd')
    .replace(/th/g, 't')
    .replace(/sh/g, 's')
    .replace(/zh/g, 'l')
    .replace(/kh/g, 'k')
    .replace(/gh/g, 'g')
    .replace(/jh/g, 'j')
    .replace(/ch/g, 'c')
    .replace(/wh/g, 'v')
    .replace(/w/g, 'v')
    .replace(/q/g, 'k')
    .replace(/z/g, 's')
    .replace(/x/g, 'ks')
    .replace(/ck/g, 'k')
    .replace(/ng/g, 'n')
    .replace(/nk/g, 'n')
    .replace(/ey/g, 'i')
    .replace(/ee/g, 'i')
    .replace(/ii/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/uu/g, 'u')
    .replace(/aa/g, 'a')
    .replace(/ae/g, 'e')
    .replace(/ai/g, 'e')
    .replace(/ay/g, 'e')
    .replace(/ou/g, 'u')
    .replace(/au/g, 'o')
    .replace(/y$/g, 'i')
    .replace(/g/g, 'k')
    .replace(/p/g, 'p')
    .replace(/d/g, 'd')
    .replace(/t/g, 't');

  // Collapse repeated characters: "uduppi" -> "udupi", "alleppy" -> "alepi", "mantraalayam" -> "mantralayam"
  s = s.replace(/([a-z0-9])\1+/g, '$1');

  // Also gently normalize common regional vowel endings in Telugu/Tamil/Hindi
  // (keep single space separation so token matching stays sharp)
  return s;
}

/**
 * Strips vowels inside tokens > 3 chars to catch severe vowel typos
 * (e.g. "trvdrum" -> "trvdrm", "srisalm" -> "srslm", "bnglr" -> "bnglr").
 */
export function toConsonantKey(skeletonToken: string): string {
  if (skeletonToken.length <= 3) return skeletonToken;
  return skeletonToken[0] + skeletonToken.slice(1).replace(/[aeiou]/g, '');
}

/**
 * Bounded Damerau-Levenshtein distance (treats adjacent transpositions as 1 edit).
 * Returns maxDist + 1 if distance exceeds maxDist for fast early exit.
 */
export function damerauLevenshtein(a: string, b: string, maxDist: number): number {
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;
  if (a === b) return 0;

  const prev2 = new Array<number>(lenB + 1);
  const prev = new Array<number>(lenB + 1);
  const curr = new Array<number>(lenB + 1);

  for (let j = 0; j <= lenB; j++) prev[j] = j;

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= lenB; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(
        prev[j] + 1,      // deletion
        curr[j - 1] + 1,  // insertion
        prev[j - 1] + cost // substitution
      );
      if (
        i > 1 &&
        j > 1 &&
        a[i - 1] === b[j - 2] &&
        a[i - 2] === b[j - 1]
      ) {
        val = Math.min(val, prev2[j - 2] + 1); // transposition
      }
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= lenB; j++) {
      prev2[j] = prev[j];
      prev[j] = curr[j];
    }
  }
  return prev[lenB];
}

function allowedEdits(tokenLen: number): number {
  if (tokenLen <= 2) return 0;
  if (tokenLen === 3) return 1;
  if (tokenLen <= 5) return 1;
  if (tokenLen <= 8) return 2;
  return 3;
}

export interface SearchDocument {
  id: string;
  terms: string[];       // raw searchable strings (titles in all langs + aliases)
  primaryTerms: string[]; // higher-weight strings (titles & primary names)
}

export interface PreparedDocument {
  id: string;
  primaryNorms: string[];
  primaryJoined: string[];
  primarySkeletons: string[];
  primaryTokens: string[];
  allNorms: string[];
  allJoined: string[];
  allSkeletons: string[];
  allTokens: string[];
  consonantTokens: string[];
}

export function prepareSearchDocuments(docs: SearchDocument[]): Map<string, PreparedDocument> {
  const map = new Map<string, PreparedDocument>();
  for (const doc of docs) {
    const primaryNorms = [...new Set(doc.primaryTerms.map(normalizeText).filter(Boolean))];
    const primaryJoined = [...new Set(primaryNorms.map((s) => s.replace(/\s+/g, '')))];
    const primarySkeletons = [...new Set(doc.primaryTerms.map(toPhoneticSkeleton).filter(Boolean))];
    const primaryTokens = [
      ...new Set(
        [...primaryNorms, ...primarySkeletons]
          .flatMap((s) => s.split(' '))
          .filter((t) => t.length >= 2)
      ),
    ];

    const allRaw = [...doc.primaryTerms, ...doc.terms];
    const allNorms = [...new Set(allRaw.map(normalizeText).filter(Boolean))];
    const allJoined = [...new Set(allNorms.map((s) => s.replace(/\s+/g, '')))];
    const allSkeletons = [...new Set(allRaw.map(toPhoneticSkeleton).filter(Boolean))];
    const allTokens = [
      ...new Set(
        [...allNorms, ...allSkeletons]
          .flatMap((s) => s.split(' '))
          .filter((t) => t.length >= 2)
      ),
    ];
    const consonantTokens = [
      ...new Set(
        allSkeletons
          .flatMap((s) => s.split(' '))
          .filter((t) => t.length >= 4)
          .map(toConsonantKey)
          .filter((t) => t.length >= 3)
      ),
    ];

    map.set(doc.id, {
      id: doc.id,
      primaryNorms,
      primaryJoined,
      primarySkeletons,
      primaryTokens,
      allNorms,
      allJoined,
      allSkeletons,
      allTokens,
      consonantTokens,
    });
  }
  return map;
}

export interface SearchMatch {
  id: string;
  score: number;
  fuzzyOnly: boolean;
}

function scoreSingleToken(
  normTok: string,
  skelTok: string,
  consTok: string,
  doc: PreparedDocument
): { score: number; isFuzzy: boolean } {
  // 1. Exact primary match / prefix
  for (const p of doc.primaryNorms) {
    if (p === normTok) return { score: 120, isFuzzy: false };
    if (p.startsWith(normTok)) return { score: 100, isFuzzy: false };
  }
  for (const p of doc.primaryTokens) {
    if (p === normTok || (skelTok.length >= 2 && p === skelTok)) {
      return { score: 96, isFuzzy: false };
    }
    if (p.startsWith(normTok) || (skelTok.length >= 2 && p.startsWith(skelTok))) {
      return { score: 86, isFuzzy: false };
    }
  }

  // 2. Exact / prefix across all aliases (native scripts + Tanglish/Hinglish/Tenglish)
  for (const t of doc.allNorms) {
    if (t === normTok) return { score: 92, isFuzzy: false };
    if (t.startsWith(normTok)) return { score: 82, isFuzzy: false };
  }
  for (const t of doc.allTokens) {
    if (t === normTok) return { score: 84, isFuzzy: false };
    if (skelTok.length >= 2 && t === skelTok) return { score: 78, isFuzzy: false };
    if (t.startsWith(normTok)) return { score: 72, isFuzzy: false };
    if (skelTok.length >= 2 && t.startsWith(skelTok)) return { score: 68, isFuzzy: false };
  }

  // 3. Substring match inside joined phrases (handles "srisailam" vs "sri sailam", "tirupathi" vs "tirupathi temple")
  if (normTok.length >= 3) {
    for (const j of doc.primaryJoined) {
      if (j.includes(normTok)) return { score: 66, isFuzzy: false };
    }
    for (const j of doc.allJoined) {
      if (j.includes(normTok)) return { score: 56, isFuzzy: false };
    }
  }
  if (skelTok.length >= 3) {
    for (const s of doc.primarySkeletons) {
      if (s.replace(/\s+/g, '').includes(skelTok)) return { score: 62, isFuzzy: false };
    }
    for (const s of doc.allSkeletons) {
      if (s.replace(/\s+/g, '').includes(skelTok)) return { score: 52, isFuzzy: false };
    }
  }

  // 4. Fuzzy Damerau-Levenshtein across both normalized & phonetic tokens
  const maxD = allowedEdits(skelTok.length || normTok.length);
  if (maxD > 0) {
    let bestScore = 0;
    const candidates = [
      { tok: skelTok, list: doc.primaryTokens, boost: 12 },
      { tok: normTok, list: doc.primaryTokens, boost: 10 },
      { tok: skelTok, list: doc.allTokens, boost: 4 },
      { tok: normTok, list: doc.allTokens, boost: 2 },
    ];
    for (const { tok, list, boost } of candidates) {
      if (!tok || tok.length < 3) continue;
      for (const target of list) {
        if (target.length < 3) continue;
        // Full-word fuzzy match
        const d = damerauLevenshtein(tok, target, maxD);
        if (d <= maxD) {
          // Guard against noisy 3-char matches like "car" matching "bar" if len=3 and first char differs
          if (tok.length === 3 && d === 1 && tok[0] !== target[0]) continue;
          const sc = 48 + boost - d * 11;
          if (sc > bestScore) bestScore = sc;
        } else if (tok.length >= 4 && target.length > tok.length) {
          // Prefix fuzzy match (user still mid-typing with a typo, e.g., "shrisal" -> "srisailam")
          const prefix = target.slice(0, tok.length);
          const pd = damerauLevenshtein(tok, prefix, Math.min(maxD, 2));
          if (pd <= 1 || (tok.length >= 6 && pd <= 2)) {
            const sc = 42 + boost - pd * 12;
            if (sc > bestScore) bestScore = sc;
          }
        }
      }
    }
    if (bestScore > 0) return { score: bestScore, isFuzzy: true };
  }

  // 5. Consonant-skeleton fallback for severe vowel typos ("srslm" -> "srisailam", "trpt" -> "tirupati")
  if (consTok.length >= 3) {
    for (const ct of doc.consonantTokens) {
      if (ct === consTok) return { score: 34, isFuzzy: true };
      if (ct.startsWith(consTok) && consTok.length >= 3) return { score: 28, isFuzzy: true };
      if (consTok.length >= 4) {
        const cd = damerauLevenshtein(consTok, ct, 1);
        if (cd <= 1) return { score: 24, isFuzzy: true };
      }
    }
  }

  return { score: 0, isFuzzy: false };
}

export function runFuzzySearch(
  rawQuery: string,
  preparedDocs: Map<string, PreparedDocument>,
  limit = 12
): SearchMatch[] {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery) return [];

  const skelQuery = toPhoneticSkeleton(rawQuery);
  const joinedNorm = normQuery.replace(/\s+/g, '');
  const joinedSkel = skelQuery.replace(/\s+/g, '');
  const rawTokens = normQuery.split(' ').filter(Boolean);

  const matches: SearchMatch[] = [];

  for (const doc of preparedDocs.values()) {
    let phraseBoost = 0;
    let exactPhraseHit = false;

    // Full-phrase boost for multi-word queries like "sri sailam", "dwaraka tirumala", "kanaka durga"
    for (const p of doc.primaryNorms) {
      if (p === normQuery) {
        phraseBoost = Math.max(phraseBoost, 90);
        exactPhraseHit = true;
      } else if (p.startsWith(normQuery)) {
        phraseBoost = Math.max(phraseBoost, 65);
        exactPhraseHit = true;
      } else if (p.includes(normQuery)) {
        phraseBoost = Math.max(phraseBoost, 45);
        exactPhraseHit = true;
      }
    }
    if (!exactPhraseHit && joinedNorm.length >= 3) {
      for (const pj of doc.primaryJoined) {
        if (pj === joinedNorm) {
          phraseBoost = Math.max(phraseBoost, 80);
          exactPhraseHit = true;
        } else if (pj.startsWith(joinedNorm)) {
          phraseBoost = Math.max(phraseBoost, 55);
          exactPhraseHit = true;
        }
      }
    }
    if (!exactPhraseHit && joinedSkel.length >= 3) {
      for (const ps of doc.primarySkeletons) {
        const psj = ps.replace(/\s+/g, '');
        if (psj === joinedSkel) {
          phraseBoost = Math.max(phraseBoost, 72);
          exactPhraseHit = true;
        } else if (psj.startsWith(joinedSkel)) {
          phraseBoost = Math.max(phraseBoost, 48);
          exactPhraseHit = true;
        }
      }
    }

    // Whole-query fallback for joined names written with spaces ("sri sailam" vs "srisailam")
    let totalScore = phraseBoost;
    let matchedCount = 0;
    let anyExact = exactPhraseHit;

    for (const tok of rawTokens) {
      const skelTok = toPhoneticSkeleton(tok).replace(/\s+/g, '');
      const consTok = toConsonantKey(skelTok);
      const res = scoreSingleToken(tok, skelTok, consTok, doc);
      if (res.score > 0) {
        totalScore += res.score;
        matchedCount++;
        if (!res.isFuzzy) anyExact = true;
      }
    }

    // Check joined query against alias tokens if individual tokens missed (e.g., "sri sailam" -> "srisailam")
    if (matchedCount === 0 && rawTokens.length > 1 && joinedSkel.length >= 4) {
      const joinedCons = toConsonantKey(joinedSkel);
      const joinedRes = scoreSingleToken(joinedNorm, joinedSkel, joinedCons, doc);
      if (joinedRes.score > 0) {
        totalScore += joinedRes.score + 15;
        matchedCount = rawTokens.length;
        if (!joinedRes.isFuzzy) anyExact = true;
      }
    }

    if (matchedCount === 0 && phraseBoost === 0) continue;

    // Require high match ratio for multi-word queries so irrelevant single-word hits don't crowd top results
    if (rawTokens.length >= 2 && matchedCount > 0) {
      const coverage = matchedCount / rawTokens.length;
      if (coverage === 1) {
        totalScore += 35; // big boost when every word matched
      } else {
        totalScore *= 0.45 + 0.35 * coverage;
      }
    }

    matches.push({
      id: doc.id,
      score: totalScore,
      fuzzyOnly: !anyExact,
    });
  }

  matches.sort((a, b) => b.score - a.score);
  return matches.slice(0, limit);
}
