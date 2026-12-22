import { memo, useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { TempoSvg } from './TempoSvg';
import { COPY, type Lang } from '../data/translations';

const STOP_KMS = ['0 KM', '215 KM', '335 KM', '485 KM', '1,200+ KM'];

/**
 * Scroll-Driven Interactive Highway Strip (100% GPU-composited, zero scroll re-renders):
 * Uses transform (x, scaleX, rotate) and direct DOM textContent for the odometer
 * so trackpad/mobile scrolling stays locked at a silky 60/120fps with zero flicker.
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

  // Measure available road travel width (responsive, zero per-frame layout reads)
  useEffect(() => {
    const measure = () => {
      const roadW = roadRef.current?.clientWidth ?? window.innerWidth;
      const vanW = window.innerWidth < 640 ? 128 : 192;
      setMaxX(Math.max(120, roadW - vanW - 32));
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

  // 100% GPU-composited transforms (respects prefers-reduced-motion)
  const vanX = useTransform(smooth, [0, 1], prefersReducedMotion ? [16, 16] : [16, maxX]);
  const wheelRotate = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, 1440]);
  const hillsX = useTransform(smooth, [0, 1], prefersReducedMotion ? [0, 0] : [0, -140]);
  const roadScaleX = smooth;

  useMotionValueEvent(smooth, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    // Direct DOM update -> ZERO React re-renders while scrolling!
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
      className="relative overflow-hidden border-y border-[#D4AF6A]/15 bg-[#0B0A08] py-16 sm:py-20"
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
        <div className="flex items-center gap-5 rounded-2xl border border-[#D4AF6A]/25 bg-[#12100D] px-5 py-3">
          <div>
            <div className="text-[9px] font-semibold tracking-[0.22em] text-[#9E9589] uppercase">
              {t.approaching}
            </div>
            <div className="min-w-[86px] text-sm font-semibold text-[#F3DFB3]">
              {stops[activeStop].name}
            </div>
          </div>
          <div className="h-7 w-[1px] bg-white/10" />
          <div className="min-w-[92px] text-right">
            <div className="text-[9px] font-semibold tracking-[0.22em] text-[#9E9589] uppercase">
              {t.odometer}
            </div>
            <div className="font-display tabular-nums text-xl font-semibold text-white">
              <span ref={kmRef}>0</span> <span className="text-xs text-[#D4AF6A]">KM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Panoramic Live Highway Canvas */}
      <div ref={roadRef} className="relative h-44 w-full overflow-hidden sm:h-56">
        {/* Warm Horizon Glow */}
        <div className="pointer-events-none absolute inset-x-0 bottom-12 h-32 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,rgba(212,175,106,0.18),transparent_72%)]" />

        {/* Parallax Hills & Temple Gopuram Silhouette (GPU transform) */}
        <motion.div
          style={{ x: hillsX }}
          className="gpu-layer pointer-events-none absolute inset-y-0 left-0 flex w-[130%] items-end pb-11 opacity-60"
        >
          <svg viewBox="0 0 1600 130" className="h-32 w-full sm:h-40" preserveAspectRatio="none">
            <path
              d="M0 130 L0 88 Q180 34 380 76 T780 56 Q960 28 1140 68 T1600 50 L1600 130 Z"
              fill="#171410"
            />
            <g fill="#2A2319">
              <rect x="282" y="64" width="32" height="12" />
              <rect x="286" y="54" width="24" height="10" />
              <rect x="291" y="45" width="14" height="9" />
              <path d="M292 45 Q298 37 304 45 Z" />
            </g>
            <g fill="#2A2319">
              <rect x="765" y="48" width="28" height="10" />
              <rect x="769" y="39" width="20" height="9" />
              <rect x="773" y="31" width="12" height="8" />
              <path d="M774 31 Q779 24 784 31 Z" />
            </g>
            <g fill="#2A2319">
              <rect x="1220" y="55" width="30" height="11" />
              <rect x="1224" y="46" width="22" height="9" />
              <rect x="1228" y="38" width="14" height="8" />
              <path d="M1229 38 Q1235 31 1241 38 Z" />
            </g>
          </svg>
        </motion.div>

        {/* Scroll-Driven Force Tempo Traveller (GPU translateX) */}
        <motion.div
          style={{ x: vanX }}
          className="gpu-layer pointer-events-none absolute bottom-[34px] left-0 z-20 sm:bottom-[36px]"
        >
          <TempoSvg wheelRotate={wheelRotate} headlights className="h-auto w-32 sm:w-48" />
        </motion.div>

        {/* Asphalt Highway */}
        <div className="absolute inset-x-0 bottom-0 h-12 border-t border-white/10 bg-[#141210]">
          {/* GPU scaleX gold route fill line */}
          <motion.div
            style={{ scaleX: roadScaleX }}
            className="gpu-layer absolute top-0 right-0 left-0 h-[2px] origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#F3DFB3] shadow-[0_0_12px_rgba(212,175,106,0.8)]"
          />
          {/* Dashed center lane markings */}
          <div className="mt-5 flex w-full items-center justify-around gap-4 px-2">
            {[...Array(18)].map((_, i) => (
              <span key={i} className="h-[2px] w-8 rounded-full bg-white/20 sm:w-12" />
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
