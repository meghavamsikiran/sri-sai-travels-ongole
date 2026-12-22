import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPY, type Lang } from '../data/translations';

interface PreloaderProps {
  onDone: () => void;
  lang: Lang;
}

const MILESTONE_PCTS = [0, 0.25, 0.5, 0.75, 1];

/**
 * Photorealistic Opening Preloader:
 * Uses the real Twilight Ghat Highway photography + real Sri Sai Travels
 * Force Tempo Traveller cutout (zero cartoon SVGs!).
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
    const duration = 1650;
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
        }, 220);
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
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {
            setVisible(false);
            onDone();
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-[#0B0A08] text-[#F6F2EB]"
          aria-label="Loading Sri Sai Travels"
        >
          {/* Full-Bleed Real Twilight Ghat Highway Backdrop */}
          <img
            src="/images/cta-highway.webp"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-55"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0A08]/88 via-[#0B0A08]/55 to-[#0B0A08]" />

          {/* Top Editorial Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-7 text-[10px] font-medium tracking-[0.26em] text-[#CFC7BA] uppercase sm:px-10 sm:pt-9">
            <span>Ongole · Andhra Pradesh</span>
            <span className="tabular-nums text-[#D4AF6A]">30+ Years Trusted</span>
          </div>

          {/* Center Emblem + Brand Title */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-2 text-center">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-5 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
            >
              <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="57"
                  fill="none"
                  stroke="rgba(212,175,106,0.22)"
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
                className="h-[82%] w-[82%] rounded-full border border-[#D4AF6A]/45 object-cover shadow-[0_0_42px_rgba(212,175,106,0.3)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="font-display text-5xl leading-none font-medium tracking-[0.02em] text-[#FBF8F3] sm:text-6xl"
            >
              Sri Sai <em className="text-[#D4AF6A] italic">Travels</em>
            </motion.h1>

            <p className="mt-3 text-[11px] font-medium tracking-[0.24em] text-[#CFC7BA] uppercase">
              {t.preloaderSub}
            </p>

            <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-[#D4AF6A]/35 bg-[#0B0A08]/65 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shadow-[0_0_10px_rgba(212,175,106,0.95)]" />
              <span className="text-[#F3DFB3]">{milestones[stopIdx].name}</span>
              <span className="text-white/25">|</span>
              <span className="tabular-nums text-[#D4AF6A]">
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>

          {/* Photorealistic Real Force Tempo Cutout Gliding Across Bottom Highway */}
          <div className="relative z-10 w-full pb-7 sm:pb-9">
            <div className="relative h-36 w-full overflow-hidden sm:h-48">
              <div
                className="gpu-layer absolute bottom-5 z-20 sm:bottom-6"
                style={{
                  right: `calc(6% + ${progress * 52}%)`,
                }}
              >
                <div className="pointer-events-none absolute bottom-[22%] -left-20 h-16 w-32 rounded-full bg-[radial-gradient(ellipse_at_right,rgba(255,232,168,0.45),transparent_72%)] sm:-left-28 sm:h-24 sm:w-44" />
                <div className="pointer-events-none absolute right-2 -bottom-2 left-2 h-5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.92)_0%,transparent_76%)]" />
                <motion.img
                  src="/images/tempo-cutout.webp"
                  alt=""
                  animate={{ y: [0, -1.5, 0, -1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.85, ease: 'easeInOut' }}
                  className="relative h-auto w-[180px] select-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.8)] sm:w-[270px]"
                  draggable={false}
                />
              </div>

              {/* Asphalt progress rail */}
              <div className="absolute inset-x-0 bottom-0 h-10 border-t border-white/15 bg-gradient-to-b from-[#171411]/90 to-[#0B0907]">
                <div
                  className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4]"
                  style={{ width: `${Math.max(6, progress * 100)}%` }}
                />
                <div className="mt-4 flex w-full items-center justify-around gap-6 opacity-40">
                  {[...Array(16)].map((_, i) => (
                    <span key={i} className="h-[2px] w-8 rounded-full bg-[#D4AF6A]" />
                  ))}
                </div>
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
