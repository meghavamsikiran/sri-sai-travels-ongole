import { motion, type MotionValue } from 'framer-motion';

interface LuxuryTempoRigProps {
  /** Real wheel rotation angle in degrees (scroll-coupled or time-coupled) */
  wheelRotate: MotionValue<number> | number;
  /** Optional subtle suspension pitch tilt in degrees */
  pitch?: MotionValue<number> | number;
  /** Width class, e.g. 'w-[96px] sm:w-[176px]' */
  className?: string;
}

/**
 * Photorealistic Force Tempo Traveller (12/14-Seater High-Roof AC Coach)
 * Clean Apple-Vision studio cutout of our 90° orthographic side-profile photo
 * with sub-pixel calibrated rotating real steel wheel hubcaps, natural dipped
 * automotive headlight illumination (no hard polygon cone edges!), subtle
 * road-surface light pools, and feather-soft ruby tail-light glow.
 */
export function LuxuryTempoRig({
  wheelRotate,
  pitch = 0,
  className = 'w-[96px] sm:w-[176px]',
}: LuxuryTempoRigProps) {
  return (
    <motion.div
      style={{ rotate: pitch }}
      className={`gpu-layer relative origin-[55%_86%] select-none ${className}`}
    >
      {/* Natural soft dipped headlight atmosphere (feathered radial gradients — ZERO hard polygon edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[63%] left-[93%] h-[42px] w-[72px] sm:h-[64px] sm:w-[136px]"
        style={{
          background:
            'radial-gradient(ellipse 100% 56% at 8% 48%, rgba(255,244,205,0.42) 0%, rgba(235,198,125,0.18) 32%, rgba(212,175,106,0.05) 60%, rgba(212,175,106,0) 78%)',
          transform: 'translateY(-44%) rotate(7deg)',
          transformOrigin: 'left center',
        }}
      />

      {/* Realistic warm light pool cast DOWN onto the dark asphalt road ahead of the front tire */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-3px] left-[90%] h-[10px] w-[62px] sm:h-[14px] sm:w-[122px]"
        style={{
          background:
            'radial-gradient(ellipse 92% 95% at 14% 65%, rgba(255,242,198,0.48) 0%, rgba(212,175,106,0.18) 42%, rgba(212,175,106,0) 78%)',
        }}
      />

      {/* Subtle warm headlamp bulb core right on the real headlight glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[62%] left-[98.2%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 sm:h-4 sm:w-4"
        style={{
          background:
            'radial-gradient(circle, rgba(255,253,242,0.92) 0%, rgba(255,226,158,0.42) 42%, rgba(255,212,130,0) 72%)',
        }}
      />

      {/* Feather-soft LED ruby tail-light glow strictly on the rear lamp (ZERO outer oval clipping!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[55.5%] left-[5.5%] h-4 w-4 -translate-x-1/2 -translate-y-1/2 sm:h-6 sm:w-6"
        style={{
          background:
            'radial-gradient(circle, rgba(255,110,95,0.55) 0%, rgba(220,38,38,0.2) 40%, rgba(220,38,38,0) 70%)',
        }}
      />
      {/* Faint ruby reflection kissing the tarmac just behind the rear bumper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-2px] left-[-6%] h-[7px] w-[26px] sm:h-[9px] sm:w-[42px]"
        style={{
          background:
            'radial-gradient(ellipse 90% 90% at 75% 60%, rgba(220,38,38,0.28) 0%, rgba(220,38,38,0) 74%)',
        }}
      />

      {/* Two individual grounded rubber-tire contact shadows (no flat bar hovering between axles) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-2px] left-[14%] h-[5px] w-[23%] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-2px] left-[74%] h-[5px] w-[23%] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 80%)',
        }}
      />

      {/* Real photorealistic 90° orthographic Force Tempo Traveller cutout */}
      <div className="relative z-10 aspect-[680/326] w-full">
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
