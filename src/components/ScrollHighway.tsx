import { memo, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Compass,
  MapPin,
} from 'lucide-react';
import { COPY, type Lang } from '../data/translations';
import { waUrl } from '../data/siteData';
import { UI_COPY } from '../data/uiCopy';
import { trackEvent } from '../utils/track';
import { LuxuryTempoRig } from './LuxuryTempoRig';

type MarkerKind = 'hub' | 'temple' | 'airport' | 'coast';
type ScopeKey = 'ap' | 'ts' | 'tn' | 'ka' | 'south';
type ViewBoxTuple = [number, number, number, number];

interface StopConfig {
  code: string;
  kmValue: number;
  kmLabel: string;
  plusSuffix?: boolean;
  kind: MarkerKind;
  scopeKey: ScopeKey;
  /** Auto-zoomed SVG viewBox [x, y, w, h] matching 360:302 aspect ratio so other states frame naturally */
  viewBox: ViewBoxTuple;
  img: string;
  /** Per-image focal point so key landmarks never crop awkwardly on any screen ratio */
  objectPos: string;
  slug?: string;
  /** Real projected coordinates on 360x302 South India Peninsula map (lon 73.5..84.0, lat 18.2..7.5) */
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
  /** SVG quadratic path from Ongole origin (or natural corridor hub) */
  pathD?: string;
}

const FULL_PENINSULA_VB: ViewBoxTuple = [0, 0, 360, 302];

/**
 * Ordered by Sri Sai Travels' business priority:
 * Ongole → Srisailam (~20/mo) → Tirupati → Vijayawada → Annavaram → Arunachalam → Kerala → Hyderabad (RGIA) → Bengaluru (BLR) → Pondicherry
 * Distances reflect approximate one-way driving road KM from Ongole.
 */
const STOP_CONFIG: StopConfig[] = [
  {
    code: '01',
    kmValue: 0,
    kmLabel: '0 KM',
    kind: 'hub',
    scopeKey: 'ap',
    viewBox: [106, 14, 224, 188],
    img: '/images/cta-highway.webp',
    objectPos: '72% 45%',
    x: 218.6,
    y: 90.9,
    labelX: 232,
    labelY: 94,
    anchor: 'start',
  },
  {
    code: '02',
    kmValue: 180,
    kmLabel: '~180 KM',
    kind: 'temple',
    scopeKey: 'ts',
    viewBox: [102, 16, 218, 183],
    img: '/images/dest-srisailam.webp',
    objectPos: '52% 40%',
    slug: '/srisailam-tempo-traveller-ongole',
    x: 183.6,
    y: 75.7,
    labelX: 171,
    labelY: 80,
    anchor: 'end',
  },
  {
    code: '03',
    kmValue: 260,
    kmLabel: '~260 KM',
    kind: 'temple',
    scopeKey: 'ap',
    viewBox: [110, 48, 208, 174],
    img: '/images/dest-tirupati.webp',
    objectPos: '60% 38%',
    slug: '/tirupati-tempo-traveller-ongole',
    x: 199.9,
    y: 139.6,
    labelX: 187,
    labelY: 136,
    anchor: 'end',
  },
  {
    code: '04',
    kmValue: 150,
    kmLabel: '~150 KM',
    kind: 'temple',
    scopeKey: 'ap',
    viewBox: [134, 14, 208, 174],
    img: '/images/dest-vijayawada.webp',
    objectPos: '56% 42%',
    slug: '/vijayawada-hyderabad-car-tempo-ongole',
    x: 236.5,
    y: 64.2,
    labelX: 232,
    labelY: 49,
    anchor: 'middle',
  },
  {
    code: '05',
    kmValue: 375,
    kmLabel: '~375 KM',
    kind: 'temple',
    scopeKey: 'ap',
    viewBox: [140, 8, 214, 180],
    img: '/images/dest-godavari.webp',
    objectPos: '52% 40%',
    slug: '/vijayawada-hyderabad-car-tempo-ongole',
    x: 270.6,
    y: 52.7,
    labelX: 280,
    labelY: 67,
    anchor: 'middle',
  },
  {
    code: '06',
    kmValue: 440,
    kmLabel: '~440 KM',
    kind: 'temple',
    scopeKey: 'tn',
    viewBox: [86, 60, 236, 198],
    img: '/images/dest-arunachalam.webp',
    objectPos: '46% 36%',
    slug: '/all-india-tempo-traveller-ongole',
    x: 189.5,
    y: 176.2,
    labelX: 176,
    labelY: 180,
    anchor: 'end',
  },
  {
    code: '07',
    kmValue: 850,
    kmLabel: '850+ KM',
    plusSuffix: true,
    kind: 'coast',
    scopeKey: 'south',
    viewBox: FULL_PENINSULA_VB,
    img: '/images/dest-kerala.webp',
    objectPos: '50% 45%',
    slug: '/all-india-tempo-traveller-ongole',
    x: 114.6,
    y: 233.3,
    labelX: 102,
    labelY: 236,
    anchor: 'end',
  },
  {
    code: '08',
    kmValue: 330,
    kmLabel: '~330 KM',
    kind: 'airport',
    scopeKey: 'ts',
    viewBox: [78, 8, 228, 191],
    img: '/images/dest-hyderabad.webp',
    objectPos: '50% 42%',
    slug: '/vijayawada-hyderabad-car-tempo-ongole',
    x: 170.5,
    y: 45.1,
    labelX: 158,
    labelY: 44,
    anchor: 'end',
  },
  {
    code: '09',
    kmValue: 465,
    kmLabel: '~465 KM',
    kind: 'airport',
    scopeKey: 'ka',
    viewBox: [14, 50, 282, 236],
    img: '/images/dest-karnataka.webp',
    objectPos: '50% 40%',
    slug: '/all-india-tempo-traveller-ongole',
    x: 149.1,
    y: 150.8,
    labelX: 136,
    labelY: 152,
    anchor: 'end',
  },
  {
    code: '10',
    kmValue: 455,
    kmLabel: '~455 KM',
    kind: 'coast',
    scopeKey: 'tn',
    viewBox: [96, 62, 234, 196],
    img: '/images/dest-pondicherry.webp',
    objectPos: '50% 45%',
    slug: '/all-india-tempo-traveller-ongole',
    x: 211.5,
    y: 183.8,
    labelX: 224,
    labelY: 187,
    anchor: 'start',
  },
];

/** Exact road-corridor segments with node-center endpoints so active routes never float or gap */
const ROUTE_LEGS = {
  ongole_srisailam: 'M 218.6 90.9 Q 202 80 183.6 75.7',
  ongole_tirupati: 'M 218.6 90.9 Q 214 118 199.9 139.6',
  ongole_vijayawada: 'M 218.6 90.9 Q 232 79 236.5 64.2',
  vijayawada_annavaram: 'M 236.5 64.2 Q 254 57 270.6 52.7',
  tirupati_arunachalam: 'M 199.9 139.6 Q 194 158 189.5 176.2',
  tirupati_bengaluru: 'M 199.9 139.6 Q 174 146 149.1 150.8',
  bengaluru_kerala: 'M 149.1 150.8 Q 124 190 114.6 233.3',
  ongole_hyderabad: 'M 218.6 90.9 Q 194 64 170.5 45.1',
  arunachalam_pondicherry: 'M 189.5 176.2 Q 200 181 211.5 183.8',
} as const;

type LegId = keyof typeof ROUTE_LEGS;
const LEG_ENTRIES = Object.entries(ROUTE_LEGS) as [LegId, string][];

/** Complete continuous route chain from Ongole Origin to each active chapter */
const ACTIVE_PATHS: LegId[][] = [
  [], // 01 Ongole (Origin)
  ['ongole_srisailam'], // 02 Srisailam
  ['ongole_tirupati'], // 03 Tirupati
  ['ongole_vijayawada'], // 04 Vijayawada
  ['ongole_vijayawada', 'vijayawada_annavaram'], // 05 Annavaram
  ['ongole_tirupati', 'tirupati_arunachalam'], // 06 Arunachalam
  ['ongole_tirupati', 'tirupati_bengaluru', 'bengaluru_kerala'], // 07 Kerala
  ['ongole_hyderabad'], // 08 Hyderabad (RGIA)
  ['ongole_tirupati', 'tirupati_bengaluru'], // 09 Bengaluru (BLR)
  ['ongole_tirupati', 'tirupati_arunachalam', 'arunachalam_pondicherry'], // 10 Pondicherry
];

/** Authentic South India peninsula outline projected into 360x320 (West Coast → Kanyakumari → East Coast) */
const PENINSULA_PATH =
  'M 12 0 L 18 36 L 26 70 L 33.5 93.3 L 42.4 108.7 L 54 134 L 64.1 158.4 L 78 182 L 91.7 201.9 L 106 236.4 L 116 256 L 126.2 274.4 L 144.3 284.8 L 164 276 L 180 264 L 196.6 253.2 L 200 236 L 212.4 214.4 L 212.4 183.8 L 221 168 L 225.8 154 L 222.5 118.1 L 223.7 90.9 L 236 80 L 251.3 72.9 L 268 62 L 284 52.4 L 300 42 L 315.2 33.1 L 333 20 L 352 0 Z';

/** Subtle state borders separating Telangana, Andhra Pradesh, Karnataka, Tamil Nadu & Kerala */
const STATE_BORDERS = [
  'M 154.7 75 L 182 72 L 211.2 61.9 L 234 55 L 252.8 43.6', // TS / AP
  'M 139.9 30.5 L 146 56 L 154.7 75', // TS / KA
  'M 154.7 75 L 131 101.1 L 142 118 L 151.8 132.5 L 151.8 150', // KA / AP
  'M 151.8 150 L 151.8 161.3 L 136 176 L 110.2 197.9', // KA / TN
  'M 151.8 150 L 178 148 L 196.3 145.6 L 225.8 154', // AP / TN
  'M 89.4 192.7 L 110.2 197.9', // KA / KL
  'M 110.2 197.9 L 122 214 L 131 229.3 L 134 248 L 133.9 260.7 L 144.3 284.8', // KL / TN
];

const RADAR_LABELS: Record<
  Lang,
  {
    scopes: Record<ScopeKey, string>;
    bay: string;
    arabian: string;
    chennai: string;
    panIndia: string;
    approxNote: string;
    legendOrigin: string;
    legendAirport: string;
    legendTemple: string;
    legendCoast: string;
  }
> = {
  en: {
    scopes: {
      ap: 'Andhra Pradesh',
      ts: 'AP & Telangana',
      tn: 'AP & Tamil Nadu',
      ka: 'Karnataka & AP',
      south: 'South India',
    },
    bay: 'BAY OF BENGAL',
    arabian: 'ARABIAN SEA',
    chennai: 'CHENNAI',
    panIndia: 'PAN-INDIA PERMITS',
    approxNote: 'Approx. one-way road distance from Ongole',
    legendOrigin: 'Origin (Ongole)',
    legendAirport: 'Airport',
    legendTemple: 'Pilgrimage',
    legendCoast: 'Coast / Tour',
  },
  te: {
    scopes: {
      ap: 'ఆంధ్రప్రదేశ్',
      ts: 'ఏపీ & తెలంగాణ',
      tn: 'ఏపీ & తమిళనాడు',
      ka: 'కర్ణాటక & ఏపీ',
      south: 'దక్షిణ భారతదేశం',
    },
    bay: 'బంగాళాఖాతం',
    arabian: 'అరేబియా సముద్రం',
    chennai: 'చెన్నై',
    panIndia: 'ఆల్-ఇండియా పర్మిట్లు',
    approxNote: 'ఒంగోలు నుండి సుమారు రోడ్డు దూరం (ఒక వైపు)',
    legendOrigin: 'ప్రారంభం (ఒంగోలు)',
    legendAirport: 'ఎయిర్‌పోర్ట్',
    legendTemple: 'పుణ్యక్షేత్రం',
    legendCoast: 'తీరం / టూర్',
  },
  ta: {
    scopes: {
      ap: 'ஆந்திரப் பிரதேசம்',
      ts: 'ஏபி & தெலுங்கானா',
      tn: 'ஏபி & தமிழ்நாடு',
      ka: 'கர்நாடகா & ஏபி',
      south: 'தென்னிந்தியா',
    },
    bay: 'வங்காள விரிகுடா',
    arabian: 'அரபிக்கடல்',
    chennai: 'சென்னை',
    panIndia: 'ஆல்-இந்தியா பர்மிட்',
    approxNote: 'ஓங்கோலில் இருந்து தோராய சாலை தூரம் (ஒரு வழி)',
    legendOrigin: 'தொடக்கம் (ஓங்கோல்)',
    legendAirport: 'விமானம்',
    legendTemple: 'கோவில்',
    legendCoast: 'கடற்கரை / சுற்றுலா',
  },
  hi: {
    scopes: {
      ap: 'आंध्र प्रदेश',
      ts: 'आंध्र व तेलंगाना',
      tn: 'आंध्र व तमिलनाडु',
      ka: 'कर्नाटक व आंध्र',
      south: 'दक्षिण भारत',
    },
    bay: 'बंगाल की खाड़ी',
    arabian: 'अरब सागर',
    chennai: 'चेन्नई',
    panIndia: 'ऑल-इंडिया परमिट',
    approxNote: 'ओंगोल से अनुमानित सड़क दूरी (एक तरफ)',
    legendOrigin: 'प्रारंभ (ओंगोल)',
    legendAirport: 'एयरपोर्ट',
    legendTemple: 'तीर्थस्थल',
    legendCoast: 'तट / टूर',
  },
};

/** Crisp miniature Airplane SVG icon (centered around 0,0) for RGIA & BLR airport markers */
function AirplaneIcon({ color }: { color: string }) {
  return (
    <path
      d="M0,-5.4 L1.1,-1.5 L5.2,1.1 L5.2,2.3 L1.1,0.8 L1.0,3.6 L2.4,4.7 L2.4,5.4 L0,4.7 L-2.4,5.4 L-2.4,4.7 L-1.0,3.6 L-1.1,0.8 L-5.2,2.3 L-5.2,1.1 L-1.1,-1.5 Z"
      fill={color}
      transform="rotate(32)"
    />
  );
}

/** Crisp geometric South Indian Temple Gopuram icon (centered around 0,0) for pilgrimage markers */
function TempleIcon({ color }: { color: string }) {
  return (
    <g fill={color}>
      <circle cx={0} cy={-4.6} r={0.8} />
      <polygon points="0,-3.9 -2.3,-1.8 2.3,-1.8" />
      <rect x={-3.1} y={-1.4} width={6.2} height={1.6} rx={0.2} />
      <rect x={-3.9} y={0.6} width={7.8} height={2.1} rx={0.2} />
      <rect x={-4.6} y={3.1} width={9.2} height={1.5} rx={0.2} />
    </g>
  );
}

/** Crisp miniature Wave SVG icon (centered around 0,0) for coastal/holiday markers (Kerala & Pondicherry) */
function CoastIcon({ color }: { color: string }) {
  return (
    <g
      fill="none"
      stroke={color}
      strokeWidth={1.15}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M-4.3,-1.2 Q-2.2,-3.2 0,-1.2 T4.3,-1.2" />
      <path d="M-4.3,1.8 Q-2.2,-0.2 0,1.8 T4.3,1.8" />
    </g>
  );
}

/** Distinct double-ring Origin bullseye marker reserved strictly for Ongole */
function OriginHubMarker({ active }: { active: boolean }) {
  return (
    <g>
      <circle r={active ? 6.8 : 5.8} fill="#18110E" stroke="#E28F6E" strokeWidth={1.6} />
      <circle r={active ? 3.2 : 2.8} fill={active ? '#FDF8F3' : '#E28F6E'} />
    </g>
  );
}

function formatKmLabel(kmValue: number, kmUnit: string, isOrigin: boolean, isPlus: boolean): string {
  if (isOrigin) return `0 ${kmUnit}`;
  if (isPlus) return `${kmValue.toLocaleString('en-IN')}+ ${kmUnit}`;
  return `~${kmValue.toLocaleString('en-IN')} ${kmUnit}`;
}

/** Smooth plateau interpolation synchronized with active stop */
function interpolateKm(progress: number): { value: number; isPlus: boolean } {
  const clamped = Math.max(0, Math.min(1, progress));
  const segCount = STOP_CONFIG.length - 1;
  const scaled = clamped * segCount;
  const lower = Math.min(segCount - 1, Math.floor(scaled));
  const rawFrac = scaled - lower;
  const t = Math.max(0, Math.min(1, (rawFrac - 0.18) / 0.64));
  const eased = t * t * (3 - 2 * t);
  const a = STOP_CONFIG[lower].kmValue;
  const b = STOP_CONFIG[lower + 1].kmValue;
  const value = Math.round(a + (b - a) * eased);
  return { value, isPlus: lower === 6 || (lower === 5 && rawFrac > 0.72) };
}

interface ScrollHighwayProps {
  lang: Lang;
  onNavigate?: (path: string) => void;
}

/**
 * Editorial Cinema Atlas:
 * Full-bleed sticky scroll narrative showcasing Sri Sai Travels' real routes
 * radiating outward from Ongole - zero floating cutouts, zero dashed overlays,
 * accurate piecewise-synchronized odometer, and pure GPU-composited motion.
 */
export const ScrollHighway = memo(function ScrollHighway({
  lang,
  onNavigate,
}: ScrollHighwayProps) {
  const prefersReducedMotion = useReducedMotion();
  const t = COPY[lang].highway;
  const aria = UI_COPY[lang].aria;
  const rLabel = RADAR_LABELS[lang];
  const waMsg = COPY[lang].waMessages.general;

  const stops = STOP_CONFIG.map((cfg, i) => ({
    ...cfg,
    kmLabel: formatKmLabel(cfg.kmValue, t.kmUnit, i === 0, Boolean(cfg.plusSuffix)),
    region: t.stopRegions[i] ?? rLabel.panIndia,
    name: t.stops[i] ?? '',
    subtitle: t.stopSubtitles[i] ?? '',
    duration: t.stopDurations[i] ?? '',
  }));

  const trackRef = useRef<HTMLElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const mapSvgRef = useRef<SVGSVGElement>(null);
  const vbRef = useRef<ViewBoxTuple>([...STOP_CONFIG[0].viewBox]);
  const kmRef = useRef<HTMLSpanElement>(null);
  const tildeRef = useRef<HTMLSpanElement>(null);
  const plusRef = useRef<HTMLSpanElement>(null);
  const stopIdxRef = useRef(0);
  const [activeStop, setActiveStop] = useState(0);
  const [roadMetrics, setRoadMetrics] = useState({ startX: 24, endX: 760 });

  // Smoothly auto-zoom & pan the SVG map viewBox whenever the active state/region changes
  useEffect(() => {
    const svg = mapSvgRef.current;
    if (!svg) return;
    const from: ViewBoxTuple = [...vbRef.current];
    const to = STOP_CONFIG[activeStop].viewBox;
    const formatVb = (v: ViewBoxTuple) =>
      `${v[0].toFixed(1)} ${v[1].toFixed(1)} ${v[2].toFixed(1)} ${v[3].toFixed(1)}`;
    if (prefersReducedMotion) {
      vbRef.current = [...to];
      svg.setAttribute('viewBox', formatVb(to));
      return;
    }
    const ctrl = animate(0, 1, {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (p) => {
        const cur: ViewBoxTuple = [
          from[0] + (to[0] - from[0]) * p,
          from[1] + (to[1] - from[1]) * p,
          from[2] + (to[2] - from[2]) * p,
          from[3] + (to[3] - from[3]) * p,
        ];
        vbRef.current = cur;
        svg.setAttribute('viewBox', formatVb(cur));
      },
    });
    return () => ctrl.stop();
  }, [activeStop, prefersReducedMotion]);

  useEffect(() => {
    const measure = () => {
      const roadW = roadRef.current?.clientWidth ?? window.innerWidth - 96;
      const isMobile = window.innerWidth < 640;
      const vanW = isMobile ? 96 : 178;
      // Align van center accurately across the 10 chapter stops (5% .. 95%) while keeping headlights on-screen
      const startX = Math.max(isMobile ? 4 : 2, roadW * 0.05 - vanW / 2);
      const endX = Math.min(
        Math.max(startX, roadW - vanW - (isMobile ? 10 : 8)),
        roadW * 0.95 - vanW / 2
      );
      setRoadMetrics({ startX, endX });
    };
    measure();
    const ro =
      typeof ResizeObserver !== 'undefined' && roadRef.current
        ? new ResizeObserver(measure)
        : null;
    if (ro && roadRef.current) ro.observe(roadRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 68px', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 1000 : 140,
    damping: prefersReducedMotion ? 100 : 32,
    restDelta: 0.001,
  });
  const driver = prefersReducedMotion ? scrollYProgress : smooth;

  // Subtle background vertical parallax (kept within scale bleed so edges never show)
  const bgY = useTransform(
    driver,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [14, -14]
  );
  const scrollCueOpacity = useTransform(driver, [0, 0.14], [1, 0]);
  const railScaleX = driver;

  // Dedicated asphalt highway tempo rig animations (100% GPU-composited)
  const vanX = useTransform(driver, [0, 1], [roadMetrics.startX, roadMetrics.endX]);
  const wheelRotate = useTransform(driver, [0, 1], prefersReducedMotion ? [0, 0] : [0, 1620]);
  const roadDashX = useTransform(driver, [0, 1], prefersReducedMotion ? [0, 0] : [0, -240]);
  const scrollVelocity = useVelocity(driver);
  const rawPitch = useTransform(scrollVelocity, [-1.8, 0, 1.8], [0.85, 0, -0.95]);
  const vanPitch = useSpring(rawPitch, { stiffness: 180, damping: 24 });

  useMotionValueEvent(driver, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const idx = Math.min(
      stops.length - 1,
      Math.round(clamped * (stops.length - 1))
    );
    const chapterCenter = stops.length > 1 ? idx / (stops.length - 1) : 0;
    // Snap odometer display to exact chapter KM when settled near a chapter stop so badge & odometer always agree
    const nearCenter = Math.abs(clamped - chapterCenter) < 0.045;
    const { value, isPlus } = nearCenter
      ? { value: STOP_CONFIG[idx].kmValue, isPlus: Boolean(STOP_CONFIG[idx].plusSuffix) }
      : interpolateKm(clamped);
    if (kmRef.current) {
      kmRef.current.textContent = value.toLocaleString('en-IN');
    }
    if (tildeRef.current) {
      tildeRef.current.style.opacity = value > 0 && !isPlus ? '0.85' : '0';
    }
    if (plusRef.current) {
      plusRef.current.style.opacity = isPlus ? '1' : '0';
    }
    if (idx !== stopIdxRef.current) {
      stopIdxRef.current = idx;
      setActiveStop(idx);
    }
  });

  const scrollToMilestone = (stopIndex: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clampedIdx = Math.max(0, Math.min(stops.length - 1, stopIndex));
    const rect = el.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    const headerOffset = window.innerWidth >= 640 ? 68 : 60;
    const startY = absTop - headerOffset;
    const endY = absTop + rect.height - window.innerHeight;
    const ratio = stops.length > 1 ? clampedIdx / (stops.length - 1) : 0;
    const targetY = startY + ratio * Math.max(0, endY - startY);
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const current = stops[activeStop];

  return (
    <section
      id="route-atlas"
      ref={trackRef}
      aria-label={t.eyebrow}
      className="relative h-[280vh] border-y border-[#E28F6E]/20 bg-[#120D0B] sm:h-[310vh]"
    >
      {/* Sticky cinema stage (adaptive panoramic frame on mobile/tablet, full-bleed on desktop) */}
      <div className="sticky top-[60px] flex h-[calc(100svh-60px)] min-h-[520px] w-full flex-col justify-between overflow-hidden bg-[#120D0B] sm:top-[68px] sm:h-[calc(100svh-68px)] sm:min-h-[600px]">
        {/* Desktop Full-Bleed Real Destination Photography Layers (lg+) */}
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden bg-[#120D0B] lg:block">
          <motion.div style={{ y: bgY }} className="absolute inset-0">
            {stops.map((stop, i) => {
              const isActive = activeStop === i;
              const shouldPreload = Math.abs(activeStop - i) <= 1 || i === 0;
              return (
                <motion.div
                  key={stop.img}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: prefersReducedMotion ? 1.05 : isActive ? 1.06 : 1.12,
                  }}
                  transition={{
                    opacity: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
                    scale: { duration: isActive ? 6.5 : 0.8, ease: 'easeOut' },
                  }}
                  className="absolute inset-0"
                >
                  <img
                    src={stop.img}
                    alt={stop.name}
                    loading={shouldPreload ? 'eager' : 'lazy'}
                    decoding="async"
                    style={{ objectPosition: stop.objectPos }}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Editorial scrims: crisp dark reading zone left & bottom, open golden monument view right/center */}
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(18,13,11,0.92)_0%,rgba(18,13,11,0.66)_36%,rgba(18,13,11,0.2)_66%,rgba(18,13,11,0.62)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,13,11,0.8)_0%,rgba(18,13,11,0.14)_24%,rgba(18,13,11,0.14)_58%,rgba(18,13,11,0.92)_88%,#120D0B_100%)]" />

          {/* Subtle Leica-style brass viewfinder corner ticks */}
          <span className="absolute top-6 left-8 h-5 w-5 border-t border-l border-[#E28F6E]/35" />
          <span className="absolute top-6 right-8 h-5 w-5 border-t border-r border-[#E28F6E]/35" />
        </div>

        {/* TOP BAR: Compact Editorial Heading + Live Synchronized Odometer */}
        <div className="relative z-20 flex w-full flex-col justify-between gap-2 px-4 pt-3.5 sm:flex-row sm:items-start sm:gap-3 sm:px-8 sm:pt-6 lg:px-12 lg:pt-7 xl:px-16">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#E28F6E] sm:w-7" />
              <span className="text-[10px] font-semibold tracking-[0.22em] text-[#E28F6E] uppercase sm:text-[11px] sm:tracking-[0.24em]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display mt-1 text-[21px] leading-[1.08] font-medium text-[#FAF3EC] sm:mt-2 sm:text-3xl lg:text-[42px]">
              {t.titleStart}{' '}
              <em className="text-[#E28F6E] italic">{t.titleAccent}</em>
            </h2>
          </div>

          {/* Synchronized Odometer + Chapter Status (ultra-compact on mobile so photo stays generous) */}
          <div className="inline-flex shrink-0 items-center gap-3 self-start rounded-xl border border-[#E28F6E]/30 bg-[#120D0B]/88 px-3 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:gap-5 sm:rounded-2xl sm:px-5 sm:py-3">
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.2em] text-[#A09084] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E28F6E] shadow-[0_0_8px_rgba(226,143,110,0.95)]" />
                <span>{t.approaching}</span>
              </div>
              <div className="mt-0.5 min-w-[96px] text-sm font-semibold text-[#F4C9B6]">
                {current.name}
              </div>
            </div>
            <div className="hidden h-7 w-[1px] bg-white/12 sm:block" />
            <div className="flex items-baseline gap-2 sm:block sm:min-w-[110px] sm:text-right">
              <span className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.18em] text-[#A09084] uppercase sm:justify-end sm:tracking-[0.2em]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E28F6E] sm:hidden" />
                <span>{t.odometer}</span>
              </span>
              <div className="font-display tabular-nums flex items-baseline justify-end gap-0.5 text-lg leading-none font-semibold text-white sm:text-2xl">
                <span
                  ref={tildeRef}
                  style={{ opacity: 0 }}
                  className="text-sm text-[#E28F6E] transition-opacity duration-200 sm:text-base"
                >
                  ~
                </span>
                <span ref={kmRef}>0</span>
                <span
                  ref={plusRef}
                  style={{ opacity: 0 }}
                  className="text-sm text-[#E28F6E] transition-opacity duration-200 sm:text-base"
                >
                  +
                </span>
                <span className="ml-1 text-[10px] font-sans font-semibold tracking-[0.12em] text-[#E28F6E]">
                  {t.kmUnit}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Adaptive Panoramic Photo Frame (natural landscape ratio - zero awkward vertical cropping!) */}
        <div className="relative z-20 mx-4 mt-2.5 flex-1 max-h-[33svh] min-h-[150px] overflow-hidden rounded-2xl border border-[#E28F6E]/22 bg-[#1B1411] shadow-[0_14px_38px_rgba(0,0,0,0.55)] sm:mx-8 sm:mt-3.5 sm:max-h-[36svh] sm:min-h-[220px] lg:hidden">
          {stops.map((stop, i) => {
            const isActive = activeStop === i;
            const shouldPreload = Math.abs(activeStop - i) <= 1 || i === 0;
            return (
              <motion.img
                key={`mob-${stop.img}`}
                src={stop.img}
                alt={stop.name}
                loading={shouldPreload ? 'eager' : 'lazy'}
                decoding="async"
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: prefersReducedMotion ? 1 : isActive ? 1.03 : 1.08,
                }}
                transition={{
                  opacity: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: isActive ? 5.5 : 0.7, ease: 'easeOut' },
                }}
                style={{ objectPosition: stop.objectPos }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            );
          })}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0B]/65 via-transparent to-[#120D0B]/20" />
          <div className="pointer-events-none absolute bottom-2.5 left-3 flex items-center gap-2 rounded-full border border-[#E28F6E]/40 bg-[#120D0B]/85 px-3 py-1 text-[9.5px] font-semibold tracking-[0.18em] text-[#F4C9B6] uppercase">
            <span className="tabular-nums text-[#E28F6E]">{current.code} / 10</span>
            <span className="text-white/25">·</span>
            <span>{current.kmLabel}</span>
          </div>
        </div>

        {/* CENTER STAGE: Left Chapter Story + Right Cartographic South-India Atlas Radar */}
        <div className="relative z-20 flex items-end justify-between gap-6 px-4 pt-3 pb-2 sm:px-8 sm:pt-4 sm:pb-4 lg:flex-1 lg:items-center lg:px-12 lg:pt-0 lg:pb-6 xl:px-16">
          {/* Left Editorial Chapter Overlay */}
          <div className="w-full max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${current.code}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="font-display tabular-nums text-5xl leading-none font-light text-[#E28F6E]/90 sm:text-7xl lg:text-[84px]">
                    {current.code}
                  </span>
                  <div className="h-[1px] w-10 bg-[#E28F6E]/55 sm:w-14" />
                  <span className="text-[10px] font-medium tracking-[0.16em] text-[#F4C9B6] uppercase sm:text-[11px]">
                    {current.region}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-4xl leading-[1.02] font-medium text-[#FDF8F3] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:mt-3 sm:text-6xl lg:text-[64px]">
                  {current.name}
                </h3>

                <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-[#E5D9CF] sm:mt-3.5 sm:text-[15px]">
                  {current.subtitle}
                </p>

                {/* Crisp Telemetry Meta Strip */}
                <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E28F6E]/40 bg-[#120D0B]/85 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#F4C9B6] uppercase tabular-nums sm:text-[11px]">
                    <MapPin className="h-3 w-3 text-[#E28F6E]" />
                    <span>{current.kmLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#120D0B]/82 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#E8DDD4] uppercase sm:text-[11px]">
                    <Clock className="h-3 w-3 text-[#E28F6E]" />
                    <span>{current.duration}</span>
                  </span>

                  {current.slug ? (
                    <a
                      href={current.slug}
                      onClick={(e) => {
                        if (onNavigate && current.slug) {
                          e.preventDefault();
                          onNavigate(current.slug);
                        }
                      }}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#E28F6E] bg-[#E28F6E] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689] sm:text-[11px]"
                    >
                      <span>{t.routeAction}</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <a
                      href={waUrl(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', 'route_atlas')}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#E28F6E] bg-[#E28F6E] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#120D0B] uppercase transition hover:bg-[#EEA689] sm:text-[11px]"
                    >
                      <span>{t.quoteAction}</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle scroll cue visible only at Chapter 01 */}
            <motion.div
              style={{ opacity: scrollCueOpacity }}
              className="mt-4 hidden items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#E28F6E]/85 uppercase sm:flex"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{t.scrollHint}</span>
            </motion.div>
          </div>

          {/* Right Precision South-India Atlas Radar (Interactive SVG Cartography) */}
          <div className="hidden w-[290px] shrink-0 rounded-2xl border border-[#E28F6E]/28 bg-[#120D0B]/86 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.62)] md:block lg:w-[340px] lg:p-4">
            <div className="mb-2 flex items-center justify-between border-b border-white/[0.08] pb-2 text-[9px] font-semibold tracking-[0.22em] text-[#D6C9BE] uppercase">
              <span className="flex items-center gap-1.5 text-[#E28F6E]">
                <Compass className="h-3 w-3" />
                <span>{rLabel.scopes[current.scopeKey]}</span>
              </span>
              <span className="tabular-nums text-[#948478]">
                {current.code} / 10
              </span>
            </div>

            <svg
              ref={mapSvgRef}
              viewBox="106 14 224 188"
              className="h-auto w-full overflow-hidden rounded-lg select-none"
              role="group"
              aria-label={aria.routeMap}
            >
              <defs>
                <radialGradient id="ongolePulse" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(226,143,110,0.45)" />
                  <stop offset="100%" stopColor="rgba(226,143,110,0)" />
                </radialGradient>
                <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(226,143,110,0.13)" />
                  <stop offset="100%" stopColor="rgba(226,143,110,0.05)" />
                </linearGradient>
              </defs>

              {/* Subtle cartographic grid */}
              {[72, 144, 216, 288].map((gx) => (
                <line
                  key={`vx-${gx}`}
                  x1={gx}
                  y1={0}
                  x2={gx}
                  y2={302}
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="0.7"
                />
              ))}
              {[60, 120, 180, 240].map((gy) => (
                <line
                  key={`hy-${gy}`}
                  x1={0}
                  y1={gy}
                  x2={360}
                  y2={gy}
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="0.7"
                />
              ))}

              {/* Real South India Peninsula (both Arabian Sea & Bay of Bengal coasts) */}
              <path
                d={PENINSULA_PATH}
                fill="url(#landGrad)"
                stroke="rgba(226,143,110,0.38)"
                strokeWidth="1.25"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Subtle state borders (TS / AP / KA / TN / KL) */}
              {STATE_BORDERS.map((borderD, idx) => (
                <path
                  key={`st-${idx}`}
                  d={borderD}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.9"
                  strokeDasharray="2.5 3"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Faint state codes for instant orientation */}
              <g fill="rgba(255,255,255,0.22)" fontSize="7.2" fontWeight="600" letterSpacing="1">
                <text x={160} y={62} textAnchor="middle">TS</text>
                <text x={176} y={114} textAnchor="middle">AP</text>
                <text x={96} y={134} textAnchor="middle">KA</text>
                <text x={170} y={224} textAnchor="middle">TN</text>
                <text x={122} y={258} textAnchor="middle">KL</text>
              </g>

              {/* Arabian Sea & Bay of Bengal water labels */}
              <text
                x="48"
                y="206"
                textAnchor="middle"
                fill="rgba(226,143,110,0.48)"
                fontSize={lang === 'en' ? '7.5' : '8'}
                letterSpacing={lang === 'en' ? '1.6' : '0'}
                style={lang === 'en' ? { fontStyle: 'italic' } : undefined}
              >
                {rLabel.arabian}
              </text>
              <text
                x="284"
                y="130"
                textAnchor="middle"
                fill="rgba(226,143,110,0.5)"
                fontSize={lang === 'en' ? '6.8' : '7.4'}
                letterSpacing={lang === 'en' ? '1.4' : '0'}
                style={lang === 'en' ? { fontStyle: 'italic' } : undefined}
              >
                {rLabel.bay}
              </text>

              {/* Reference Chennai coastal dot */}
              <circle cx={225.2} cy={154} r={2.1} fill="#E28F6E" opacity={0.5} />
              <text
                x={234}
                y={157}
                fill="rgba(214,200,189,0.68)"
                fontSize="6.8"
                fontWeight="500"
                letterSpacing={lang === 'en' ? '0.6' : '0'}
              >
                {rLabel.chennai}
              </text>

              {/* Base route guide arcs (every segment connects exact pin centers) */}
              {LEG_ENTRIES.map(([legId, d]) => (
                <path
                  key={`base-${legId}`}
                  d={d}
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.1"
                  strokeDasharray="2.5 3.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Continuous glowing route corridor from Ongole Origin to the active destination */}
              {LEG_ENTRIES.map(([legId, d]) => {
                const chain = ACTIVE_PATHS[activeStop] ?? [];
                const isLegActive = chain.includes(legId);
                if (!isLegActive) return null;
                return (
                  <motion.path
                    key={`active-${activeStop}-${legId}`}
                    d={d}
                    fill="none"
                    stroke="#E28F6E"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.48,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                );
              })}

              {/* Ambient glow behind Ongole Origin ONLY */}
              <circle cx={218.6} cy={90.9} r={22} fill="url(#ongolePulse)" />

              {/* Clickable Markers: Origin bullseye (Ongole only), Airplane (RGIA/BLR), Temple (pilgrimage), Wave (coast/tour) */}
              {stops.map((stop, i) => {
                const isActive = i === activeStop;
                const isOrigin = stop.kind === 'hub';
                const pinFill = isActive ? '#E28F6E' : '#18110E';
                const pinStroke = isActive ? '#FDF8F3' : 'rgba(226,143,110,0.68)';
                const iconColor = isActive ? '#120D0B' : '#F4C9B6';

                return (
                  <g
                    key={`node-${stop.code}`}
                    onClick={() => scrollToMilestone(i)}
                    className="cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F4C9B6]"
                    role="button"
                    tabIndex={0}
                    aria-label={`${lang === 'en' ? stop.name.toUpperCase() : stop.name} - ${aria.jumpToStop(stop.name)}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        scrollToMilestone(i);
                      }
                    }}
                  >
                    {isActive && (
                      <motion.circle
                        cx={stop.x}
                        cy={stop.y}
                        r={13.5}
                        fill="none"
                        stroke="#E28F6E"
                        strokeWidth="1.2"
                        initial={{ scale: 0.78, opacity: 0.9 }}
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 0.65 }
                            : { scale: [0.85, 1.38, 0.85], opacity: [0.9, 0.15, 0.9] }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 2.2,
                          ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: `${stop.x}px ${stop.y}px` }}
                      />
                    )}
                    <circle cx={stop.x} cy={stop.y} r={14} fill="transparent" />

                    {isOrigin ? (
                      <g transform={`translate(${stop.x}, ${stop.y})`}>
                        <OriginHubMarker active={isActive} />
                      </g>
                    ) : (
                      <g transform={`translate(${stop.x}, ${stop.y})`}>
                        <circle
                          r={isActive ? 8.6 : 7.2}
                          fill={pinFill}
                          stroke={pinStroke}
                          strokeWidth={isActive ? 1.6 : 1.15}
                        />
                        {stop.kind === 'airport' ? (
                          <AirplaneIcon color={iconColor} />
                        ) : stop.kind === 'temple' ? (
                          <TempleIcon color={iconColor} />
                        ) : (
                          <CoastIcon color={iconColor} />
                        )}
                      </g>
                    )}

                    <text
                      x={stop.labelX}
                      y={stop.labelY}
                      textAnchor={stop.anchor}
                      fill={isActive ? '#FBE8DF' : isOrigin ? '#F4C9B6' : 'rgba(255,255,255,0.72)'}
                      fontSize={isActive ? '8.2' : '7.1'}
                      fontWeight={isActive || isOrigin ? 700 : 500}
                      letterSpacing={lang === 'en' ? '0.5' : '0'}
                    >
                      {lang === 'en' ? stop.name.toUpperCase() : stop.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Compact 4-Type Icon Legend (Origin strictly reserved for Ongole) */}
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-white/[0.08] pt-2 text-[9px] text-[#C9B9AC]">
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="-8 -8 16 16" className="h-3 w-3 shrink-0" aria-hidden="true">
                  <OriginHubMarker active={false} />
                </svg>
                <span>{rLabel.legendOrigin}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="-7 -7 14 14" className="h-3 w-3 shrink-0" aria-hidden="true">
                  <circle r={6.4} fill="#18110E" stroke="#E28F6E" strokeWidth="1" />
                  <AirplaneIcon color="#F4C9B6" />
                </svg>
                <span>{rLabel.legendAirport}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="-7 -7 14 14" className="h-3 w-3 shrink-0" aria-hidden="true">
                  <circle r={6.4} fill="#18110E" stroke="#E28F6E" strokeWidth="1" />
                  <TempleIcon color="#F4C9B6" />
                </svg>
                <span>{rLabel.legendTemple}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="-7 -7 14 14" className="h-3 w-3 shrink-0" aria-hidden="true">
                  <circle r={6.4} fill="#18110E" stroke="#E28F6E" strokeWidth="1" />
                  <CoastIcon color="#F4C9B6" />
                </svg>
                <span>{rLabel.legendCoast}</span>
              </span>
            </div>
            <p className="mt-1.5 text-center text-[8.5px] tracking-[0.06em] text-[#9E8E82]">
              {rLabel.approxNote}
            </p>
          </div>
        </div>

        {/* BOTTOM ARCHITECTURAL HIGHWAY & CHAPTER RAIL (Full-bleed edge-to-edge, zero unnecessary chevrons!) */}
        <div className="relative z-20 w-full bg-[linear-gradient(180deg,rgba(18,13,11,0)_0%,rgba(18,13,11,0.88)_30%,#120D0B_68%,#120D0B_100%)] pt-2 pb-2.5 sm:pt-3 sm:pb-3.5">
          {/* Seamless Edge-to-Edge Dark Asphalt Highway Track */}
          <div
            ref={roadRef}
            className="relative h-[58px] w-full overflow-x-clip sm:h-[94px]"
          >
            {/* Scroll-coupled scrolling tarmac center dashes running edge-to-edge cleanly beneath rims */}
            <div className="pointer-events-none absolute right-0 bottom-[3px] left-0 z-0 overflow-hidden sm:bottom-[4px]">
              <motion.div
                style={{ x: roadDashX }}
                className="gpu-layer flex w-[180%] items-center gap-7 sm:gap-11"
              >
                {[...Array(34)].map((_, i) => (
                  <span
                    key={i}
                    className="h-[1px] w-5 shrink-0 rounded-full bg-[#E8D8CC]/16 sm:h-[1.5px] sm:w-9"
                  />
                ))}
              </motion.div>
            </div>

            {/* Full-bleed faint asphalt curb rail spanning edge-to-edge */}
            <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-[1px] bg-white/10" />

            {/* Illuminated brass route ribbon spanning Ongole (5%) to Kerala (95%) */}
            <div className="pointer-events-none absolute right-[5%] bottom-0 left-[5%] z-20 h-[1.5px] bg-white/14 sm:h-[2px]">
              <motion.div
                style={{ scaleX: railScaleX }}
                className="gpu-layer h-full w-full origin-left bg-gradient-to-r from-[#B54524] via-[#E28F6E] to-[#FDE4D8] shadow-[0_0_10px_rgba(226,143,110,0.75)]"
              />
            </div>

            {/* 10 Brass Milestone Reflector Studs aligned with desktop stop columns */}
            <div className="pointer-events-none absolute right-0 bottom-[-2px] left-0 z-30 hidden grid-cols-10 lg:grid">
              {stops.map((stop, i) => {
                const reached = i <= activeStop;
                return (
                  <div key={`stud-${stop.code}`} className="flex justify-center">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        i === activeStop
                          ? 'scale-125 bg-[#FDE4D8] shadow-[0_0_10px_rgba(226,143,110,1)]'
                          : reached
                            ? 'bg-[#E28F6E]'
                            : 'bg-white/25'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Real Photorealistic Force Tempo Traveller cruising cleanly on top of the road */}
            <motion.div
              style={{ x: vanX }}
              className="gpu-layer pointer-events-none absolute bottom-[2px] left-0 z-10 sm:bottom-[2px]"
            >
              <LuxuryTempoRig
                wheelRotate={wheelRotate}
                pitch={prefersReducedMotion ? 0 : vanPitch}
                className="w-[96px] sm:w-[178px]"
              />
            </motion.div>
          </div>

          {/* 10 Clickable Chapter Tabs: 2x5 on mobile/tablet, crisp single row on desktop */}
          <div className="mt-2 grid w-full grid-cols-5 gap-0.5 px-1 text-center sm:mt-2.5 sm:gap-1.5 sm:px-2 lg:grid-cols-10">
            {stops.map((stop, i) => {
              const isActive = i === activeStop;
              const reached = i <= activeStop;
              return (
                <button
                  key={stop.code}
                  type="button"
                  onClick={() => scrollToMilestone(i)}
                  aria-label={aria.jumpToStop(stop.name)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`group flex cursor-pointer flex-col items-center gap-0.5 rounded-lg px-0.5 py-1.5 transition sm:rounded-xl sm:px-2 sm:py-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E28F6E] ${
                    isActive
                      ? 'border border-[#E28F6E]/25 bg-[#E28F6E]/10'
                      : 'border border-transparent hover:bg-white/[0.04]'
                  }`}
                >
                  <span
                    className={`max-w-full leading-tight text-[9.5px] font-semibold tracking-[0.02em] uppercase transition-colors sm:text-[11px] sm:tracking-[0.12em] ${
                      isActive
                        ? 'text-[#FDF8F3]'
                        : reached
                          ? 'text-[#D6C8BD]'
                          : 'text-[#A09084] group-hover:text-[#D6C8BD]'
                    }`}
                  >
                    {stop.name}
                  </span>
                  <span className="hidden text-[10px] text-[#A09084] tabular-nums sm:inline">
                    {stop.kmLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});
