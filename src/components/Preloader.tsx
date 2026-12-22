import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TempoSvg } from './TempoSvg';
import { COPY, type Lang } from '../data/translations';

interface PreloaderProps {
  onDone: () => void;
  lang: Lang;
}

const MILESTONE_PCTS = [0, 0.25, 0.5, 0.75, 1];

const STARS = [
  { top: '12%', left: '14%', size: 2, delay: 0.1 },
  { top: '18%', left: '28%', size: 1.5, delay: 0.5 },
  { top: '9%', left: '44%', size: 2, delay: 0.8 },
  { top: '21%', left: '62%', size: 1.5, delay: 0.3 },
  { top: '14%', left: '78%', size: 2, delay: 1.0 },
  { top: '26%', left: '89%', size: 1.5, delay: 0.6 },
  { top: '31%', left: '8%', size: 1.5, delay: 1.2 },
  { top: '29%', left: '36%', size: 1.5, delay: 0.4 },
  { top: '24%', left: '71%', size: 2, delay: 0.9 },
  { top: '35%', left: '54%', size: 1.5, delay: 0.2 },
];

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
      // Smooth cruise curve: gentle acceleration, steady highway glide, soft arrival
      const eased =
        raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      setProgress(eased);
      if (raw < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, 280);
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
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => {
            setVisible(false);
            onDone();
          }}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#090807_0%,#120F0B_52%,#1D1710_78%,#0B0907_100%)] text-[#F6F2EB]"
          aria-label="Loading Sri Sai Travels"
        >
          {/* Subtle Twinkling Starfield */}
          <div className="pointer-events-none absolute inset-0">
            {STARS.map((s, i) => (
              <motion.span
                key={i}
                style={{
                  top: s.top,
                  left: s.left,
                  width: s.size,
                  height: s.size,
                }}
                animate={{ opacity: [0.25, 0.9, 0.25] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.6,
                  delay: s.delay,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-[#F3DFB3]"
              />
            ))}
          </div>

          {/* Warm Dawn Halo Rising Behind the Mountains */}
          <div className="pointer-events-none absolute right-0 bottom-[135px] left-0 mx-auto h-[340px] w-[920px] max-w-[140vw] rounded-full bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,106,0.30)_0%,rgba(166,118,52,0.12)_38%,transparent_72%)] blur-2xl" />

          {/* Top Editorial Bar */}
          <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-7 text-[10px] font-medium tracking-[0.26em] text-[#B8AE9E] uppercase sm:px-10 sm:pt-9">
            <span>Ongole · Andhra Pradesh</span>
            <span className="tabular-nums text-[#D4AF6A]">30+ Years Trusted</span>
          </div>

          {/* Center Emblem + Brand Title (Balanced closer to horizon) */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-4 pb-6 text-center">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-5 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
            >
              {/* Animated Precision Brass Ring */}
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
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={358}
                  strokeDashoffset={358 - 358 * progress}
                />
              </svg>
              <img
                src="/images/logo.webp"
                alt="Sri Sai Travels"
                className="h-[82%] w-[82%] rounded-full border border-[#D4AF6A]/45 object-cover shadow-[0_0_42px_rgba(212,175,106,0.28)]"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.55 }}
              className="font-display text-5xl leading-none font-medium tracking-[0.02em] text-[#FBF8F3] sm:text-6xl"
            >
              Sri Sai <em className="text-[#D4AF6A] italic">Travels</em>
            </motion.h1>

            <p className="mt-3 text-[11px] font-medium tracking-[0.26em] text-[#C4BAAB] uppercase">
              {t.preloaderSub}
            </p>

            {/* Live Active Destination Readout */}
            <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-[#D4AF6A]/30 bg-black/35 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shadow-[0_0_10px_rgba(212,175,106,0.95)]" />
              <span className="text-[#F3DFB3]">{milestones[stopIdx].name}</span>
              <span className="text-white/25">|</span>
              <span className="tabular-nums text-[#D4AF6A]">
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>

          {/* Full-Width Living Parallax Highway Scene */}
          <div className="relative z-10 w-full pb-7 sm:pb-9">
            <div className="relative h-48 w-full overflow-hidden sm:h-56">
              {/* Far Mountain Ridge Layer */}
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
                className="absolute inset-x-0 bottom-12 flex w-[200%] items-end opacity-65"
              >
                {[0, 1].map((idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 1200 150"
                    className="h-32 w-1/2 shrink-0 sm:h-36"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 150 L0 102 Q140 38 290 86 T610 64 Q760 30 920 82 T1200 58 L1200 150 Z"
                      fill="#1B1611"
                    />
                  </svg>
                ))}
              </motion.div>

              {/* Near Hill & Multi-Tiered Dravidian Temple Gopuram Silhouettes */}
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ repeat: Infinity, duration: 13, ease: 'linear' }}
                className="absolute inset-x-0 bottom-12 flex w-[200%] items-end opacity-95"
              >
                {[0, 1].map((idx) => (
                  <svg
                    key={idx}
                    viewBox="0 0 1200 140"
                    className="h-28 w-1/2 shrink-0 sm:h-32"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 140 L0 104 Q160 72 320 96 T680 86 Q880 68 1060 98 L1200 90 L1200 140 Z"
                      fill="#120F0C"
                    />
                    {/* Multi-tiered Gopuram 1 (Srisailam/Tirupati style) */}
                    <g fill="#221C15">
                      <rect x="278" y="88" width="44" height="14" />
                      <rect x="283" y="76" width="34" height="12" />
                      <rect x="288" y="65" width="24" height="11" />
                      <rect x="292" y="56" width="16" height="9" />
                      <path d="M294 56 Q300 47 306 56 Z" />
                      {/* Tiny Kalasam finials */}
                      <circle cx="297" cy="49" r="1.2" fill="#D4AF6A" opacity="0.6" />
                      <circle cx="300" cy="47.5" r="1.4" fill="#D4AF6A" opacity="0.8" />
                      <circle cx="303" cy="49" r="1.2" fill="#D4AF6A" opacity="0.6" />
                    </g>
                    {/* Multi-tiered Gopuram 2 */}
                    <g fill="#221C15">
                      <rect x="828" y="78" width="38" height="14" />
                      <rect x="833" y="67" width="28" height="11" />
                      <rect x="837" y="57" width="20" height="10" />
                      <rect x="841" y="49" width="12" height="8" />
                      <path d="M842 49 Q847 41 852 49 Z" />
                      <circle cx="847" cy="42" r="1.3" fill="#D4AF6A" opacity="0.7" />
                    </g>
                    {/* Subtle Palm Tree Silhouettes */}
                    <path d="M510 100 Q512 80 518 68 M518 68 Q506 64 498 72 M518 68 Q528 62 536 70 M518 68 Q514 58 504 58 M518 68 Q524 58 532 60" stroke="#221C15" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M1040 100 Q1038 82 1033 71 M1033 71 Q1022 68 1015 76 M1033 71 Q1043 66 1050 73 M1033 71 Q1028 62 1020 62" stroke="#221C15" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  </svg>
                ))}
              </motion.div>

              {/* Passing Warm Street Lamps + Asphalt Light Pools */}
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'linear' }}
                className="absolute inset-x-0 bottom-11 flex w-[200%] items-end justify-around"
              >
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="relative flex flex-col items-center">
                    <div className="h-2 w-2 rounded-full bg-[#F3DFB3] shadow-[0_0_18px_5px_rgba(212,175,106,0.7)]" />
                    <div className="h-16 w-[1.5px] bg-gradient-to-b from-[#D4AF6A]/60 to-white/10" />
                    {/* Warm light pool falling on road below lamp */}
                    <div className="absolute -bottom-3 h-4 w-20 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,106,0.28),transparent_70%)]" />
                  </div>
                ))}
              </motion.div>

              {/* Unclipped Force Tempo Traveller Cruising Smoothly Across Highway */}
              <div
                className="absolute bottom-[36px] z-20 sm:bottom-[38px]"
                style={{
                  left: `calc(4% + ${progress * 74}%)`,
                }}
              >
                <motion.div
                  animate={{ y: [0, -1.6, 0, -1.1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
                >
                  <TempoSvg autoSpin headlights className="h-auto w-32 sm:w-44" />
                </motion.div>
              </div>

              {/* Asphalt Surface + Live Glowing Gold Trail Behind Tempo */}
              <div className="absolute inset-x-0 bottom-0 h-12 border-t border-white/15 bg-gradient-to-b from-[#171411] to-[#0B0907]">
                {/* Gold Progress Route Trail */}
                <div
                  className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#F3DFB3] shadow-[0_0_14px_rgba(212,175,106,0.9)]"
                  style={{ width: `calc(8% + ${progress * 78}%)` }}
                />

                {/* Streaming Dashed Highway Centerline */}
                <motion.div
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ repeat: Infinity, duration: 1.25, ease: 'linear' }}
                  className="mt-5 flex w-[200%] items-center gap-9"
                >
                  {[...Array(42)].map((_, i) => (
                    <span
                      key={i}
                      className="h-[2.5px] w-11 shrink-0 rounded-full bg-[#D4AF6A]/60"
                    />
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Aligned Milestone Track Below Highway */}
            <div className="mx-auto mt-5 grid w-full max-w-4xl grid-cols-5 px-4 text-center sm:px-8">
              {milestones.map((m, i) => {
                const reached = i <= stopIdx;
                return (
                  <div key={m.name} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`h-2 w-2 rounded-full transition duration-300 ${
                        reached
                          ? 'scale-110 bg-[#D4AF6A] shadow-[0_0_12px_rgba(212,175,106,0.95)]'
                          : 'bg-white/20'
                      }`}
                    />
                    <span
                      className={`text-[9px] font-semibold tracking-[0.16em] uppercase transition duration-300 sm:text-[10px] ${
                        reached ? 'text-[#F3DFB3]' : 'text-[#665E53]'
                      }`}
                    >
                      {m.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 text-center text-[10px] tracking-[0.24em] text-[#7A7064] uppercase">
              {t.preloaderSkip}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
