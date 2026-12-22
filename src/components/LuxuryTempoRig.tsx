import { motion, type MotionValue } from 'framer-motion';

interface LuxuryTempoRigProps {
  /** Real wheel rotation angle in degrees (scroll-coupled or time-coupled) */
  wheelRotate: MotionValue<number> | number;
  /** Optional subtle suspension pitch tilt in degrees */
  pitch?: MotionValue<number> | number;
  /** Width class, e.g. 'w-[140px] sm:w-[192px]' */
  className?: string;
}

/**
 * Photorealistic Force Tempo Traveller (12/14-Seater High-Roof AC Coach)
 * Built from a clean Apple-Vision studio cutout of our 90-degree orthographic
 * side-profile photograph, overlaid with calibrated rotating real steel wheel
 * hubcaps, warm LED headlight cone, and ruby rear tail-light glow.
 *
 * Total image payload: 41.6 KB (34 KB body + 4.1 KB rear wheel + 3.5 KB front wheel).
 * Zero cartoon SVGs. 100% GPU-composited (transform + opacity only).
 */
export function LuxuryTempoRig({
  wheelRotate,
  pitch = 0,
  className = 'w-[140px] sm:w-[192px]',
}: LuxuryTempoRigProps) {
  return (
    <motion.div
      style={{ rotate: pitch }}
      className={`gpu-layer relative origin-[55%_86%] select-none ${className}`}
    >
      {/* Volumetric warm LED headlight cone aligned to the real headlamp (right side) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[62%] left-[96%] h-[44px] w-[110px] -translate-y-1/2 sm:h-[62px] sm:w-[175px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,244,208,0.52) 0%, rgba(212,175,106,0.22) 34%, rgba(212,175,106,0.04) 72%, rgba(212,175,106,0) 100%)',
          clipPath: 'polygon(0% 34%, 100% 0%, 100% 100%, 0% 66%)',
        }}
      />
      {/* Warm headlamp lens flare hotspot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[61%] left-[97%] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,252,238,0.92)_0%,rgba(255,220,145,0.4)_45%,transparent_75%)] sm:h-5 sm:w-5"
      />

      {/* Ruby LED tail-light glow aligned behind the real rear lamp (left side) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] left-[5%] h-8 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.55)_0%,rgba(239,68,68,0.14)_48%,transparent_75%)] sm:h-10 sm:w-14"
      />

      {/* Grounded contact shadow hugging both rubber tires along the asphalt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] bottom-[-2px] left-[2%] h-[7px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.65)_58%,transparent_82%)]"
      />

      {/* Real photorealistic 90° orthographic Force Tempo Traveller cutout */}
      <div className="relative aspect-[680/326] w-full">
        <img
          src="/images/tempo-side-studio.webp"
          alt="Sri Sai Travels white Force Tempo Traveller"
          loading="eager"
          decoding="async"
          draggable={false}
          className="relative z-10 block h-full w-full object-contain"
        />

        {/* Real spinning Force rear steel wheel hubcap (sub-pixel calibrated: cx=25.65%, cy=86.79%) */}
        <motion.img
          src="/images/tempo-wheel-rear.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={{
            rotate: wheelRotate,
            left: '22.08%',
            top: '79.34%',
            width: '7.14%',
            height: '14.90%',
          }}
          className="gpu-layer pointer-events-none absolute z-20 rounded-full object-cover"
        />

        {/* Real spinning Force front steel wheel hubcap (sub-pixel calibrated: cx=85.44%, cy=86.57%) */}
        <motion.img
          src="/images/tempo-wheel-front.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          draggable={false}
          style={{
            rotate: wheelRotate,
            left: '81.82%',
            top: '79.01%',
            width: '7.25%',
            height: '15.12%',
          }}
          className="gpu-layer pointer-events-none absolute z-20 rounded-full object-cover"
        />
      </div>
    </motion.div>
  );
}
