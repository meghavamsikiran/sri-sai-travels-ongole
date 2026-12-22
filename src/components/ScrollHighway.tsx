import { memo, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { TempoSvg } from './TempoSvg';
import { COPY, type Lang } from '../data/translations';

const STOP_KMS = ['0 KM', '215 KM', '335 KM', '485 KM', '1,200+ KM'];

const TWILIGHT_STARS = [
  { top: '12%', left: '9%', size: 1.5 },
  { top: '18%', left: '22%', size: 2 },
  { top: '10%', left: '38%', size: 1.5 },
  { top: '22%', left: '53%', size: 2 },
  { top: '14%', left: '68%', size: 1.5 },
  { top: '20%', left: '84%', size: 2 },
  { top: '11%', left: '93%', size: 1.5 },
];

/**
 * Scroll-Driven Interactive Highway Strip (100% GPU-composited, zero scroll re-renders):
 * Layered South Indian ghat horizon, golden twilight atmosphere, glowing temple gopurams,
 * detailed Force Tempo Traveller, and live odometer.
 */
export const ScrollHighway = memo(function ScrollHighway({ lang }: { lang: Lang }) {
  const prefersReducedMotion = useReducedMotion();
  const t = COPY[lang].highway;
  const stops = t.stops.map((name, i) => ({ name, km: STOP_KMS[i] ?? '' }));

  const trackRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);
  const kmRef = useRef<HTMLSpanElement>(null);
  const stopIdxRef = useRef(0);
  const [maxX, setMaxX] = useState(900);
  const [activeStop, setActiveStop] = useState(0);

  useEffect(() => {
    const measure = () => {
      const roadW = roadRef.current?.clientWidth ?? window.innerWidth;
      const vanW = window.innerWidth < 640 ? 176 : 248;
      setMaxX(Math.max(120, roadW - vanW - 28));
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 20%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  const vanX = useTransform(smooth, [0, 1], prefersReducedMotion ? [16, 16] : [16, maxX]);
  const wheelRotate = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, 1440]);
  const farHillsX = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, -70]);
  const nearHillsX = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, -160]);
  const roadScaleX = smooth;

  useMotionValueEvent(smooth, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    if (kmRef.current) {
      kmRef.current.textContent = Math.round(clamped * 1200).toLocaleString('en-IN');
    }
    const idx = Math.min(stops.length - 1, Math.round(clamped * (stops.length - 1)));
    if (idx !== stopIdxRef.current) {
      stopIdxRef.current = idx;
      setActiveStop(idx);
    }
  });

  return (
    <section
      ref={trackRef}
      className="relative overflow-hidden border-y border-[#D4AF6A]/18 bg-[linear-gradient(180deg,#0B0A08_0%,#14100B_58%,#0B0A08_100%)] py-16 sm:py-20"
    >
      {/* Top editorial bar with live odometer */}
      <div className="mx-auto mb-8 flex w-full flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-12 xl:px-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4AF6A]" />
            <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D4AF6A] uppercase">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="font-display mt-3 text-3xl font-medium text-[#F6F2EB] sm:text-4xl">
            {t.titleStart} <em className="text-[#D4AF6A] italic">{t.titleAccent}</em>
          </h2>
        </div>

        {/* Digital brass odometer readout */}
        <div className="flex items-center gap-5 rounded-2xl border border-[#D4AF6A]/30 bg-[#14110D] px-5 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
          <div>
            <div className="text-[9px] font-semibold tracking-[0.22em] text-[#9E9589] uppercase">
              {t.approaching}
            </div>
            <div className="min-w-[88px] text-sm font-semibold text-[#F3DFB3]">
              {stops[activeStop].name}
            </div>
          </div>
          <div className="h-7 w-[1px] bg-white/10" />
          <div className="min-w-[94px] text-right">
            <div className="text-[9px] font-semibold tracking-[0.22em] text-[#9E9589] uppercase">
              {t.odometer}
            </div>
            <div className="font-display tabular-nums text-xl font-semibold text-white">
              <span ref={kmRef}>0</span> <span className="text-xs text-[#D4AF6A]">KM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Panoramic Realistic Dusk Ghat Highway Stage */}
      <div ref={roadRef} className="relative h-56 w-full overflow-hidden sm:h-68">
        {/* Subtle Twilight Sky Stars */}
        <div className="pointer-events-none absolute inset-0">
          {TWILIGHT_STARS.map((s, i) => (
            <span
              key={i}
              style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
              className="absolute rounded-full bg-[#F3DFB3]/45"
            />
          ))}
        </div>

        {/* Golden Sunset Horizon Glow Behind Ghat Hills */}
        <div className="pointer-events-none absolute inset-x-0 bottom-14 h-44 bg-[radial-gradient(ellipse_75%_90%_at_50%_100%,rgba(212,175,106,0.28),rgba(148,96,36,0.1)_48%,transparent_76%)]" />

        {/* Far Atmospheric Mountain Range */}
        <motion.div
          style={{ x: farHillsX }}
          className="gpu-layer pointer-events-none absolute inset-y-0 left-0 flex w-[122%] items-end pb-13"
        >
          <svg viewBox="0 0 1600 160" className="h-40 w-full sm:h-48" preserveAspectRatio="none">
            <defs>
              <linearGradient id="farHillGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2D2318" />
                <stop offset="100%" stopColor="#17120D" />
              </linearGradient>
            </defs>
            <path
              d="M0 160 L0 104 Q150 42 320 82 T680 56 Q870 28 1060 72 T1420 46 L1600 76 L1600 160 Z"
              fill="url(#farHillGrad)"
              opacity="0.85"
            />
          </svg>
        </motion.div>

        {/* Mid/Near Nallamala Hills + Illuminated Temple Gopurams + Palm Silhouettes */}
        <motion.div
          style={{ x: nearHillsX }}
          className="gpu-layer pointer-events-none absolute inset-y-0 left-0 flex w-[134%] items-end pb-13"
        >
          <svg viewBox="0 0 1600 150" className="h-36 w-full sm:h-44" preserveAspectRatio="none">
            <defs>
              <linearGradient id="nearHillGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#211A12" />
                <stop offset="100%" stopColor="#0E0C0A" />
              </linearGradient>
            </defs>
            <path
              d="M0 150 L0 112 Q200 78 410 104 T860 92 Q1080 74 1280 102 L1600 88 L1600 150 Z"
              fill="url(#nearHillGrad)"
            />

            {/* Illuminated Temple Gopuram 1 (Srisailam style) */}
            <g>
              <ellipse cx="348" cy="70" rx="28" ry="18" fill="rgba(212,175,106,0.16)" />
              <g fill="#2C2216">
                <rect x="330" y="88" width="36" height="15" />
                <rect x="334" y="76" width="28" height="12" />
                <rect x="338" y="65" width="20" height="11" />
                <rect x="342" y="56" width="12" height="9" />
                <path d="M343 56 Q348 47 353 56 Z" />
              </g>
              <circle cx="348" cy="48" r="1.8" fill="#F3DFB3" />
              <rect x="345" y="72" width="6" height="4" rx="1" fill="#D4AF6A" opacity="0.55" />
            </g>

            {/* Illuminated Temple Gopuram 2 (Tirupati style) */}
            <g>
              <ellipse cx="860" cy="64" rx="30" ry="20" fill="rgba(212,175,106,0.18)" />
              <g fill="#2C2216">
                <rect x="842" y="80" width="36" height="14" />
                <rect x="846" y="68" width="28" height="12" />
                <rect x="850" y="57" width="20" height="11" />
                <rect x="854" y="48" width="12" height="9" />
                <path d="M855 48 Q860 39 865 48 Z" />
              </g>
              <circle cx="860" cy="40" r="1.8" fill="#F3DFB3" />
              <rect x="857" y="64" width="6" height="4" rx="1" fill="#D4AF6A" opacity="0.6" />
            </g>

            {/* Illuminated Temple Gopuram 3 */}
            <g>
              <ellipse cx="1310" cy="70" rx="26" ry="18" fill="rgba(212,175,106,0.14)" />
              <g fill="#2C2216">
                <rect x="1294" y="87" width="32" height="14" />
                <rect x="1298" y="76" width="24" height="11" />
                <rect x="1302" y="66" width="16" height="10" />
                <path d="M1304 66 Q1310 56 1316 66 Z" />
              </g>
              <circle cx="1310" cy="57" r="1.6" fill="#F3DFB3" />
            </g>

            {/* Coconut Palms along Highway Ridge */}
            <g stroke="#1C1610" strokeLinecap="round" fill="none">
              <path d="M580 112 Q582 92 588 78" strokeWidth="2.8" />
              <path d="M588 78 Q575 74 568 82 M588 78 Q599 72 608 80 M588 78 Q583 68 574 68" strokeWidth="1.8" />
              <path d="M1110 108 Q1108 88 1102 76" strokeWidth="2.8" />
              <path d="M1102 76 Q1090 73 1082 81 M1102 76 Q1114 71 1121 79 M1102 76 Q1098 66 1089 67" strokeWidth="1.8" />
            </g>
          </svg>
        </motion.div>

        {/* Scroll-Driven Detailed Force Tempo Traveller (Larger, Richer Silhouette) */}
        <motion.div
          style={{ x: vanX }}
          className="gpu-layer pointer-events-none absolute bottom-[36px] left-0 z-20 sm:bottom-[38px]"
        >
          <TempoSvg wheelRotate={wheelRotate} headlights className="h-auto w-44 sm:w-64" />
        </motion.div>

        {/* Realistic Highway Asphalt Surface + Guardrail + Centerline */}
        <div className="absolute inset-x-0 bottom-0 h-14 border-t border-white/15 bg-[linear-gradient(180deg,#1F1C18_0%,#141210_45%,#0B0A08_100%)]">
          {/* Glowing Gold Route Progress Line along Road Shoulder */}
          <motion.div
            style={{ scaleX: roadScaleX }}
            className="gpu-layer absolute top-0 right-0 left-0 h-[2.5px] origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4] shadow-[0_0_16px_rgba(212,175,106,0.9)]"
          />

          {/* Subtle Highway Guardrail Reflector Posts */}
          <div className="flex w-full items-center justify-between px-4 pt-1.5 opacity-60">
            {[...Array(14)].map((_, i) => (
              <span key={i} className="h-1 w-1.5 rounded-xs bg-[#D4AF6A]/65" />
            ))}
          </div>

          {/* Crisp Dashed Highway Lane Markings */}
          <div className="mt-3.5 flex w-full items-center justify-around gap-4 px-2">
            {[...Array(18)].map((_, i) => (
              <span key={i} className="h-[2.5px] w-8 rounded-full bg-white/25 sm:w-12" />
            ))}
          </div>
        </div>
      </div>

      {/* Milestone Pins Below Road */}
      <div className="mx-auto mt-5 grid w-full grid-cols-5 px-3 text-center sm:px-8 lg:px-12 xl:px-16">
        {stops.map((stop, i) => {
          const reached = i <= activeStop;
          return (
            <div key={stop.name} className="flex flex-col items-center gap-1">
              <span
                className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                  reached
                    ? 'bg-[#D4AF6A] shadow-[0_0_12px_rgba(212,175,106,0.9)]'
                    : 'bg-white/20'
                }`}
              />
              <span
                className={`text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 sm:text-[11px] ${
                  reached ? 'text-[#F6F2EB]' : 'text-[#6D655A]'
                }`}
              >
                {stop.name}
              </span>
              <span className="hidden text-[10px] text-[#8A8073] sm:inline tabular-nums">
                {stop.km}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
});
