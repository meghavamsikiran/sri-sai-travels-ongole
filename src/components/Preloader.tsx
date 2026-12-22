import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPY, type Lang } from '../data/translations';
import { LuxuryTempoRig } from './LuxuryTempoRig';

interface PreloaderProps {
  onDone: () => void;
  lang: Lang;
}

const MILESTONE_PCTS = [0, 0.25, 0.5, 0.75, 1];

/**
 * Cinema-Grade Departure Preloader:
 * Twilight ghat highway backdrop, circular brass emblem progress ring, and the
 * sculpted side-profile Sri Sai Travels Force Tempo Traveller cruising smoothly
 * across the dedicated dark asphalt strip from Ongole to All India.
 */
export function Preloader({ onDone, lang }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const roadRef = useRef<HTMLDivElement>(null);
  const [roadMetrics, setRoadMetrics] = useState({ startX: 16, endX: 520 });
  const t = COPY[lang];
  const milestones = t.highway.stops.map((name, idx) => ({
    name,
    pct: MILESTONE_PCTS[idx] ?? 0,
  }));

  useEffect(() => {
    const measure = () => {
      const roadW = roadRef.current?.clientWidth ?? Math.min(820, window.innerWidth - 48);
      const vanW = window.innerWidth < 640 ? 156 : 224;
      const startX = Math.max(2, roadW * 0.1 - vanW / 2);
      const endX = Math.min(Math.max(startX, roadW - vanW - 2), roadW * 0.9 - vanW / 2);
      setRoadMetrics({ startX, endX });
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    const start = performance.now();
    const duration = 1750;
    let raf = 0;

    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      setProgress(eased);
      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 240);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const stopIdx = milestones.reduce(
    (acc, m, i) => (progress >= m.pct - 0.08 ? i : acc),
    0
  );

  const vanX = roadMetrics.startX + (roadMetrics.endX - roadMetrics.startX) * progress;
  const wheelAngle = progress * 1260;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {
            setVisible(false);
            onDone();
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-[#0B0A08] text-[#F6F2EB]"
          aria-label="Loading Sri Sai Travels"
        >
          {/* Full-Bleed Real Twilight Ghat Highway Backdrop with gentle zoom */}
          <motion.img
            src="/images/cta-highway.webp"
            alt=""
            initial={{ scale: 1.09 }}
            animate={{ scale: 1.01 }}
            transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
            className="gpu-layer pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0A08]/88 via-[#0B0A08]/58 to-[#0B0A08]" />

          {/* Top Editorial Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-7 text-[10px] font-medium tracking-[0.26em] text-[#CFC7BA] uppercase sm:px-10 sm:pt-9">
            <span>Ongole · Andhra Pradesh</span>
            <span className="tabular-nums text-[#D4AF6A]">30+ Years Trusted</span>
          </div>

          {/* Center Emblem + Brand Title */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
            >
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="57"
                  fill="none"
                  stroke="rgba(212,175,106,0.2)"
                  strokeWidth="1.2"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="57"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray={358}
                  strokeDashoffset={358 - 358 * progress}
                />
              </svg>
              <img
                src="/images/logo.webp"
                alt="Sri Sai Travels"
                className="h-[82%] w-[82%] rounded-full border border-[#D4AF6A]/45 object-cover shadow-[0_0_48px_rgba(212,175,106,0.28)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.45 }}
              className="font-display text-5xl leading-none font-medium tracking-[0.02em] text-[#FBF8F3] sm:text-6xl"
            >
              Sri Sai <em className="text-[#D4AF6A] italic">Travels</em>
            </motion.h1>

            <p className="mt-3 text-[11px] font-medium tracking-[0.24em] text-[#CFC7BA] uppercase">
              {t.preloaderSub}
            </p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#D4AF6A]/35 bg-[#0B0A08]/80 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shadow-[0_0_10px_rgba(212,175,106,0.95)]" />
              <span className="text-[#F3DFB3]">{milestones[stopIdx].name}</span>
              <span className="text-white/25">|</span>
              <span className="tabular-nums text-[#D4AF6A]">
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>

          {/* Dedicated Asphalt Highway Track with Sculpted Running Tempo Traveller */}
          <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-8 sm:px-10 sm:pb-10">
            <div
              ref={roadRef}
              className="relative h-[88px] w-full overflow-hidden border-b border-white/15 sm:h-[118px]"
            >
              {/* Subtle tarmac sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[34px] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(28,24,18,0.55)_75%,rgba(12,11,9,0.95)_100%)]"
              />
              {/* Scrolling tarmac lane dashes */}
              <div className="pointer-events-none absolute right-0 bottom-[11px] left-0 overflow-hidden sm:bottom-[14px]">
                <div
                  className="flex w-[180%] items-center gap-9 sm:gap-12"
                  style={{ transform: `translate3d(${-progress * 190}px, 0, 0)` }}
                >
                  {[...Array(24)].map((_, i) => (
                    <span
                      key={i}
                      className="h-[1.5px] w-8 shrink-0 rounded-full bg-[#E5DAC8]/22 sm:w-10"
                    />
                  ))}
                </div>
              </div>

              {/* Trailing illuminated gold ribbon */}
              <div className="pointer-events-none absolute right-[10%] bottom-0 left-[10%] h-[2px] bg-white/12">
                <div
                  className="h-full origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4] shadow-[0_0_12px_rgba(212,175,106,0.75)]"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>

              {/* Running Real Photorealistic Force Tempo Traveller */}
              <div
                className="gpu-layer pointer-events-none absolute bottom-[2px] left-0 z-10 sm:bottom-[2px]"
                style={{ transform: `translate3d(${vanX}px, 0, 0)` }}
              >
                <LuxuryTempoRig
                  wheelRotate={wheelAngle}
                  className="w-[156px] sm:w-[224px]"
                />
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-5 text-center">
              {milestones.map((m, i) => {
                const reached = i <= stopIdx;
                return (
                  <div key={m.name} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                        i === stopIdx
                          ? 'scale-125 bg-[#FFF0C4] shadow-[0_0_12px_rgba(212,175,106,1)]'
                          : reached
                            ? 'bg-[#D4AF6A]'
                            : 'bg-white/20'
                      }`}
                    />
                    <span
                      className={`text-[9px] font-semibold tracking-[0.12em] uppercase transition-colors sm:text-[10px] ${
                        reached ? 'text-[#F3DFB3]' : 'text-[#6F665B]'
                      }`}
                    >
                      {m.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 text-center text-[10px] tracking-[0.24em] text-[#8E8477] uppercase">
              {t.preloaderSkip}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
