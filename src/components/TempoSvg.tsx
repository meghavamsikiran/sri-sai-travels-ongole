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
 * Precision side-profile Indian Force Tempo Traveller (high-roof tourist coach)
 * with cream cabin windows, brass TRAVELLER accent stripe, spare wheel,
 * rotating alloy wheel spokes, glowing headlamps & subtle tail lights.
 */
export function TempoSvg({
  wheelRotate,
  autoSpin = false,
  headlights = true,
  className = 'w-44 h-auto',
}: TempoSvgProps) {
  return (
    <svg
      viewBox="0 0 280 112"
      className={className}
      fill="none"
      aria-label="Sri Sai Travels Force Tempo Traveller"
    >
      <defs>
        <linearGradient id="tempoBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDFBF7" />
          <stop offset="55%" stopColor="#EFE9DE" />
          <stop offset="100%" stopColor="#D7CEBE" />
        </linearGradient>
        <linearGradient id="tempoGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A1815" />
          <stop offset="100%" stopColor="#352B1E" />
        </linearGradient>
        <linearGradient id="cabinGlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D4AF6A" stopOpacity="0.42" />
          <stop offset="50%" stopColor="#F3DFB3" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#D4AF6A" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="headBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFE6A8" stopOpacity="0.52" />
          <stop offset="45%" stopColor="#D4AF6A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#D4AF6A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tailGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FF4B3A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FF4B3A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Headlight Volumetric Beam (strictly contained inside viewBox to avoid tile re-rasterization) */}
      {headlights && (
        <g className="pointer-events-none">
          <polygon points="236,68 278,56 278,90 236,79" fill="url(#headBeam)" />
          <ellipse cx="238" cy="73" rx="6" ry="5" fill="#FFF3C8" opacity="0.95" />
        </g>
      )}

      {/* Soft Chassis Ground Shadow */}
      <ellipse cx="122" cy="100" rx="108" ry="6" fill="rgba(0,0,0,0.58)" />

      {/* Rear Tail-Light Ambient Glow */}
      <circle cx="14" cy="72" r="10" fill="url(#tailGlow)" opacity="0.65" />

      {/* Rear Spare Wheel Mount */}
      <rect x="8" y="54" width="10" height="32" rx="4" fill="#2A2621" stroke="#5E564C" strokeWidth="1" />
      <rect x="11" y="58" width="4" height="24" rx="1.5" fill="#D4AF6A" opacity="0.65" />

      {/* Roof Luggage / AC Pod Contour */}
      <path
        d="M28 24 C28 16 36 13 46 13 L158 13 C168 13 176 17 180 23 L186 30 L28 30 Z"
        fill="url(#tempoBody)"
        stroke="#C9C0B0"
        strokeWidth="0.8"
      />
      {/* Roof AC Vent Line */}
      <rect x="52" y="18" width="96" height="4" rx="2" fill="#B8AF9F" opacity="0.55" />

      {/* Main Force Traveller Body Silhouette */}
      <path
        d="M18 32 C18 28 22 26 28 26 L184 26 C192 26 198 30 202 36 L214 54 L232 58 C236 59 238 63 238 68 L238 83 C238 87 235 89 231 89 L22 89 C19 89 18 86 18 83 Z"
        fill="url(#tempoBody)"
        stroke="#CFC6B7"
        strokeWidth="0.9"
      />

      {/* Signature Rear-to-Front Lower Skirt & Bumper */}
      <path
        d="M18 82 L238 82 L238 85 C238 88 235 90 230 90 L23 90 C19 90 18 87 18 84 Z"
        fill="#24201B"
      />
      {/* Front & Rear Yellow Commercial Bumper Trim */}
      <rect x="228" y="83" width="11" height="4" rx="1" fill="#D4AF6A" />
      <rect x="17" y="82" width="6" height="4" rx="1" fill="#D4AF6A" />

      {/* Rear Window (left) */}
      <rect x="26" y="34" width="38" height="22" rx="3" fill="url(#tempoGlass)" />
      <rect x="26" y="34" width="38" height="22" rx="3" fill="url(#cabinGlow)" opacity="0.65" />
      {/* Pleated Curtains Subtle Accent */}
      <path d="M32 34v22M40 34v22M52 34v22" stroke="#F3DFB3" strokeOpacity="0.24" strokeWidth="1.2" />

      {/* Long Panoramic Passenger Window */}
      <rect x="70" y="34" width="66" height="22" rx="3" fill="url(#tempoGlass)" />
      <rect x="70" y="34" width="66" height="22" rx="3" fill="url(#cabinGlow)" opacity="0.72" />
      <path d="M84 34v22M103 34v22M122 34v22" stroke="#F3DFB3" strokeOpacity="0.22" strokeWidth="1.2" />

      {/* Mid Side Window */}
      <rect x="142" y="34" width="30" height="22" rx="3" fill="url(#tempoGlass)" />
      <rect x="142" y="34" width="30" height="22" rx="3" fill="url(#cabinGlow)" opacity="0.58" />

      {/* Front Driver Door Window & Slanted Windshield */}
      <path
        d="M178 34 L196 34 C199 34 201 36 203 39 L211 54 C211 55 210 56 208 56 L178 56 Z"
        fill="url(#tempoGlass)"
      />
      <path
        d="M180 36 L195 36 L207 54 L180 54 Z"
        fill="#D4AF6A"
        opacity="0.16"
      />
      {/* Red-Gold Side Mirror */}
      <rect x="206" y="42" width="4" height="12" rx="1.5" fill="#1E5D8E" />

      {/* Iconic Side Window Guard Bar */}
      <line x1="25" y1="53" x2="173" y2="53" stroke="#1E1B18" strokeWidth="1.4" opacity="0.7" />
      <line x1="25" y1="50" x2="173" y2="50" stroke="#1E1B18" strokeWidth="0.9" opacity="0.5" />

      {/* Authentic Blue-and-Brass Side Decal Graphic */}
      <path
        d="M36 66 L154 66 L166 60 L150 60 L142 64 L44 64 Z"
        fill="#1E568A"
        opacity="0.88"
      />
      <path
        d="M52 70 L138 70 L146 67 L58 67 Z"
        fill="#D4AF6A"
        opacity="0.9"
      />
      {/* Micro Brand Label */}
      <text
        x="68"
        y="63"
        fill="#181512"
        fontSize="6"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        SRI SAI TRAVELS
      </text>

      {/* Door Handle & Side Indicator */}
      <rect x="176" y="62" width="7" height="2" rx="1" fill="#2A2621" />
      <rect x="215" y="68" width="5" height="2.5" rx="1" fill="#F59E0B" />

      {/* Red Rear Tail Lamp */}
      <rect x="17" y="66" width="4" height="11" rx="1.5" fill="#EF4444" />

      {/* Warm Headlight Lens */}
      <path d="M233 65 L238 66 L238 76 L232 76 Z" fill="#FFF2C2" />

      {/* Wheel Arches */}
      <path d="M40 89 A21 21 0 0 1 82 89" fill="#13110E" />
      <path d="M168 89 A21 21 0 0 1 210 89" fill="#13110E" />

      {/* Rear Wheel */}
      <g transform="translate(61, 88)">
        <motion.g
          style={wheelRotate ? { rotate: wheelRotate } : undefined}
          animate={autoSpin ? { rotate: 360 } : undefined}
          transition={autoSpin ? { repeat: Infinity, duration: 0.72, ease: 'linear' } : undefined}
        >
          <circle r="15" fill="#1B1917" stroke="#0C0B0A" strokeWidth="2" />
          <circle r="9.5" fill="#CFC7BA" />
          <circle r="4" fill="#3B352E" />
          <path d="M-9.5 0h19M0 -9.5v19M-6.7 -6.7l13.4 13.4M6.7 -6.7l-13.4 13.4" stroke="#5A5248" strokeWidth="1.4" />
        </motion.g>
      </g>

      {/* Front Wheel */}
      <g transform="translate(189, 88)">
        <motion.g
          style={wheelRotate ? { rotate: wheelRotate } : undefined}
          animate={autoSpin ? { rotate: 360 } : undefined}
          transition={autoSpin ? { repeat: Infinity, duration: 0.72, ease: 'linear' } : undefined}
        >
          <circle r="15" fill="#1B1917" stroke="#0C0B0A" strokeWidth="2" />
          <circle r="9.5" fill="#CFC7BA" />
          <circle r="4" fill="#3B352E" />
          <path d="M-9.5 0h19M0 -9.5v19M-6.7 -6.7l13.4 13.4M6.7 -6.7l-13.4 13.4" stroke="#5A5248" strokeWidth="1.4" />
        </motion.g>
      </g>
    </svg>
  );
}

