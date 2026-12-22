import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPY, type Lang } from '../data/translations';

interface PreloaderProps {
  onDone: () => void;
  lang: Lang;
}

const MILESTONE_PCTS = [0, 0.25, 0.5, 0.75, 1];

/**
 * Cinema-Grade Editorial Departure Preloader:
 * Full-bleed twilight ghat highway photography with slow push-in, brass emblem
 * progress ring, and minimalist illuminated route rail — zero pasted cutouts.
 */
export function Preloader({ onDone, lang }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const t = COPY[lang];
  const milestones = t.highway.stops.map((name, idx) => ({
    name,
    pct: MILESTONE_PCTS[idx] ?? 0,
  }));

  useEffect(() => {
    const start = performance.now();
    const duration = 1550;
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
        }, 200);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const stopIdx = milestones.reduce(
    (acc, m, i) => (progress >= m.pct - 0.08 ? i : acc),
    0
  );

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
            transition={{ duration: 1.9, ease: [0.22, 1, 0.36, 1] }}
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

          {/* Minimalist Illuminated Route Horizon Rail */}
          <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-8 sm:px-10 sm:pb-10">
            <div className="relative pt-5 pb-3">
              {/* Hairline base rail */}
              <div className="absolute top-[23px] right-[6%] left-[6%] h-[1px] bg-white/15" />
              {/* Live gold fill */}
              <div
                className="gpu-layer absolute top-[22.5px] left-[6%] h-[2px] origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4]"
                style={{ width: `${progress * 88}%` }}
              />
              {/* 5 Precision Route Nodes */}
              <div className="relative grid grid-cols-5 text-center">
                {milestones.map((m, i) => {
                  const reached = i <= stopIdx;
                  return (
                    <div key={m.name} className="flex flex-col items-center gap-2.5">
                      <span
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          i === stopIdx
                            ? 'scale-125 bg-[#FFF0C4] shadow-[0_0_14px_rgba(212,175,106,1)]'
                            : reached
                              ? 'bg-[#D4AF6A]'
                              : 'bg-white/20'
                        }`}
                      />
                      <span
                        className={`text-[9px] font-semibold tracking-[0.14em] uppercase transition-colors sm:text-[10px] ${
                          reached ? 'text-[#F3DFB3]' : 'text-[#6F665B]'
                        }`}
                      >
                        {m.name}
                      </span>
                    </div>
                  );
                })}
              </div>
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
