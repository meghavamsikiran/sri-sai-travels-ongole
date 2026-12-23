import { memo, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { COPY, type Lang } from '../data/translations';

export const JourneyTimeline = memo(function JourneyTimeline({ lang }: { lang: Lang }) {
  const t = COPY[lang].timeline;
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(420);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setLineHeight(Math.max(120, containerRef.current.clientHeight - 16));
      }
    };
    measure();
    const ro =
      typeof ResizeObserver !== 'undefined' && containerRef.current
        ? new ResizeObserver(measure)
        : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    document.fonts?.ready?.then(measure).catch(() => undefined);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [lang]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 1000 : 110,
    damping: prefersReducedMotion ? 100 : 26,
    restDelta: 0.001,
  });

  const progressValue = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const markerY = useTransform(progressValue, [0, 1], [0, lineHeight]);

  return (
    <section className="relative bg-[#140F0D] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Left Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#E28F6E]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#E28F6E] uppercase">
                  {t.eyebrow}
                </span>
              </div>
              <h2 className="font-display mt-5 text-4xl leading-[1.08] font-medium text-[#FAF3EC] sm:text-5xl">
                {t.titleStart} <em className="text-[#E28F6E] italic">{t.titleAccent}</em>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A6978C] sm:text-[15px]">
                {t.desc}
              </p>

              {/* Micro Route Badge */}
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#E28F6E]/25 bg-white/[0.03] px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#DDD0C5] uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                <span>{t.badge}</span>
              </div>
            </div>
          </div>

          {/* Scroll-Driven Highway Line & Steps */}
          <div ref={containerRef} className="relative pl-10 sm:pl-14 lg:col-span-7">
            {/* Base dashed highway track */}
            <div className="absolute top-2 bottom-2 left-[11px] w-[1px] border-l border-dashed border-white/15 sm:left-[15px]" />

            {/* Live animated gold route fill (GPU scaleY) */}
            <motion.div
              style={{ scaleY: progressValue }}
              className="gpu-layer absolute top-2 bottom-2 left-[11px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#B54524] via-[#E28F6E] to-[#F4C9B6] sm:left-[15px]"
            />

            {/* Gliding highway marker beacon (GPU translateY) */}
            <motion.div
              style={{ y: markerY }}
              className="gpu-layer pointer-events-none absolute top-2 left-[6px] z-10 h-3 w-3 rounded-full border border-[#140F0D] bg-[#F4C9B6] shadow-[0_0_20px_rgba(226,143,110,0.95)] sm:left-[10px]"
            />

            <div className="space-y-12 sm:space-y-16">
              {t.steps.map((step, i) => {
                const num = String(i + 1).padStart(2, '0');
                return (
                  <motion.div
                    key={num}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative border-b border-white/[0.08] pb-10 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display tabular-nums text-3xl font-medium text-[#E28F6E] sm:text-4xl">
                        {num}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-[#FAF3EC] transition group-hover:text-[#F4C9B6] sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-3 pl-11 text-sm leading-relaxed text-[#A6978C] sm:pl-14 sm:text-[15px]">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
