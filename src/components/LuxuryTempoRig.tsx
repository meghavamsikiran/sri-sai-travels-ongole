import { motion, type MotionValue } from 'framer-motion';

interface LuxuryTempoRigProps {
  /** Wheel rotation angle in degrees (scroll-coupled or time-coupled) */
  wheelRotate: MotionValue<number> | number;
  /** Optional subtle pitch tilt in degrees (velocity-reactive acceleration/brake) */
  pitch?: MotionValue<number> | number;
  /** Width class, e.g. 'w-[126px] sm:w-[156px]' */
  className?: string;
}

const SPOKE_ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * Precision Automotive Side-Profile Force Traveller (12/14-Seater AC High-Roof Coach).
 * Metallic pearl-champagne shading, smoked panoramic glasshouse, sculpted wheel arches,
 * rotating 6-spoke alloy rims, warm LED headlight beam, and ruby tail-light spill.
 *
 * Facing RIGHT (forward along the left-to-right progress highway).
 */
export function LuxuryTempoRig({
  wheelRotate,
  pitch = 0,
  className = 'w-[118px] sm:w-[154px]',
}: LuxuryTempoRigProps) {
  return (
    <motion.div
      style={{ rotate: pitch }}
      className={`gpu-layer relative origin-[52%_78%] select-none ${className}`}
    >
      {/* Volumetric warm LED headlight cone sweeping forward onto the dark tarmac */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[54%] left-[93%] h-[42px] w-[96px] -translate-y-1/2 sm:h-[54px] sm:w-[155px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,244,205,0.52) 0%, rgba(212,175,106,0.22) 32%, rgba(212,175,106,0.04) 72%, rgba(212,175,106,0) 100%)',
          clipPath: 'polygon(0% 34%, 100% 0%, 100% 100%, 0% 66%)',
        }}
      />
      {/* Headlight hotspot lens flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[58%] left-[92%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,250,232,0.95)_0%,rgba(255,220,145,0.45)_45%,transparent_75%)] sm:h-4 sm:w-4"
      />

      {/* Ruby LED tail-light atmospheric glow behind the rear corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[57%] left-[4%] h-7 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(239,68,68,0.52)_0%,rgba(239,68,68,0.14)_48%,transparent_75%)] sm:h-9 sm:w-12"
      />

      {/* Soft grounded tire contact shadow hugging asphalt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] bottom-[-2px] left-[3%] h-[6px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.62)_55%,transparent_80%)]"
      />

      <svg
        viewBox="0 0 264 103"
        className="relative z-10 block h-auto w-full overflow-visible"
        role="img"
        aria-label="Sri Sai Travels Force Tempo Traveller"
      >
        <defs>
          {/* Metallic pearl-champagne body gradient (top catches warm sky highlight) */}
          <linearGradient id="sstBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCF9F2" />
            <stop offset="30%" stopColor="#ECE6DA" />
            <stop offset="68%" stopColor="#C8C0B2" />
            <stop offset="88%" stopColor="#8E867A" />
            <stop offset="100%" stopColor="#5D564C" />
          </linearGradient>

          {/* Subtle high-roof fiberglass crown sheen */}
          <linearGradient id="sstRoof" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="100%" stopColor="#D7D0C3" />
          </linearGradient>

          {/* Smoked obsidian panoramic cabin glass */}
          <linearGradient id="sstGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262E39" />
            <stop offset="48%" stopColor="#12161C" />
            <stop offset="100%" stopColor="#0C0E12" />
          </linearGradient>

          {/* Diagonal subtle sky reflection across glasshouse */}
          <linearGradient id="sstGlassSheen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,244,220,0.2)" />
            <stop offset="38%" stopColor="rgba(255,244,220,0.03)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          {/* Brushed champagne brass livery accent */}
          <linearGradient id="sstBrass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9D7A3C" />
            <stop offset="50%" stopColor="#E6C57E" />
            <stop offset="100%" stopColor="#B89049" />
          </linearGradient>

          {/* Tire rubber shading */}
          <radialGradient id="sstTire" cx="50%" cy="40%" r="55%">
            <stop offset="55%" stopColor="#1E1D1B" />
            <stop offset="100%" stopColor="#0A0908" />
          </radialGradient>
        </defs>

        {/* Subtle rear luggage ladder / step edge */}
        <path
          d="M 18 32 L 15 32 L 15 74 L 18 74"
          fill="none"
          stroke="#4A453E"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Low-profile Dual-Zone Roof AC Unit Pod */}
        <path
          d="M 88 18 C 92 12, 102 10.5, 114 10.5 L 154 10.5 C 166 10.5, 174 12.5, 178 18 Z"
          fill="url(#sstRoof)"
          stroke="rgba(45,40,34,0.35)"
          strokeWidth="0.7"
        />
        <line x1="108" y1="14" x2="160" y2="14" stroke="rgba(40,35,30,0.28)" strokeWidth="0.9" strokeDasharray="4 2.5" />

        {/* Subtle aerodynamic roof brow & rear roof contour */}
        <path
          d="M 28 24 C 31 18.5, 38 16.5, 48 16.5 L 192 16.5 C 204 16.5, 214 20.5, 222 29 L 210 30 L 28 28 Z"
          fill="url(#sstRoof)"
        />

        {/* Main sculpted Force Traveller body shell (with wheel arch cutouts) */}
        <path
          d="
            M 21 30
            C 21 25, 26 21, 34 21
            L 194 21
            C 206 21, 214 24.5, 221 32
            L 232 49
            C 235 53, 240 55, 245 57.5
            C 249.5 60, 251 64.5, 251 70
            L 251 79
            C 251 82.5, 248.5 85, 244.5 85
            L 225 85
            A 21 21 0 0 0 183 85
            L 86 85
            A 21 21 0 0 0 44 85
            L 24 85
            C 19.5 85, 17 82, 17 77
            L 17 37
            C 17 32.5, 18.5 30, 21 30 Z
          "
          fill="url(#sstBody)"
          stroke="rgba(255,250,240,0.45)"
          strokeWidth="0.6"
        />

        {/* Dark lower protective side cladding / rocker skirt */}
        <path
          d="
            M 17 77 L 44.5 77 A 21 21 0 0 1 85.5 77 L 183.5 77 A 21 21 0 0 1 224.5 77 L 251 77
            L 251 80 C 251 83, 248.5 85, 244.5 85
            L 225 85 A 21 21 0 0 0 183 85
            L 86 85 A 21 21 0 0 0 44 85
            L 24 85 C 19.5 85, 17 82, 17 77 Z
          "
          fill="#26231F"
        />

        {/* Sculpted dark inner wheel-arch fender wells */}
        <path d="M 43 85 A 21.5 21.5 0 0 1 86 85 Z" fill="#0D0C0A" />
        <path d="M 182 85 A 21.5 21.5 0 0 1 225 85 Z" fill="#0D0C0A" />

        {/* Subtle flared fender lip highlights */}
        <path
          d="M 42.5 84.5 A 22.5 22.5 0 0 1 86.5 84.5"
          fill="none"
          stroke="rgba(255,250,240,0.42)"
          strokeWidth="1.1"
        />
        <path
          d="M 181.5 84.5 A 22.5 22.5 0 0 1 225.5 84.5"
          fill="none"
          stroke="rgba(255,250,240,0.42)"
          strokeWidth="1.1"
        />

        {/* Continuous flush smoked panoramic glasshouse band */}
        <path
          d="
            M 25 32
            L 196 32
            C 202 32, 207 34.5, 211 39.5
            L 221 53.5
            L 194 53.5
            L 25 53.5 Z
          "
          fill="url(#sstGlass)"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="0.6"
        />

        {/* Sleek diagonal sky sheen reflection */}
        <path
          d="M 27 33 L 154 33 L 136 52.5 L 27 52.5 Z"
          fill="url(#sstGlassSheen)"
        />
        <path
          d="M 176 33 L 198 33 L 217 52.5 L 185 52.5 Z"
          fill="url(#sstGlassSheen)"
        />

        {/* Flush black B / C / D structural pillars */}
        <rect x="68" y="32" width="3.6" height="21.5" fill="#0F1012" />
        <rect x="115" y="32" width="3.6" height="21.5" fill="#0F1012" />
        <rect x="160" y="32" width="3.8" height="21.5" fill="#0F1012" />
        <rect x="184" y="32" width="3.2" height="21.5" fill="#0F1012" />

        {/* Subtle warm interior reading-light ambient shimmer along lower cabin window */}
        <rect x="30" y="49" width="34" height="2.2" rx="1" fill="rgba(212,175,106,0.22)" />
        <rect x="76" y="49" width="35" height="2.2" rx="1" fill="rgba(212,175,106,0.18)" />
        <rect x="123" y="49" width="33" height="2.2" rx="1" fill="rgba(212,175,106,0.22)" />

        {/* Sculpted raked front windshield edge */}
        <path
          d="M 213 33 C 217 34, 222 39.5, 228 50 L 222.5 52.5 L 212 37 Z"
          fill="#1B212A"
        />

        {/* Aerodynamic side-view mirror stalk + sculpted shell */}
        <path
          d="M 218 48 L 223 47 L 224 55.5 C 224 57, 222.5 57.5, 221 57.5 L 218.5 57 Z"
          fill="#1A1918"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="0.5"
        />

        {/* Horizontal sculptural body crease line */}
        <line
          x1="22"
          y1="61"
          x2="246"
          y2="61"
          stroke="rgba(255,252,245,0.45)"
          strokeWidth="0.8"
        />

        {/* Refined brushed-brass + obsidian signature Sri Sai Travels livery stripe */}
        <path
          d="M 21 63 L 188 63 L 194 65.8 L 21 65.8 Z"
          fill="url(#sstBrass)"
          opacity="0.92"
        />
        <line x1="21" y1="67" x2="181" y2="67" stroke="#2B2620" strokeWidth="1.2" opacity="0.72" />

        {/* Subtle engraved side nameplate (restrained, luxury proportion) */}
        <text
          x="114"
          y="73.2"
          textAnchor="middle"
          fill="#3E362B"
          fontSize="5.2"
          fontWeight="700"
          letterSpacing="1.6"
        >
          SRI SAI TRAVELS
        </text>

        {/* Subtle door seam lines (passenger door & front driver door) */}
        <line x1="160" y1="53.5" x2="160" y2="77" stroke="rgba(40,35,28,0.28)" strokeWidth="0.7" />
        <line x1="184" y1="53.5" x2="184" y2="77" stroke="rgba(40,35,28,0.28)" strokeWidth="0.7" />
        <rect x="172" y="59.2" width="6.5" height="1.8" rx="0.9" fill="#2A2622" />

        {/* Front hood chrome accent & LED projector headlamp */}
        <rect x="242" y="61" width="7.2" height="5.2" rx="1.6" fill="#FFF8E2" />
        <rect x="243" y="66.8" width="5.5" height="1.3" rx="0.6" fill="#E8C782" />
        <rect x="246.5" y="70" width="4.2" height="5" rx="0.8" fill="#1D1B18" />

        {/* Subtle roof clearance amber marker LEDs */}
        <circle cx="30" cy="22.8" r="1.1" fill="#F59E0B" />
        <circle cx="206" cy="22.8" r="1.1" fill="#F59E0B" />

        {/* Rear vertical ruby LED tail-light bar */}
        <rect x="17.2" y="55" width="3.2" height="13" rx="1" fill="#DC2626" />
        <rect x="17.6" y="56.5" width="1.8" height="10" rx="0.6" fill="#FCA5A5" opacity="0.85" />

        {/* Rear & Front Scroll-Coupled Rotating Alloy Wheels (centered at 0,0 for wobble-free rotation in all browsers) */}
        {[64.5, 203.5].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 85)`}>
            <circle cx={0} cy={0} r={16.2} fill="url(#sstTire)" />
            <circle
              cx={0}
              cy={0}
              r={12.4}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.7"
            />
            <motion.g
              style={{
                rotate: wheelRotate,
                transformOrigin: '0px 0px',
              }}
            >
              {/* Gunmetal alloy rim barrel */}
              <circle
                cx={0}
                cy={0}
                r={10.2}
                fill="#1D1B18"
                stroke="#B8AFA2"
                strokeWidth="1.2"
              />
              {/* 6 machined silver-brass alloy spokes */}
              {SPOKE_ANGLES.map((angle) => {
                const rad = (angle * Math.PI) / 180;
                const x2 = Math.cos(rad) * 9.5;
                const y2 = Math.sin(rad) * 9.5;
                return (
                  <line
                    key={angle}
                    x1={0}
                    y1={0}
                    x2={x2}
                    y2={y2}
                    stroke="#DED6C8"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                );
              })}
              {/* Center brass hub cap */}
              <circle cx={0} cy={0} r={3.2} fill="#D4AF6A" />
              <circle cx={0} cy={0} r={1.3} fill="#0B0A08" />
            </motion.g>
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
