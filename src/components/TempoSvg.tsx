import { motion, type MotionValue } from 'framer-motion';

interface TempoSvgProps {
  /** Optional scroll-linked rotation MotionValue (degrees) for wheels */
  wheelRotate?: MotionValue<number>;
  /** True when driving continuously (preloader / idle cruise) */
  autoSpin?: boolean;
  /** Subtle warm headlight cone intensity */
  headlights?: boolean;
  className?: string;
}

/**
 * High-detail automotive side-profile Indian Force Tempo Traveller (high-roof coach)
 * with 3D metallic body shading, tinted glass reflections, visible warm cabin headrests,
 * roof AC pod, alloy hubcaps with lug bolts, and dual-cone warm LED headlamps.
 */
export function TempoSvg({
  wheelRotate,
  autoSpin = false,
  headlights = true,
  className = 'w-48 h-auto',
}: TempoSvgProps) {
  return (
    <svg
      viewBox="0 0 300 120"
      className={className}
      fill="none"
      aria-label="Sri Sai Travels Force Tempo Traveller"
    >
      <defs>
        {/* 3D Metallic White Coachwork */}
        <linearGradient id="tempoBody3d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#F8F5EE" />
          <stop offset="68%" stopColor="#E6DFD2" />
          <stop offset="88%" stopColor="#C8BFB0" />
          <stop offset="100%" stopColor="#9E9484" />
        </linearGradient>

        {/* High-Roof Pod Shading */}
        <linearGradient id="tempoRoof3d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#EAE3D6" />
          <stop offset="100%" stopColor="#CFC6B7" />
        </linearGradient>

        {/* Tinted Automotive Glass + Sky Reflection */}
        <linearGradient id="tempoGlass3d" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#1D2228" />
          <stop offset="45%" stopColor="#121417" />
          <stop offset="100%" stopColor="#261E14" />
        </linearGradient>

        {/* Warm Interior Cabin Ambient Light */}
        <linearGradient id="cabinWarmth" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C99746" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#F3DFB3" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#C99746" stopOpacity="0.25" />
        </linearGradient>

        {/* Volumetric Dual-Cone Headlight */}
        <linearGradient id="headBeamOuter" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFE9B3" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#D4AF6A" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#D4AF6A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="headBeamInner" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF8E1" stopOpacity="0.78" />
          <stop offset="55%" stopColor="#FFE09A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFE09A" stopOpacity="0" />
        </linearGradient>

        {/* Road Reflection Under Chassis */}
        <linearGradient id="roadBounce" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.22" />
          <stop offset="35%" stopColor="#000000" stopOpacity="0.82" />
          <stop offset="78%" stopColor="#000000" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#F3DFB3" stopOpacity="0.4" />
        </linearGradient>

        <radialGradient id="tailGlow3d" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FF3B30" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="tireRubber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262320" />
          <stop offset="50%" stopColor="#141210" />
          <stop offset="100%" stopColor="#090807" />
        </linearGradient>

        <radialGradient id="alloyRim" cx="0.4" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="#F2EFEA" />
          <stop offset="60%" stopColor="#B8B0A4" />
          <stop offset="100%" stopColor="#6E665C" />
        </radialGradient>
      </defs>

      {/* Headlight Volumetric Beams (contained within 300x120 viewBox) */}
      {headlights && (
        <g className="pointer-events-none">
          <polygon points="246,72 299,50 299,98 246,84" fill="url(#headBeamOuter)" />
          <polygon points="246,75 299,62 299,88 246,81" fill="url(#headBeamInner)" />
          <ellipse cx="247" cy="77" rx="5.5" ry="4.5" fill="#FFF7D6" opacity="0.98" />
        </g>
      )}

      {/* Ground Shadow + Subtle Head/Tail Road Bounce */}
      <ellipse cx="140" cy="108" rx="124" ry="6.5" fill="url(#roadBounce)" />

      {/* Rear Tail-Light Ambient Glow */}
      <circle cx="17" cy="76" r="12" fill="url(#tailGlow3d)" opacity="0.7" />

      {/* Rear Spare Wheel & Cover */}
      <rect x="10" y="56" width="11" height="35" rx="4.5" fill="#23201C" stroke="#5E564C" strokeWidth="1" />
      <rect x="13" y="61" width="4.5" height="25" rx="2" fill="#D4AF6A" opacity="0.75" />

      {/* High-Roof AC Pod & Aerodynamic Contour */}
      <path
        d="M30 25 C30 16 38 12 49 12 L166 12 C177 12 185 16 190 23 L196 31 L30 31 Z"
        fill="url(#tempoRoof3d)"
        stroke="#BDB3A2"
        strokeWidth="0.9"
      />
      {/* Roof Highlight & AC Vent Louvers */}
      <line x1="46" y1="14.5" x2="165" y2="14.5" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.85" />
      <rect x="58" y="18" width="98" height="4.5" rx="2" fill="#9E9484" opacity="0.48" />
      <path d="M68 18v4.5M82 18v4.5M96 18v4.5M110 18v4.5M124 18v4.5M138 18v4.5" stroke="#6E6559" strokeWidth="0.8" />

      {/* Main Force Traveller Body */}
      <path
        d="M21 33 C21 29 25 27 31 27 L193 27 C201 27 207 31 212 37 L225 56 L242 60 C246 61 248 65 248 70 L248 88 C248 92 245 94 241 94 L25 94 C22 94 21 91 21 88 Z"
        fill="url(#tempoBody3d)"
        stroke="#B9AF9E"
        strokeWidth="0.9"
      />

      {/* Subtle Shoulder Crease & Specular Highlight */}
      <line x1="25" y1="60" x2="220" y2="60" stroke="#FFFFFF" strokeWidth="1" opacity="0.7" />
      <line x1="25" y1="61.2" x2="220" y2="61.2" stroke="#B5AA98" strokeWidth="0.7" opacity="0.65" />

      {/* Lower Body Skirt & Front/Rear Commercial Bumpers */}
      <path
        d="M21 87 L248 87 L248 90 C248 93 245 95 240 95 L26 95 C22 95 21 92 21 89 Z"
        fill="#231F1B"
      />
      <rect x="236" y="88" width="13" height="4.5" rx="1.2" fill="#D4AF6A" />
      <rect x="20" y="87" width="7" height="4.5" rx="1.2" fill="#D4AF6A" />

      {/* Rear Passenger Window + Seat Headrest Silhouette */}
      <rect x="29" y="35" width="40" height="23" rx="3" fill="url(#tempoGlass3d)" />
      <rect x="29" y="35" width="40" height="23" rx="3" fill="url(#cabinWarmth)" opacity="0.75" />
      <rect x="34" y="42" width="8" height="12" rx="2.5" fill="#4A2E1B" opacity="0.7" />
      <rect x="52" y="42" width="8" height="12" rx="2.5" fill="#4A2E1B" opacity="0.7" />
      <path d="M31 35v23M47 35v23M66 35v23" stroke="#F3DFB3" strokeOpacity="0.22" strokeWidth="1.2" />

      {/* Long Panoramic Passenger Window + Leatherette Headrests */}
      <rect x="74" y="35" width="70" height="23" rx="3" fill="url(#tempoGlass3d)" />
      <rect x="74" y="35" width="70" height="23" rx="3" fill="url(#cabinWarmth)" opacity="0.82" />
      <rect x="81" y="42" width="8" height="12" rx="2.5" fill="#4A2E1B" opacity="0.7" />
      <rect x="102" y="42" width="8" height="12" rx="2.5" fill="#4A2E1B" opacity="0.7" />
      <rect x="124" y="42" width="8" height="12" rx="2.5" fill="#4A2E1B" opacity="0.7" />
      <path d="M77 35v23M96 35v23M118 35v23M139 35v23" stroke="#F3DFB3" strokeOpacity="0.2" strokeWidth="1.2" />

      {/* Diagonal Glass Specular Reflection */}
      <path d="M84 36 L98 36 L86 57 L76 57 Z" fill="#FFFFFF" opacity="0.09" />
      <path d="M122 36 L132 36 L120 57 L112 57 Z" fill="#FFFFFF" opacity="0.07" />

      {/* Mid Window */}
      <rect x="149" y="35" width="31" height="23" rx="3" fill="url(#tempoGlass3d)" />
      <rect x="149" y="35" width="31" height="23" rx="3" fill="url(#cabinWarmth)" opacity="0.65" />
      <rect x="157" y="42" width="8" height="12" rx="2.5" fill="#4A2E1B" opacity="0.65" />

      {/* Front Driver Cabin Glass & Slanted Windshield */}
      <path
        d="M186 35 L205 35 C208 35 210 37 212 40 L221 56 C221 57 220 58 218 58 L186 58 Z"
        fill="url(#tempoGlass3d)"
      />
      <path d="M196 36 L205 36 L217 56 L204 56 Z" fill="#FFFFFF" opacity="0.12" />
      {/* Side Mirror Arm + Blue Housing */}
      <path d="M214 45 L221 43 L221 56 L214 55" stroke="#2B2620" strokeWidth="1.3" />
      <rect x="218" y="43" width="5" height="13" rx="1.8" fill="#1E5D8E" stroke="#133A59" strokeWidth="0.6" />

      {/* Iconic Side Window Guard Rails */}
      <line x1="28" y1="54.5" x2="181" y2="54.5" stroke="#1C1916" strokeWidth="1.5" opacity="0.75" />
      <line x1="28" y1="51.2" x2="181" y2="51.2" stroke="#1C1916" strokeWidth="1" opacity="0.55" />

      {/* Signature Blue & Brass TRAVELLER Side Graphic */}
      <path d="M38 70 L162 70 L175 63 L158 63 L149 67.5 L46 67.5 Z" fill="#1C5387" opacity="0.92" />
      <path d="M55 74.5 L145 74.5 L154 71.2 L62 71.2 Z" fill="#D4AF6A" opacity="0.95" />
      <text
        x="71"
        y="66.5"
        fill="#181512"
        fontSize="6.4"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        SRI SAI TRAVELS
      </text>

      {/* Door Seam, Handle & Amber Indicator */}
      <path d="M183 34 L183 87" stroke="#A69C8E" strokeWidth="0.8" opacity="0.65" />
      <rect x="186" y="66" width="7.5" height="2.2" rx="1" fill="#2A2621" />
      <rect x="225" y="72" width="5.5" height="2.8" rx="1" fill="#F59E0B" />
      <circle cx="243" cy="84" r="2.2" fill="#FFF2C2" opacity="0.85" />

      {/* Rear Tail Lamp + Front Headlamp Housing */}
      <rect x="20" y="69" width="4.5" height="12" rx="1.5" fill="#EF4444" />
      <path d="M242 68 L248 69.5 L248 81 L241 81 Z" fill="#FFF4CC" stroke="#D4AF6A" strokeWidth="0.6" />

      {/* Deep Wheel Arches */}
      <path d="M43 94 A22 22 0 0 1 87 94" fill="#0E0C0A" />
      <path d="M176 94 A22 22 0 0 1 220 94" fill="#0E0C0A" />

      {/* Rear Alloy Wheel */}
      <g transform="translate(65, 94)">
        <motion.g
          style={wheelRotate ? { rotate: wheelRotate } : undefined}
          animate={autoSpin ? { rotate: 360 } : undefined}
          transition={autoSpin ? { repeat: Infinity, duration: 0.72, ease: 'linear' } : undefined}
        >
          <circle r="16" fill="url(#tireRubber)" stroke="#090807" strokeWidth="1.5" />
          <circle r="10.2" fill="url(#alloyRim)" />
          <circle r="4.2" fill="#2B2620" />
          <path d="M-10 0h20M0 -10v20M-7 -7l14 14M7 -7l-14 14" stroke="#5E564C" strokeWidth="1.5" />
          <circle cx="0" cy="-6.5" r="0.9" fill="#181512" />
          <circle cx="6.2" cy="-2" r="0.9" fill="#181512" />
          <circle cx="3.8" cy="5.3" r="0.9" fill="#181512" />
          <circle cx="-3.8" cy="5.3" r="0.9" fill="#181512" />
          <circle cx="-6.2" cy="-2" r="0.9" fill="#181512" />
        </motion.g>
      </g>

      {/* Front Alloy Wheel */}
      <g transform="translate(198, 94)">
        <motion.g
          style={wheelRotate ? { rotate: wheelRotate } : undefined}
          animate={autoSpin ? { rotate: 360 } : undefined}
          transition={autoSpin ? { repeat: Infinity, duration: 0.72, ease: 'linear' } : undefined}
        >
          <circle r="16" fill="url(#tireRubber)" stroke="#090807" strokeWidth="1.5" />
          <circle r="10.2" fill="url(#alloyRim)" />
          <circle r="4.2" fill="#2B2620" />
          <path d="M-10 0h20M0 -10v20M-7 -7l14 14M7 -7l-14 14" stroke="#5E564C" strokeWidth="1.5" />
          <circle cx="0" cy="-6.5" r="0.9" fill="#181512" />
          <circle cx="6.2" cy="-2" r="0.9" fill="#181512" />
          <circle cx="3.8" cy="5.3" r="0.9" fill="#181512" />
          <circle cx="-3.8" cy="5.3" r="0.9" fill="#181512" />
          <circle cx="-6.2" cy="-2" r="0.9" fill="#181512" />
        </motion.g>
      </g>
    </svg>
  );
}
