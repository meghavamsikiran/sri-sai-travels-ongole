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
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  MapPin,
} from 'lucide-react';
import { COPY, type Lang } from '../data/translations';
import { waUrl } from '../data/siteData';
import { LuxuryTempoRig } from './LuxuryTempoRig';

interface StopConfig {
  code: string;
  kmValue: number;
  kmLabel: string;
  plusSuffix?: boolean;
  coords: string;
  img: string;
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
    coords: '15.5057° N · 80.0499° E',
    img: '/images/cta-highway.webp',
    x: 197.5,
    y: 115.2,
    labelX: 211,
    labelY: 119,
    anchor: 'start',
  },
  {
    code: '02',
    kmValue: 145,
    kmLabel: '145 KM',
    coords: '16.5062° N · 80.6480° E',
    img: '/images/dest-vijayawada.webp',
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
    kmValue: 215,
    kmLabel: '215 KM',
    coords: '16.0736° N · 78.8687° E',
    img: '/images/dest-srisailam.webp',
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
    kmLabel: '260 KM',
    coords: '13.6288° N · 79.4192° E',
    img: '/images/dest-tirupati.webp',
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
    kmValue: 1200,
    kmLabel: '1,200+ KM',
    plusSuffix: true,
    coords: 'PAN-INDIA PERMITS',
    img: '/images/dest-arunachalam.webp',
    slug: '/all-india-tempo-traveller-ongole',
    x: 133.2,
    y: 261.3,
    labelX: 119,
    labelY: 265,
    anchor: 'end',
    pathD: 'M 155.9 198.8 Q 140 230 133.2 261.3',
  },
];

/** Real Andhra Pradesh & Tamil Nadu East Coast silhouette projected into 360x320 */
const COAST_LINE =
  'M 346 44 C 318 68, 286 80, 270 86.5 C 248 94, 232 98, 221.9 102.1 C 211 107, 206 112, 205.4 115.5 C 202 124, 198.5 130, 197.5 135.5 C 199 148, 202 155, 204.7 162.2 C 208 175, 210 183, 211.3 188.9 C 213 204, 214 214, 213.3 223.2 C 211 233, 209 239, 206.7 243.7 C 196 258, 189 266, 183 274 C 180 285, 179.5 298, 179 318';

const SEA_AREA = `${COAST_LINE} L 360 318 L 360 0 L 346 0 Z`;

/** Smooth plateau interpolation: holds exact stop KM while viewing each chapter, rolls between stops */
function interpolateKm(progress: number): { value: number; isPlus: boolean } {
  const clamped = Math.max(0, Math.min(1, progress));
  const segCount = STOP_CONFIG.length - 1;
  const scaled = clamped * segCount;
  const lower = Math.min(segCount - 1, Math.floor(scaled));
  const rawFrac = scaled - lower;
  // Plateau on [0, 0.28] and [0.72, 1.0]; smoothstep rollout across middle band
  const t = Math.max(0, Math.min(1, (rawFrac - 0.28) / 0.44));
  const eased = t * t * (3 - 2 * t);
  const a = STOP_CONFIG[lower].kmValue;
  const b = STOP_CONFIG[lower + 1].kmValue;
  const value = Math.round(a + (b - a) * eased);
  return { value, isPlus: clamped >= 0.92 };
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
  const waMsg = COPY[lang].waMessages.general;

  const stops = STOP_CONFIG.map((cfg, i) => ({
    ...cfg,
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
      const vanW = window.innerWidth < 640 ? 106 : 146;
      // Align van center exactly with the 5 stop column centers (10% .. 90%)
      const startX = Math.max(4, roadW * 0.1 - vanW / 2);
      const endX = Math.min(Math.max(startX, roadW - vanW - 4), roadW * 0.9 - vanW / 2);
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
    stiffness: 115,
    damping: 30,
    restDelta: 0.001,
  });

  // Leg-by-leg SVG pathLength animations synchronized with active chapters
  const leg1 = useTransform(smooth, [0.02, 0.25], [0, 1]); // Ongole -> Vijayawada
  const leg2 = useTransform(smooth, [0.25, 0.5], [0, 1]); // Ongole -> Srisailam
  const leg3 = useTransform(smooth, [0.5, 0.75], [0, 1]); // Ongole -> Tirupati
  const leg4 = useTransform(smooth, [0.75, 0.98], [0, 1]); // Tirupati -> All India
  const legProgress = [null, leg1, leg2, leg3, leg4];

  // Subtle background vertical parallax (kept within scale bleed so edges never show)
  const bgY = useTransform(
    smooth,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [14, -14]
  );
  const scrollCueOpacity = useTransform(smooth, [0, 0.14], [1, 0]);
  const railScaleX = smooth;

  // Dedicated asphalt highway tempo rig animations (100% GPU-composited)
  const vanX = useTransform(smooth, [0, 1], [roadMetrics.startX, roadMetrics.endX]);
  const wheelRotate = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, 1620]);
  const roadDashX = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, -240]);
  const scrollVelocity = useVelocity(smooth);
  const rawPitch = useTransform(scrollVelocity, [-1.8, 0, 1.8], [0.85, 0, -0.95]);
  const vanPitch = useSpring(rawPitch, { stiffness: 180, damping: 24 });

  useMotionValueEvent(smooth, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const { value, isPlus } = interpolateKm(clamped);
    if (kmRef.current) {
      kmRef.current.textContent = value.toLocaleString('en-IN');
    }
    if (plusRef.current) {
      plusRef.current.style.opacity = isPlus ? '1' : '0';
    }
    const idx = Math.min(
      stops.length - 1,
      Math.round(clamped * (stops.length - 1))
    );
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
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  const current = stops[activeStop];

  return (
    <section
      id="route-atlas"
      ref={trackRef}
      aria-label={t.eyebrow}
      className="relative h-[225vh] border-y border-[#D4AF6A]/20 bg-[#0B0A08] sm:h-[245vh]"
    >
      {/* Sticky full-bleed cinema stage (flush under fixed header) */}
      <div className="sticky top-[60px] flex h-[calc(100svh-60px)] min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#0B0A08] sm:top-[68px] sm:h-[calc(100svh-68px)] sm:min-h-[600px]">
        {/* Full-Bleed Real Destination Photography Layers (Zero Pasted Cutouts!) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B0A08]">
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
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
              </motion.div>
            );
          })}

          {/* Editorial scrims: crisp dark reading zone left & bottom, open golden monument view right/center */}
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,10,8,0.92)_0%,rgba(11,10,8,0.68)_36%,rgba(11,10,8,0.22)_66%,rgba(11,10,8,0.65)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,8,0.82)_0%,rgba(11,10,8,0.18)_24%,rgba(11,10,8,0.18)_62%,rgba(11,10,8,0.96)_100%)]" />

          {/* Subtle Leica-style brass viewfinder corner ticks */}
          <div className="hidden lg:block">
            <span className="absolute top-6 left-8 h-5 w-5 border-t border-l border-[#D4AF6A]/35" />
            <span className="absolute top-6 right-8 h-5 w-5 border-t border-r border-[#D4AF6A]/35" />
          </div>
        </div>

        {/* TOP BAR: Compact Editorial Heading + Live Synchronized Odometer */}
        <div className="relative z-20 flex w-full flex-col justify-between gap-3 px-5 pt-5 sm:flex-row sm:items-start sm:px-8 sm:pt-7 lg:px-12 xl:px-16">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#D4AF6A]" />
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#D4AF6A] uppercase sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl leading-[1.08] font-medium text-[#F6F2EB] sm:mt-2 sm:text-4xl lg:text-[42px]">
              {t.titleStart}{' '}
              <em className="text-[#D4AF6A] italic">{t.titleAccent}</em>
            </h2>
          </div>

          {/* Synchronized Odometer + Chapter Status (Zero Contradiction!) */}
          <div className="flex shrink-0 items-center justify-between gap-4 self-start rounded-xl border border-[#D4AF6A]/30 bg-[#0B0A08]/88 px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:justify-start sm:rounded-2xl sm:gap-5 sm:px-5 sm:py-3">
            <div>
              <div className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.2em] text-[#9E9589] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shadow-[0_0_8px_rgba(212,175,106,0.95)]" />
                <span>{t.approaching}</span>
              </div>
              <div className="mt-0.5 min-w-[78px] text-xs font-semibold text-[#F3DFB3] sm:min-w-[96px] sm:text-sm">
                {current.name}
              </div>
            </div>
            <div className="h-7 w-[1px] bg-white/12" />
            <div className="min-w-[88px] text-right sm:min-w-[110px]">
              <div className="text-[9px] font-semibold tracking-[0.2em] text-[#9E9589] uppercase">
                {t.odometer}
              </div>
              <div className="font-display tabular-nums flex items-baseline justify-end gap-0.5 text-xl leading-none font-semibold text-white sm:text-2xl">
                <span ref={kmRef}>0</span>
                <span
                  ref={plusRef}
                  style={{ opacity: 0 }}
                  className="text-base text-[#D4AF6A] transition-opacity duration-200"
                >
                  +
                </span>
                <span className="ml-1 text-[10px] font-sans font-semibold tracking-[0.12em] text-[#D4AF6A]">
                  KM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER STAGE: Left Chapter Story + Right Cartographic South-India Atlas Radar */}
        <div className="relative z-20 flex flex-1 items-end justify-between gap-6 px-5 pb-4 sm:items-center sm:px-8 sm:pb-6 lg:px-12 xl:px-16">
          {/* Left Editorial Chapter Overlay */}
          <div className="w-full max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${current.code}`}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -14 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="font-display tabular-nums text-5xl leading-none font-light text-[#D4AF6A]/90 sm:text-7xl lg:text-[84px]">
                    {current.code}
                  </span>
                  <div className="h-[1px] w-10 bg-[#D4AF6A]/55 sm:w-14" />
                  <span className="tabular-nums text-[10px] font-medium tracking-[0.2em] text-[#CFC7BA]/85 uppercase sm:text-[11px]">
                    {current.coords}
                  </span>
                </div>

                <h3 className="font-display mt-2 text-4xl leading-[1.02] font-medium text-[#FBF8F3] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:mt-3 sm:text-6xl lg:text-[64px]">
                  {current.name}
                </h3>

                <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-[#E3DBD0] sm:mt-3.5 sm:text-[15px]">
                  {current.subtitle}
                </p>

                {/* Crisp Telemetry Meta Strip */}
                <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A]/40 bg-[#0B0A08]/85 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#F3DFB3] uppercase tabular-nums sm:text-[11px]">
                    <MapPin className="h-3 w-3 text-[#D4AF6A]" />
                    <span>{current.kmLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0A08]/82 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#E5DDD2] uppercase sm:text-[11px]">
                    <Clock className="h-3 w-3 text-[#D4AF6A]" />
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
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A] bg-[#D4AF6A] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988] sm:text-[11px]"
                    >
                      <span>{t.routeAction}</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <a
                      href={waUrl(waMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#D4AF6A] bg-[#D4AF6A] px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#0B0A08] uppercase transition hover:bg-[#E7C988] sm:text-[11px]"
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
              className="mt-4 hidden items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#D4AF6A]/85 uppercase sm:flex"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{t.scrollHint}</span>
            </motion.div>
          </div>

          {/* Right Precision South-India Atlas Radar (Interactive SVG Cartography) */}
          <div className="hidden w-[290px] shrink-0 rounded-2xl border border-[#D4AF6A]/28 bg-[#0B0A08]/86 p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.62)] md:block lg:w-[340px] lg:p-4">
            <div className="mb-2 flex items-center justify-between border-b border-white/[0.08] pb-2 text-[9px] font-semibold tracking-[0.22em] text-[#CFC7BA] uppercase">
              <span className="flex items-center gap-1.5 text-[#D4AF6A]">
                <Compass className="h-3 w-3" />
                <span>Andhra &amp; South India</span>
              </span>
              <span className="tabular-nums text-[#8F8578]">
                {current.code} / 05
              </span>
            </div>

            <svg
              viewBox="0 0 360 320"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Route map from Ongole to Vijayawada, Srisailam, Tirupati and All India"
            >
              <defs>
                <radialGradient id="ongolePulse" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(212,175,106,0.42)" />
                  <stop offset="100%" stopColor="rgba(212,175,106,0)" />
                </radialGradient>
                <linearGradient id="bayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(212,175,106,0.08)" />
                  <stop offset="100%" stopColor="rgba(212,175,106,0.02)" />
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
                stroke="rgba(212,175,106,0.28)"
                strokeWidth="1.2"
              />
              <text
                x="284"
                y="196"
                textAnchor="middle"
                fill="rgba(212,175,106,0.26)"
                fontSize="8.5"
                letterSpacing="3"
                style={{ fontStyle: 'italic' }}
              >
                BAY OF BENGAL
              </text>

              {/* Radar distance range rings centered on Ongole */}
              {[48, 96, 148].map((r) => (
                <circle
                  key={`ring-${r}`}
                  cx={197.5}
                  cy={115.2}
                  r={r}
                  fill="none"
                  stroke="rgba(212,175,106,0.08)"
                  strokeDasharray="2 4"
                  strokeWidth="0.8"
                />
              ))}

              {/* Quiet geographic reference cities (Hyderabad & Chennai) */}
              <circle cx={94.4} cy={31.6} r={2} fill="rgba(255,255,255,0.25)" />
              <text
                x={101}
                y={34}
                fill="rgba(255,255,255,0.34)"
                fontSize="7.5"
                letterSpacing="1.2"
              >
                HYDERABAD
              </text>
              <circle cx={212} cy={223.1} r={2} fill="rgba(255,255,255,0.25)" />
              <text
                x={221}
                y={226}
                fill="rgba(255,255,255,0.34)"
                fontSize="7.5"
                letterSpacing="1.2"
              >
                CHENNAI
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

              {/* Subtle pan-India expansion arcs from Tirupati/Arunachalam when on Stop 05 */}
              <motion.g
                animate={{ opacity: activeStop === 4 ? 0.65 : 0.12 }}
                transition={{ duration: 0.45 }}
              >
                <path
                  d="M 133.2 261.3 Q 78 268 42 292"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <path
                  d="M 197.5 115.2 Q 140 60 94.4 31.6"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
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
                    stroke="#D4AF6A"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    style={{ pathLength: pathLen }}
                  />
                );
              })}

              {/* Ambient glow behind Ongole Origin */}
              <circle cx={197.5} cy={115.2} r={22} fill="url(#ongolePulse)" />

              {/* Clickable destination nodes */}
              {stops.map((stop, i) => {
                const isActive = i === activeStop;
                const reached = i <= activeStop;
                return (
                  <g
                    key={`node-${stop.code}`}
                    onClick={() => scrollToMilestone(i)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Jump to ${stop.name}`}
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
                        stroke="#D4AF6A"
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
                      fill={reached ? '#D4AF6A' : '#1E1A15'}
                      stroke={isActive ? '#FFF3D1' : reached ? '#D4AF6A' : 'rgba(255,255,255,0.38)'}
                      strokeWidth={isActive ? 1.8 : 1.2}
                    />
                    <text
                      x={stop.labelX}
                      y={stop.labelY}
                      textAnchor={stop.anchor}
                      fill={isActive ? '#FFF3D1' : reached ? '#D8CFBF' : 'rgba(255,255,255,0.42)'}
                      fontSize={isActive ? '10' : '8.5'}
                      fontWeight={isActive ? 700 : 500}
                      letterSpacing={lang === 'en' ? '0.8' : '0'}
                    >
                      {lang === 'en' ? stop.name.toUpperCase() : stop.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* BOTTOM ARCHITECTURAL HIGHWAY & CHAPTER RAIL (Zero Overlap Over Temple Views!) */}
        <div className="relative z-20 border-t border-[#D4AF6A]/25 bg-[#0B0A08]/95 px-2.5 pt-1 pb-2.5 sm:px-8 sm:pt-1.5 sm:pb-3.5 lg:px-12 xl:px-16">
          {/* Continuous top hairline progress bar */}
          <div className="absolute top-0 right-0 left-0 h-[1.5px] bg-white/10">
            <motion.div
              style={{ scaleX: railScaleX }}
              className="gpu-layer h-full w-full origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4]"
            />
          </div>

          <div className="flex items-end gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToMilestone(activeStop - 1)}
              disabled={activeStop === 0}
              aria-label="Previous destination"
              className="mb-2.5 hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-[#F3DFB3] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 disabled:cursor-not-allowed disabled:opacity-30 sm:flex"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="min-w-0 flex-1">
              {/* Dedicated Obsidian Asphalt Highway Track with Sculpted Running Force Tempo */}
              <div
                ref={roadRef}
                className="relative h-[58px] w-full overflow-hidden bg-[linear-gradient(180deg,rgba(11,10,8,0)_0%,rgba(22,19,15,0.88)_55%,rgba(12,11,9,1)_100%)] sm:h-[72px]"
              >
                {/* Ambient distant guardrail hairline */}
                <div className="absolute right-0 bottom-[18px] left-0 h-[1px] bg-white/[0.07] sm:bottom-[22px]" />

                {/* Scroll-coupled scrolling tarmac center lane dashes */}
                <div className="pointer-events-none absolute right-0 bottom-[8px] left-0 overflow-hidden sm:bottom-[10px]">
                  <motion.div
                    style={{ x: roadDashX }}
                    className="gpu-layer flex w-[180%] items-center gap-8 sm:gap-11"
                  >
                    {[...Array(28)].map((_, i) => (
                      <span
                        key={i}
                        className="h-[1.5px] w-7 shrink-0 rounded-full bg-[#E5DAC8]/22 sm:w-9"
                      />
                    ))}
                  </motion.div>
                </div>

                {/* Live illuminated brass road ribbon trailing from Ongole (10%) to current stop (90%) */}
                <div className="pointer-events-none absolute right-[10%] bottom-0 left-[10%] h-[2px] bg-white/10">
                  <motion.div
                    style={{ scaleX: railScaleX }}
                    className="gpu-layer h-full w-full origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4] shadow-[0_0_12px_rgba(212,175,106,0.75)]"
                  />
                </div>

                {/* 5 Brass Milestone Reflector Studs aligned with stop column centers */}
                <div className="pointer-events-none absolute right-0 bottom-[-1px] left-0 grid grid-cols-5">
                  {stops.map((stop, i) => {
                    const reached = i <= activeStop;
                    return (
                      <div key={`stud-${stop.code}`} className="flex justify-center">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                            i === activeStop
                              ? 'scale-125 bg-[#FFF0C4] shadow-[0_0_10px_rgba(212,175,106,1)]'
                              : reached
                                ? 'bg-[#D4AF6A]'
                                : 'bg-white/25'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Sculpted Side-Profile Sri Sai Travels Force Tempo Traveller cruising on asphalt */}
                <motion.div
                  style={{ x: vanX }}
                  className="gpu-layer pointer-events-none absolute bottom-[1px] left-0 z-10 sm:bottom-[1px]"
                >
                  <LuxuryTempoRig
                    wheelRotate={wheelRotate}
                    pitch={prefersReducedMotion ? 0 : vanPitch}
                    className="w-[106px] sm:w-[146px]"
                  />
                </motion.div>
              </div>

              {/* 5 Clickable Chapter Tabs aligned directly under the asphalt milestone studs */}
              <div className="mt-1.5 grid grid-cols-5 gap-1 text-center sm:mt-2 sm:gap-2">
                {stops.map((stop, i) => {
                  const isActive = i === activeStop;
                  const reached = i <= activeStop;
                  return (
                    <button
                      key={stop.code}
                      type="button"
                      onClick={() => scrollToMilestone(i)}
                      aria-label={`Jump to ${stop.name}`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group flex cursor-pointer flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 transition sm:px-2 sm:py-2 ${
                        isActive ? 'bg-[#D4AF6A]/12' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <span
                        className={`max-w-full truncate text-[9px] font-semibold tracking-[0.06em] uppercase transition-colors sm:text-[11px] sm:tracking-[0.14em] ${
                          isActive
                            ? 'text-[#FBF8F3]'
                            : reached
                              ? 'text-[#D8CFBF]'
                              : 'text-[#7A7165] group-hover:text-[#B5AB9C]'
                        }`}
                      >
                        {stop.name}
                      </span>
                      <span className="hidden text-[10px] text-[#8E8477] tabular-nums sm:inline">
                        {stop.kmLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToMilestone(activeStop + 1)}
              disabled={activeStop === stops.length - 1}
              aria-label="Next destination"
              className="mb-2.5 hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-[#F3DFB3] transition hover:border-[#D4AF6A] hover:bg-[#D4AF6A]/15 disabled:cursor-not-allowed disabled:opacity-30 sm:flex"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});
