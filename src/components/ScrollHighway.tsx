import { memo, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { COPY, type Lang } from '../data/translations';

const STOP_META = [
  { km: '0 KM', img: '/images/cta-highway.webp' },
  { km: '215 KM', img: '/images/dest-srisailam.webp' },
  { km: '335 KM', img: '/images/dest-tirupati.webp' },
  { km: '485 KM', img: '/images/dest-vijayawada.webp' },
  { km: '1,200+ KM', img: '/images/dest-arunachalam.webp' },
];

/**
 * Photorealistic Scroll-Driven Cinematic Highway:
 * Replaces vector silhouettes with the actual Apple-Vision-cutout Sri Sai Travels
 * Force Tempo Traveller (AP16TQ1010) cruising through crossfading real photography
 * of Ongole → Srisailam → Tirupati → Vijayawada → Arunachalam / All-India.
 *
 * 100% GPU-composited (transform + opacity only, zero backdrop-blur, zero scroll flicker).
 */
export const ScrollHighway = memo(function ScrollHighway({ lang }: { lang: Lang }) {
  const prefersReducedMotion = useReducedMotion();
  const t = COPY[lang].highway;
  const stops = t.stops.map((name, i) => ({
    name,
    km: STOP_META[i]?.km ?? '',
    img: STOP_META[i]?.img ?? '/images/cta-highway.webp',
  }));

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const kmRef = useRef<HTMLSpanElement>(null);
  const stopIdxRef = useRef(0);
  const [vanTravelX, setVanTravelX] = useState(420);
  const [activeStop, setActiveStop] = useState(0);

  useEffect(() => {
    const measure = () => {
      const stageW = stageRef.current?.clientWidth ?? window.innerWidth;
      const vanW = window.innerWidth < 640 ? 235 : 390;
      setVanTravelX(Math.max(60, stageW - vanW - 56));
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 15%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 28,
    restDelta: 0.001,
  });

  // Natural heading of real 3/4 Tempo cutout faces LEFT -> glides cleanly forward into the destination horizon
  const vanX = useTransform(
    smooth,
    [0, 1],
    prefersReducedMotion ? [vanTravelX * 0.5, vanTravelX * 0.5] : [vanTravelX, 24]
  );
  const vanScale = useTransform(
    smooth,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.03, 0.99, 0.94]
  );
  const bgScale = useTransform(
    smooth,
    [0, 1],
    prefersReducedMotion ? [1.04, 1.04] : [1.1, 1.02]
  );
  const bgDriftX = useTransform(
    smooth,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-24, 18]
  );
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

  const scrollToMilestone = (stopIndex: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    const vh = window.innerHeight;
    // Matches useScroll offset: ['start 85%', 'end 15%']
    const startY = absTop - vh * 0.85;
    const endY = absTop + rect.height - vh * 0.15;
    const ratio = stops.length > 1 ? stopIndex / (stops.length - 1) : 0;
    const targetY = startY + ratio * (endY - startY);
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  };

  return (
    <section
      ref={trackRef}
      className="relative overflow-hidden border-y border-[#D4AF6A]/20 bg-[#0B0A08] py-16 sm:py-20"
    >
      {/* Top editorial bar with live brass odometer */}
      <div className="mx-auto mb-8 flex w-full flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-12 xl:px-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4AF6A]" />
            <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D4AF6A] uppercase">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="font-display mt-3 text-3xl font-medium text-[#F6F2EB] sm:text-4xl lg:text-5xl">
            {t.titleStart} <em className="text-[#D4AF6A] italic">{t.titleAccent}</em>
          </h2>
        </div>

        {/* Precision brass digital odometer */}
        <div className="flex items-center gap-5 rounded-2xl border border-[#D4AF6A]/35 bg-[#12100C] px-5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
          <div>
            <div className="text-[9px] font-semibold tracking-[0.22em] text-[#9E9589] uppercase">
              {t.approaching}
            </div>
            <div className="min-w-[92px] text-sm font-semibold text-[#F3DFB3]">
              {stops[activeStop].name}
            </div>
          </div>
          <div className="h-7 w-[1px] bg-white/10" />
          <div className="min-w-[96px] text-right">
            <div className="text-[9px] font-semibold tracking-[0.22em] text-[#9E9589] uppercase">
              {t.odometer}
            </div>
            <div className="font-display tabular-nums text-2xl font-semibold text-white">
              <span ref={kmRef}>0</span> <span className="text-xs text-[#D4AF6A]">KM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Photorealistic Cinema Stage */}
      <div
        ref={stageRef}
        className="relative h-[300px] w-full overflow-hidden border-y border-white/10 bg-[#0B0A08] sm:h-[400px] lg:h-[450px]"
      >
        {/* Crossfading Real Destination Photography Layers */}
        {stops.map((stop, i) => (
          <motion.div
            key={stop.img}
            animate={{ opacity: activeStop === i ? 1 : 0 }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
            style={{ scale: bgScale, x: bgDriftX }}
            className="gpu-layer pointer-events-none absolute inset-0"
          >
            <img
              src={stop.img}
              alt={stop.name}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        ))}

        {/* Cinematic Atmosphere & Vignette Masks */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/25 to-[#0B0A08]/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0A08]/45 via-transparent to-[#0B0A08]/45" />

        {/* Floating Live Destination Caption inside Cinema Frame */}
        <div className="pointer-events-none absolute top-5 left-5 z-20 flex items-center gap-2.5 rounded-full border border-[#D4AF6A]/45 bg-[#0B0A08]/80 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#F3DFB3] uppercase sm:top-6 sm:left-8">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF6A] shadow-[0_0_8px_rgba(212,175,106,0.95)]" />
          <span>{stops[activeStop].name}</span>
          <span className="text-white/30">·</span>
          <span className="tabular-nums text-[#D4AF6A]">{stops[activeStop].km}</span>
        </div>

        {/* Realistic Tarmac Road Strip anchored below tyres */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(14,12,10,0)_0%,rgba(14,12,10,0.88)_36%,#0D0B09_100%)] sm:h-24">
          <div className="absolute inset-x-0 bottom-7 flex items-center justify-around gap-4 px-2 opacity-40">
            {[...Array(16)].map((_, i) => (
              <span key={i} className="h-[2px] w-8 rounded-full bg-[#E5DAC8] sm:w-12" />
            ))}
          </div>
          {/* Live gold progress hairline along road front edge */}
          <motion.div
            style={{ scaleX: roadScaleX }}
            className="gpu-layer absolute right-0 bottom-0 left-0 h-[2.5px] origin-left bg-gradient-to-r from-[#8C6D34] via-[#D4AF6A] to-[#FFF0C4]"
          />
        </div>

        {/* REAL Apple-Vision-Cutout Sri Sai Travels Force Tempo Traveller (AP16TQ1010) */}
        <motion.div
          style={{ x: vanX, scale: vanScale }}
          className="gpu-layer pointer-events-none absolute bottom-5 left-0 z-20 origin-bottom sm:bottom-6"
        >
          {/* Soft realistic warm headlight glow projecting left ahead of the grille */}
          <div className="pointer-events-none absolute bottom-[22%] -left-24 h-24 w-40 rounded-full bg-[radial-gradient(ellipse_at_right,rgba(255,232,168,0.42),rgba(212,175,106,0.14)_45%,transparent_72%)] sm:-left-36 sm:h-32 sm:w-56" />

          {/* Subtle red tail-light spill behind the rear lamp */}
          <div className="pointer-events-none absolute right-2 bottom-[28%] h-14 w-16 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.38),transparent_70%)] sm:h-16 sm:w-20" />

          {/* Realistic ground contact shadow under rubber tires */}
          <div className="pointer-events-none absolute right-2 -bottom-2 left-2 h-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.55)_52%,transparent_78%)] sm:h-7" />

          <img
            src="/images/tempo-cutout.webp"
            alt="Sri Sai Travels real Force Tempo Traveller AP16TQ1010"
            className="relative h-auto w-[235px] select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)] sm:w-[360px] lg:w-[400px]"
            draggable={false}
          />
        </motion.div>
      </div>

      {/* Interactive Jumpable Milestone Track Below Stage */}
      <div className="mx-auto mt-6 grid w-full grid-cols-5 px-3 text-center sm:px-8 lg:px-12 xl:px-16">
        {stops.map((stop, i) => {
          const reached = i <= activeStop;
          return (
            <button
              key={stop.name}
              type="button"
              onClick={() => scrollToMilestone(i)}
              aria-label={`Jump to ${stop.name}`}
              className="group flex cursor-pointer flex-col items-center gap-1.5"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full transition duration-300 ${
                  reached
                    ? 'scale-110 bg-[#D4AF6A] shadow-[0_0_12px_rgba(212,175,106,0.95)]'
                    : 'bg-white/20 group-hover:bg-white/45'
                }`}
              />
              <span
                className={`text-[10px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 sm:text-[11px] ${
                  reached ? 'text-[#F6F2EB]' : 'text-[#6D655A] group-hover:text-[#B5AB9C]'
                }`}
              >
                {stop.name}
              </span>
              <span className="hidden text-[10px] text-[#8A8073] tabular-nums sm:inline">
                {stop.km}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
});
