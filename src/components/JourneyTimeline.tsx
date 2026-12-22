import { memo, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { JOURNEY_STEPS } from '../data/siteData';

export const JourneyTimeline = memo(function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(420);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setLineHeight(Math.max(120, containerRef.current.clientHeight - 16));
      }
    };
    measure();
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Pure GPU transform (y pixels) instead of layout-thrashing CSS `top: %`
  const markerY = useTransform(smoothProgress, [0, 1], [0, lineHeight]);

  return (
    <section className="relative bg-[#0E0D0A] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Left Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D4AF6A]" />
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#D4AF6A] uppercase">
                  The Road Ahead
                </span>
              </div>
              <h2 className="font-display mt-5 text-4xl leading-[1.08] font-medium text-[#F6F2EB] sm:text-5xl">
                Every Mile Planned With <em className="text-[#D4AF6A] italic">Quiet Care.</em>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#A69C8E] sm:text-[15px]">
                From your first phone call in Ongole to stepping back home after darshan or an All-India family tour, every detail is handled personally.
              </p>

              {/* Micro Route Badge */}
              <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#D4AF6A]/25 bg-white/[0.03] px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#D8CFBF] uppercase">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                <span>24/7 Dispatch · Instant Confirmation</span>
              </div>
            </div>
          </div>

          {/* Scroll-Driven Highway Line & Steps */}
          <div ref={containerRef} className="relative pl-10 sm:pl-14 lg:col-span-7">
            {/* Base dashed highway track */}
            <div className="absolute top-2 bottom-2 left-[11px] w-[1px] border-l border-dashed border-white/15 sm:left-[15px]" />

            {/* Live animated gold route fill (GPU scaleY) */}
            <motion.div
              style={{ scaleY: smoothProgress }}
              className="gpu-layer absolute top-2 bottom-2 left-[11px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#8C6D34] via-[#D4AF6A] to-[#F3DFB3] sm:left-[15px]"
            />

            {/* Gliding highway marker beacon (GPU translateY) */}
            <motion.div
              style={{ y: markerY }}
              className="gpu-layer pointer-events-none absolute top-2 left-[6px] z-10 h-3 w-3 rounded-full border border-[#0E0D0A] bg-[#F3DFB3] shadow-[0_0_20px_rgba(212,175,106,0.95)] sm:left-[10px]"
            />

            <div className="space-y-12 sm:space-y-16">
              {JOURNEY_STEPS.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.48, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative border-b border-white/[0.08] pb-10 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display tabular-nums text-3xl font-medium text-[#D4AF6A] sm:text-4xl">
                      {step.num}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-[#F6F2EB] transition group-hover:text-[#F3DFB3] sm:text-xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 pl-11 text-sm leading-relaxed text-[#A69C8E] sm:pl-14 sm:text-[15px]">
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
