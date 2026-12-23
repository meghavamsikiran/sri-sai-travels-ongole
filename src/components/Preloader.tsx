import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { COPY, type Lang } from '../data/translations';
import { LuxuryTempoRig } from './LuxuryTempoRig';

interface PreloaderProps {
  onDone: () => void;
  lang: Lang;
}

/**
 * Cinema-Grade Departure Preloader:
 * Driven via Framer Motion MotionValues (zero per-frame React re-renders!)
 * and mounted inside parent <AnimatePresence> so the exit curtain slide plays cleanly.
 */
export function Preloader({ onDone, lang }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const roadRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  const finishTimerRef = useRef<number | null>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const [roadMetrics, setRoadMetrics] = useState({ startX: 16, endX: 520 });
  const [stopIdx, setStopIdx] = useState(0);

  const t = COPY[lang];
  // Show ALL stops from the Route Atlas in priority order (never leave out Kerala, Hyderabad, Bengaluru, Pondicherry)
  const totalStops = t.highway.stops.length;
  const milestones = t.highway.stops.map((name, idx) => ({
    name,
    pct: totalStops > 1 ? idx / (totalStops - 1) : 0,
  }));

  const progress = useMotionValue(0);
  const circleOffset = useTransform(progress, [0, 1], [358, 0]);
  const ribbonScaleX = progress;
  const vanX = useTransform(progress, [0, 1], [roadMetrics.startX, roadMetrics.endX]);
  const wheelAngle = useTransform(progress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 1260]);
  const dashX = useTransform(progress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -190]);

  const finishIntro = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    onDone();
  };

  // Lock body scroll while preloader covers the viewport
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const measure = () => {
      const roadW = roadRef.current?.clientWidth ?? Math.min(820, window.innerWidth - 48);
      const isMobile = window.innerWidth < 640;
      const vanW = isMobile ? 112 : 210;
      const startX = Math.max(isMobile ? 4 : 2, roadW * 0.05 - vanW / 2);
      const endX = Math.min(
        Math.max(startX, roadW - vanW - (isMobile ? 10 : 8)),
        roadW * 0.95 - vanW / 2
      );
      setRoadMetrics({ startX, endX });
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    let lastIdx = 0;
    const maxIdx = Math.max(0, t.highway.stops.length - 1);
    const unsub = progress.on('change', (v) => {
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(v * 100)}%`;
      }
      const nextIdx = Math.min(maxIdx, Math.round(v * maxIdx));
      if (nextIdx !== lastIdx) {
        lastIdx = nextIdx;
        setStopIdx(nextIdx);
      }
    });

    const controls = animate(progress, 1, {
      duration: prefersReducedMotion ? 1.8 : 2.6,
      ease: [0.45, 0, 0.55, 1],
      onComplete: () => {
        finishTimerRef.current = window.setTimeout(() => {
          finishIntro();
        }, 200);
      },
    });

    return () => {
      controls.stop();
      unsub();
      window.removeEventListener('keydown', onKeyDown);
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      key="preloader"
      role="status"
      aria-live="polite"
      aria-label={t.brandName}
      initial={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { y: '-100%' }}
      transition={{ duration: prefersReducedMotion ? 0.25 : 0.45, ease: [0.76, 0, 0.24, 1] }}
      onClick={finishIntro}
      style={{ WebkitTransform: 'translate3d(0,0,0)' }}
      className="fixed inset-0 z-[100] flex w-full cursor-pointer flex-col justify-between overflow-hidden bg-[#120D0B] text-[#FAF3EC]"
    >
      {/* Full-Bleed Real Twilight Ghat Highway Backdrop */}
      <motion.img
        src="/images/cta-highway.webp"
        alt=""
        initial={prefersReducedMotion ? false : { scale: 1.09 }}
        animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.01 }}
        transition={{ duration: prefersReducedMotion ? 0 : 2.0, ease: [0.22, 1, 0.36, 1] }}
        className="gpu-layer pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#120D0B]/88 via-[#120D0B]/58 to-[#120D0B]" />

      {/* Top Editorial Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between px-5 pt-5 text-[10px] font-medium tracking-[0.22em] text-[#D6C9BE] uppercase sm:px-10 sm:pt-9 sm:tracking-[0.24em]">
        <span>{t.preloaderLocation}</span>
        <span className="tabular-nums text-[#E28F6E]">{t.preloaderTrust}</span>
      </div>

      {/* Center Emblem + Brand Title (uses div, NOT duplicate h1!) */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-5 text-center sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-4 flex h-20 w-20 items-center justify-center sm:mb-6 sm:h-28 sm:w-28"
        >
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="60"
              cy="60"
              r="57"
              fill="none"
              stroke="rgba(226,143,110,0.2)"
              strokeWidth="1.2"
            />
            <motion.circle
              cx="60"
              cy="60"
              r="57"
              fill="none"
              stroke="#E28F6E"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={358}
              style={{ strokeDashoffset: circleOffset }}
            />
          </svg>
          <img
            src="/images/logo.webp"
            alt=""
            width={92}
            height={92}
            className="h-[82%] w-[82%] rounded-full border border-[#E28F6E]/45 object-cover shadow-[0_0_48px_rgba(226,143,110,0.28)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45 }}
          className="flex flex-col items-center"
        >
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#E28F6E] uppercase sm:text-xs">
            {t.preloaderWelcome}
          </span>
          <div className="font-display mt-2 text-5xl leading-none font-medium tracking-[0.02em] text-[#FDF8F3] sm:text-6xl">
            {t.brandName}
          </div>
          <span className="mt-2 text-xs font-semibold tracking-[0.3em] text-[#F4C9B6] uppercase sm:text-sm">
            {t.preloaderCity}
          </span>
        </motion.div>

        <p className="mt-3 text-[11px] font-medium tracking-[0.22em] text-[#D6C9BE] uppercase">
          {t.preloaderSub}
        </p>

        <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#E28F6E]/35 bg-[#120D0B]/80 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E28F6E] shadow-[0_0_10px_rgba(226,143,110,0.95)]" />
          <span className="text-[#F4C9B6]">{milestones[stopIdx].name}</span>
          <span className="text-white/25">|</span>
          <span ref={pctRef} className="tabular-nums text-[#E28F6E]">
            0%
          </span>
        </div>
      </div>

      {/* Dedicated Asphalt Highway Track with Sculpted Running Tempo Traveller */}
      <div className="relative z-10 w-full shrink-0 pb-safe sm:pb-10">
        <div
          ref={roadRef}
          className="relative h-[66px] w-full overflow-x-clip sm:h-[112px]"
        >
          {/* Scrolling tarmac lane dashes */}
          <div className="pointer-events-none absolute right-0 bottom-[3px] left-0 z-0 overflow-hidden sm:bottom-[5px]">
            <motion.div
              className="gpu-layer flex w-[180%] items-center gap-7 sm:gap-12"
              style={{ x: dashX }}
            >
              {[...Array(24)].map((_, i) => (
                <span
                  key={i}
                  className="h-[1px] w-6 shrink-0 rounded-full bg-[#E8D8CC]/16 sm:h-[1.5px] sm:w-10"
                />
              ))}
            </motion.div>
          </div>

          {/* Trailing illuminated gold ribbon */}
          <div className="pointer-events-none absolute right-[5%] bottom-0 left-[5%] z-20 h-[1.5px] bg-white/14 sm:h-[2px]">
            <motion.div
              className="gpu-layer h-full w-full origin-left bg-gradient-to-r from-[#B54524] via-[#E28F6E] to-[#FDE4D8] shadow-[0_0_12px_rgba(226,143,110,0.75)]"
              style={{ scaleX: ribbonScaleX }}
            />
          </div>

          {/* Running Force Tempo Traveller */}
          <motion.div
            className="gpu-layer pointer-events-none absolute bottom-[2px] left-0 z-10 sm:bottom-[3px]"
            style={{ x: vanX }}
          >
            <LuxuryTempoRig
              wheelRotate={wheelAngle}
              className="w-[112px] sm:w-[210px]"
            />
          </motion.div>
        </div>

        <div className="mt-2.5 grid grid-cols-5 gap-y-2 px-1 text-center sm:grid-cols-10 sm:gap-y-0 sm:px-2">
          {milestones.map((m, i) => {
            const reached = i <= stopIdx;
            return (
              <div key={m.name} className="flex flex-col items-center gap-1">
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    i === stopIdx
                      ? 'scale-125 bg-[#FDE4D8] shadow-[0_0_12px_rgba(226,143,110,1)]'
                      : reached
                        ? 'bg-[#E28F6E]'
                        : 'bg-white/25'
                  }`}
                />
                <span
                  className={`max-w-full truncate px-0.5 leading-tight text-[8.5px] font-semibold tracking-[0.03em] uppercase transition-colors sm:text-[9.5px] sm:tracking-[0.08em] ${
                    reached ? 'text-[#F4C9B6]' : 'text-[#A09084]'
                  }`}
                >
                  {m.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finishIntro();
            }}
            className="cursor-pointer rounded-full px-4 py-1 text-[10px] font-medium tracking-[0.2em] text-[#A6978C] uppercase transition hover:text-[#F4C9B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E28F6E]"
          >
            {t.preloaderSkip}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
