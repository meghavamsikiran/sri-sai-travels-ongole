import { memo, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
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

interface StopConfig {
  code: string;
  kmValue: number;
  kmLabel: string;
  plusSuffix?: boolean;
  coords: string;
  img: string;
  /** Per-image focal point so key landmarks never crop awkwardly on any screen ratio */
  objectPos: string;
  slug?: string;
  /** Accurate projected coordinates on 360x320 South India Atlas */
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
  /** SVG cubic bezier path from Ongole origin (or previous hub) */
  pathD?: string;
}

const STOP_CONFIG: StopConfig[] = [
  {
    code: '01',
    kmValue: 0,
    kmLabel: '0 KM',
    coords: '15.4929° N · 80.0478° E',
    img: '/images/cta-highway.webp',
    objectPos: '72% 45%',
    x: 197.5,
    y: 115.2,
    labelX: 211,
    labelY: 119,
    anchor: 'start',
  },
  {
    code: '02',
    kmValue: 145,
    kmLabel: '~145 KM',
    coords: '16.5062° N · 80.6480° E',
    img: '/images/dest-vijayawada.webp',
    objectPos: '56% 42%',
    slug: '/vijayawada-hyderabad-car-tempo-ongole',
    x: 236.9,
    y: 70.7,
    labelX: 224,
    labelY: 56,
    anchor: 'middle',
    pathD: 'M 197.5 115.2 Q 226 98 236.9 70.7',
  },
  {
    code: '03',
    kmValue: 205,
    kmLabel: '~205 KM',
    coords: '16.0736° N · 78.8687° E',
    img: '/images/dest-srisailam.webp',
    objectPos: '52% 40%',
    slug: '/srisailam-tempo-traveller-ongole',
    x: 119.6,
    y: 89.9,
    labelX: 119.6,
    labelY: 74,
    anchor: 'middle',
    pathD: 'M 197.5 115.2 Q 160 88 119.6 89.9',
  },
  {
    code: '04',
    kmValue: 260,
    kmLabel: '~260 KM',
    coords: '13.6288° N · 79.4192° E',
    img: '/images/dest-tirupati.webp',
    objectPos: '60% 38%',
    slug: '/tirupati-tempo-traveller-ongole',
    x: 155.9,
    y: 198.8,
    labelX: 142,
    labelY: 202,
    anchor: 'end',
    pathD: 'M 197.5 115.2 Q 186 164 155.9 198.8',
  },
  {
    code: '05',
    kmValue: 440,
    kmLabel: '~440 KM',
    coords: '12.2253° N · 79.0747° E',
    img: '/images/dest-arunachalam.webp',
    objectPos: '46% 36%',
    slug: '/all-india-tempo-traveller-ongole',
    x: 133.2,
    y: 261.3,
    labelX: 119,
    labelY: 265,
    anchor: 'end',
    pathD: 'M 155.9 198.8 Q 140 230 133.2 261.3',
  },
  {
    code: '06',
    kmValue: 1200,
    kmLabel: '1,200+ KM',
    plusSuffix: true,
    coords: 'PAN-INDIA PERMITS',
    img: '/images/dest-kerala.webp',
    objectPos: '50% 45%',
    slug: '/all-india-tempo-traveller-ongole',
    x: 197.5,
    y: 115.2,
    labelX: 211,
    labelY: 119,
    anchor: 'start',
  },
];

/** Real Andhra Pradesh & Tamil Nadu East Coast silhouette projected into 360x320 */
const COAST_LINE =
  'M 360 32 C 328 56, 290 78, 270 86.5 C 248 94, 232 98, 221.9 102.1 C 211 107, 206 112, 205.4 115.5 C 202 124, 198.5 130, 197.5 135.5 C 199 148, 202 155, 204.7 162.2 C 208 175, 210 183, 211.3 188.9 C 213 204, 214 214, 213.3 223.2 C 211 233, 209 239, 206.7 243.7 C 196 258, 189 266, 183 274 C 180 285, 179.5 298, 179 320';

const SEA_AREA = `${COAST_LINE} L 360 320 L 360 32 Z`;

const RADAR_LABELS: Record<
  Lang,
  {
    header: string;
    bay: string;
    hyderabad: string;
    chennai: string;
    kerala: string;
    shirdiNorth: string;
    panIndia: string;
  }
> = {
  en: {
    header: 'Andhra & South India',
    bay: 'BAY OF BENGAL',
    hyderabad: 'HYDERABAD',
    chennai: 'CHENNAI',
    kerala: 'KERALA',
    shirdiNorth: 'SHIRDI / NORTH',
    panIndia: 'PAN-INDIA PERMITS',
  },
  te: {
    header: 'ఆంధ్ర & దక్షిణ భారతదేశం',
    bay: 'బంగాళాఖాతం',
    hyderabad: 'హైదరాబాద్',
    chennai: 'చెన్నై',
    kerala: 'కేరళ',
    shirdiNorth: 'షిర్డీ / ఉత్తర భారతం',
    panIndia: 'ఆల్-ఇండియా పర్మిట్లు',
  },
  hi: {
    header: 'आंध्र और दक्षिण भारत',
    bay: 'बंगाल की खाड़ी',
    hyderabad: 'हैदराबाद',
    chennai: 'चेन्नई',
    kerala: 'केरल',
    shirdiNorth: 'शिरडी / उत्तर भारत',
    panIndia: 'ऑल-इंडिया परमिट',
  },
  ta: {
    header: 'ஆந்திரா & தென்னிந்தியா',
    bay: 'வங்காள விரிகுடா',
    hyderabad: 'ஹைதராபாத்',
    chennai: 'சென்னை',
    kerala: 'கேரளா',
    shirdiNorth: 'ஷீரடி / வட இந்தியா',
    panIndia: 'ஆல்-இந்தியா பர்மிட்',
  },
};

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
  return { value, isPlus: clamped >= 0.9 };
}

interface ScrollHighwayProps {
  lang: Lang;
  onNavigate?: (path: string) => void;
}

/**
 * Editorial Cinema Atlas:
 * Full-bleed sticky scroll narrative showcasing Sri Sai Travels' real routes
 * radiating outward from Ongole — zero floating cutouts, zero dashed overlays,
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
    coords: i === 5 ? rLabel.panIndia : cfg.coords,
    name: t.stops[i] ?? '',
    subtitle: t.stopSubtitles[i] ?? '',
    duration: t.stopDurations[i] ?? '',
  }));

  const trackRef = useRef<HTMLElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const kmRef = useRef<HTMLSpanElement>(null);
  const plusRef = useRef<HTMLSpanElement>(null);
  const stopIdxRef = useRef(0);
  const [activeStop, setActiveStop] = useState(0);
  const [roadMetrics, setRoadMetrics] = useState({ startX: 24, endX: 760 });

  useEffect(() => {
    const measure = () => {
      const roadW = roadRef.current?.clientWidth ?? window.innerWidth - 96;
      const isMobile = window.innerWidth < 640;
      const vanW = isMobile ? 96 : 178;
      // Align van center accurately with the 6 milestone dots (8.33% .. 91.67%) while keeping headlights on-screen
      const startX = Math.max(isMobile ? 4 : 2, roadW * 0.0833 - vanW / 2);
      const endX = Math.min(
        Math.max(startX, roadW - vanW - (isMobile ? 10 : 8)),
        roadW * 0.9167 - vanW / 2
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

  // Leg-by-leg SVG pathLength animations synchronized with active chapters
  const leg1 = useTransform(driver, [0.02, 0.2], [0, 1]); // Ongole -> Vijayawada
  const leg2 = useTransform(driver, [0.2, 0.4], [0, 1]); // Ongole -> Srisailam
  const leg3 = useTransform(driver, [0.4, 0.6], [0, 1]); // Ongole -> Tirupati
  const leg4 = useTransform(driver, [0.6, 0.8], [0, 1]); // Tirupati -> Arunachalam
  const legProgress = [null, leg1, leg2, leg3, leg4, null];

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
      className="relative h-[225vh] border-y border-[#E28F6E]/20 bg-[#120D0B] sm:h-[245vh]"
    >
      {/* Sticky cinema stage (adaptive panoramic frame on mobile/tablet, full-bleed on desktop) */}
      <div className="sticky top-[60px] flex h-[calc(100svh-60px)] min-h-[520px] w-full flex-col justify-between overflow-hidden bg-[#120D0B] sm:top-[68px] sm:h-[calc(100svh-68px)] sm:min-h-[600px]">
        {/* Desktop Full-Bleed Real Destination Photography Layers (lg+) */}
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden bg-[#120D0B] lg:block">
          {stops.map((stop, i) => {
            const isActive = activeStop === i;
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
                style={{ y: bgY }}
                className="gpu-layer absolute inset-0"
              >
                <img
                  src={stop.img}
                  alt={stop.name}
                  loading={isActive ? 'eager' : 'lazy'}
                  decoding="async"
                  style={{ objectPosition: stop.objectPos }}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            );
          })}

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

        {/* Mobile & Tablet Adaptive Panoramic Photo Frame (natural landscape ratio — zero awkward vertical cropping!) */}
        <div className="relative z-20 mx-4 mt-2.5 flex-1 max-h-[33svh] min-h-[150px] overflow-hidden rounded-2xl border border-[#E28F6E]/22 bg-[#1B1411] shadow-[0_14px_38px_rgba(0,0,0,0.55)] sm:mx-8 sm:mt-3.5 sm:max-h-[36svh] sm:min-h-[220px] lg:hidden">
          {stops.map((stop, i) => {
            const isActive = activeStop === i;
            return (
              <motion.img
                key={`mob-${stop.img}`}
                src={stop.img}
                alt={stop.name}
                loading={isActive ? 'eager' : 'lazy'}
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
                className="gpu-layer absolute inset-0 h-full w-full object-cover"
              />
            );
          })}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0B]/65 via-transparent to-[#120D0B]/20" />
          <div className="pointer-events-none absolute bottom-2.5 left-3 flex items-center gap-2 rounded-full border border-[#E28F6E]/40 bg-[#120D0B]/85 px-3 py-1 text-[9.5px] font-semibold tracking-[0.18em] text-[#F4C9B6] uppercase">
            <span className="tabular-nums text-[#E28F6E]">{current.code} / 06</span>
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
                  <span className="tabular-nums text-[10px] font-medium tracking-[0.2em] text-[#D6C9BE]/85 uppercase sm:text-[11px]">
                    {current.coords}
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
                <span>{rLabel.header}</span>
              </span>
              <span className="tabular-nums text-[#948478]">
                {current.code} / 06
              </span>
            </div>

            <svg
              viewBox="0 0 360 320"
              className="h-auto w-full select-none"
              role="img"
              aria-label={aria.routeMap}
            >
              <defs>
                <radialGradient id="ongolePulse" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(226,143,110,0.42)" />
                  <stop offset="100%" stopColor="rgba(226,143,110,0)" />
                </radialGradient>
                <linearGradient id="bayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(226,143,110,0.08)" />
                  <stop offset="100%" stopColor="rgba(226,143,110,0.02)" />
                </linearGradient>
              </defs>

              {/* Subtle lat/lon cartographic grid */}
              {[60, 120, 180, 240, 300].map((gx) => (
                <line
                  key={`vx-${gx}`}
                  x1={gx}
                  y1={0}
                  x2={gx}
                  y2={320}
                  stroke="rgba(255,255,255,0.035)"
                  strokeWidth="0.7"
                />
              ))}
              {[64, 128, 192, 256].map((gy) => (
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

              {/* Bay of Bengal water tint & authentic East Coastline */}
              <path d={SEA_AREA} fill="url(#bayGrad)" />
              <path
                d={COAST_LINE}
                fill="none"
                stroke="rgba(226,143,110,0.28)"
                strokeWidth="1.2"
              />
              <text
                x="284"
                y="196"
                textAnchor="middle"
                fill="rgba(226,143,110,0.52)"
                fontSize={lang === 'en' ? '8.5' : '9'}
                letterSpacing={lang === 'en' ? '2.5' : '0'}
                style={lang === 'en' ? { fontStyle: 'italic' } : undefined}
              >
                {rLabel.bay}
              </text>

              {/* Radar distance range rings centered on Ongole */}
              {[48, 96, 148].map((r) => (
                <circle
                  key={`ring-${r}`}
                  cx={197.5}
                  cy={115.2}
                  r={r}
                  fill="none"
                  stroke="rgba(226,143,110,0.08)"
                  strokeDasharray="2 4"
                  strokeWidth="0.8"
                />
              ))}

              {/* Served extended route hubs (Hyderabad & Chennai) in crisp matching brass-ivory */}
              <circle cx={94.4} cy={31.6} r={2.8} fill="#E28F6E" opacity={activeStop === 5 ? 0.95 : 0.65} />
              <text
                x={103}
                y={34.5}
                fill={activeStop === 5 ? '#F4C9B6' : '#D6C8BD'}
                fontSize="8"
                fontWeight="500"
                letterSpacing={lang === 'en' ? '1' : '0'}
              >
                {rLabel.hyderabad}
              </text>
              <circle cx={212} cy={223.1} r={2.6} fill="#E28F6E" opacity={activeStop === 5 ? 0.95 : 0.6} />
              <text
                x={221}
                y={226}
                fill={activeStop === 5 ? '#F4C9B6' : '#D6C8BD'}
                fontSize="8"
                fontWeight="500"
                letterSpacing={lang === 'en' ? '1' : '0'}
              >
                {rLabel.chennai}
              </text>

              {/* Base route guide arcs */}
              {STOP_CONFIG.map(
                (stop) =>
                  stop.pathD && (
                    <path
                      key={`base-${stop.code}`}
                      d={stop.pathD}
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1.2"
                      strokeDasharray="3 4"
                    />
                  )
              )}

              {/* Subtle pan-India expansion arcs (Hyderabad, Kerala, Shirdi/North) */}
              <motion.g
                animate={{ opacity: activeStop === 5 ? 0.85 : activeStop === 4 ? 0.45 : 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <path
                  d="M 133.2 261.3 Q 82 276 34 300"
                  fill="none"
                  stroke="#E28F6E"
                  strokeWidth="1.1"
                  strokeDasharray="2.5 4"
                />
                <path
                  d="M 197.5 115.2 Q 140 62 94.4 31.6"
                  fill="none"
                  stroke="#E28F6E"
                  strokeWidth="1.1"
                  strokeDasharray="2.5 4"
                />
                <path
                  d="M 94.4 31.6 Q 62 30 28 24"
                  fill="none"
                  stroke="#E28F6E"
                  strokeWidth="1"
                  strokeDasharray="2.5 4"
                />
                <text
                  x="26"
                  y="310"
                  fill="#E28F6E"
                  fontSize={lang === 'en' ? '7' : '8'}
                  letterSpacing={lang === 'en' ? '0.8' : '0'}
                >
                  {rLabel.kerala}
                </text>
                <text
                  x="10"
                  y="14"
                  fill="#E28F6E"
                  fontSize={lang === 'en' ? '7' : '8'}
                  letterSpacing={lang === 'en' ? '0.8' : '0'}
                >
                  {rLabel.shirdiNorth}
                </text>
              </motion.g>

              {/* Scroll-driven glowing brass route legs */}
              {STOP_CONFIG.map((stop, i) => {
                const pathLen = legProgress[i];
                if (!stop.pathD || !pathLen) return null;
                return (
                  <motion.path
                    key={`active-${stop.code}`}
                    d={stop.pathD}
                    fill="none"
                    stroke="#E28F6E"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    style={{ pathLength: pathLen }}
                  />
                );
              })}

              {/* Ambient glow behind Ongole Origin */}
              <circle cx={197.5} cy={115.2} r={22} fill="url(#ongolePulse)" />

              {/* Clickable destination nodes (01–05 have pinpoint map coordinates; 06 illuminates All-India rays) */}
              {stops.slice(0, 5).map((stop, i) => {
                const isActive = i === activeStop || (activeStop === 5 && i === 0);
                const reached = i <= activeStop;
                return (
                  <g
                    key={`node-${stop.code}`}
                    onClick={() => scrollToMilestone(i)}
                    className="cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F4C9B6]"
                    role="button"
                    tabIndex={0}
                    aria-label={aria.jumpToStop(stop.name)}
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
                        r={12}
                        fill="none"
                        stroke="#E28F6E"
                        strokeWidth="1.2"
                        initial={{ scale: 0.7, opacity: 0.9 }}
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 0.65 }
                            : { scale: [0.85, 1.45, 0.85], opacity: [0.9, 0.15, 0.9] }
                        }
                        transition={{
                          repeat: Infinity,
                          duration: 2.2,
                          ease: 'easeInOut',
                        }}
                        style={{ transformOrigin: `${stop.x}px ${stop.y}px` }}
                      />
                    )}
                    <circle
                      cx={stop.x}
                      cy={stop.y}
                      r={14}
                      fill="transparent"
                    />
                    <circle
                      cx={stop.x}
                      cy={stop.y}
                      r={i === 0 ? 5.2 : isActive ? 5 : 3.4}
                      fill={reached ? '#E28F6E' : '#261B17'}
                      stroke={isActive ? '#FBE8DF' : reached ? '#E28F6E' : 'rgba(255,255,255,0.38)'}
                      strokeWidth={isActive ? 1.8 : 1.2}
                    />
                    <text
                      x={stop.labelX}
                      y={stop.labelY}
                      textAnchor={stop.anchor}
                      fill={isActive ? '#FBE8DF' : reached ? '#DDD0C5' : 'rgba(255,255,255,0.48)'}
                      fontSize={isActive ? '9.5' : '8.5'}
                      fontWeight={isActive ? 700 : 500}
                      letterSpacing={lang === 'en' ? '0.8' : '0'}
                    >
                      {i === 4
                        ? lang === 'te'
                          ? 'అరుణాచలం'
                          : lang === 'hi'
                            ? 'अरुणाचलम'
                            : lang === 'ta'
                              ? 'அருணாசலம்'
                              : 'ARUNACHALAM'
                        : lang === 'en'
                          ? stop.name.toUpperCase()
                          : stop.name}
                    </text>
                  </g>
                );
              })}
            </svg>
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

            {/* Illuminated brass route ribbon spanning Ongole (8.33%) to All India (91.67%) */}
            <div className="pointer-events-none absolute right-[8.33%] bottom-0 left-[8.33%] z-20 h-[1.5px] bg-white/14 sm:h-[2px]">
              <motion.div
                style={{ scaleX: railScaleX }}
                className="gpu-layer h-full w-full origin-left bg-gradient-to-r from-[#B54524] via-[#E28F6E] to-[#FDE4D8] shadow-[0_0_10px_rgba(226,143,110,0.75)]"
              />
            </div>

            {/* 6 Brass Milestone Reflector Studs aligned with the 6 stop columns */}
            <div className="pointer-events-none absolute right-0 bottom-[-2px] left-0 z-30 grid grid-cols-6">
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

          {/* 6 Clickable Chapter Tabs spanning full width directly under milestone studs */}
          <div className="mt-2 grid w-full grid-cols-6 gap-0.5 px-1 text-center sm:mt-2.5 sm:gap-2 sm:px-2">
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
