import { memo, useId } from 'react'
import { motion } from 'framer-motion'

/*
 * K76 GT race car — side-on, facing left, drawn entirely in SVG (original design,
 * not modelled on any real make). Layers, back to front:
 *   wet-road reflection → ground shadow → headlight beam → rear wing → arch liners →
 *   body shell + paint/specular/shade overlays → glass → livery → lights → wheels.
 *
 * Motion: the parent slides the car in from the right; here the wheels spin with the
 * same easing (so they slow as the car settles), the spin-blur fades out, the
 * headlights come up, then CSS keyframes add a subtle suspension bob + light sweep.
 */


const pt = (r, a) => {
  const t = (a * Math.PI) / 180
  return `${(r * Math.cos(t)).toFixed(2)} ${(r * Math.sin(t)).toFixed(2)}`
}
const arcBand = (r1, r2, a1, a2) =>
  `M ${pt(r2, a1)} A ${r2} ${r2} 0 0 1 ${pt(r2, a2)} L ${pt(r1, a2)} A ${r1} ${r1} 0 0 0 ${pt(r1, a1)} Z`

// Low nose -> front-fender peak -> cowl -> raked screen -> short roof -> fastback ->
// rear haunch -> deck -> tail; wheel arches cut around the wheels at x 200 / 735.
const SHELL =
  'M 34 258 C 34 246 38 236 48 230 C 64 222 90 214 120 206 C 150 196 172 180 204 176 ' +
  'C 236 172 264 175 300 172 C 330 169 352 163 372 156 C 410 128 444 112 486 106 ' +
  'C 520 102 556 102 586 106 C 640 114 690 128 730 140 C 760 144 790 146 812 150 ' +
  'C 850 152 888 152 912 156 C 922 158 926 166 926 176 L 922 226 C 920 240 914 252 904 262 ' +
  'L 799 262 A 68 68 0 1 0 671 262 L 264 262 A 68 68 0 1 0 136 262 L 40 262 Z'

// Wheel spin + blur run as CSS keyframes (timed by --delay/--run on the <svg>), so the
// rotation pivots exactly on the hub.
function Wheel({ cx, cy, ids }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {/* tyre + sidewall */}
      <circle r="61" fill="#090909" />
      <circle r="57" fill="none" stroke="#161616" strokeWidth="7" />
      <path d={arcBand(55, 60, 200, 290)} fill="#fff" opacity=".07" />
      <circle r="48" fill="#0f0f0f" />

      {/* brake disc (spins) */}
      <g className="hc__spin">
        <circle r="40" fill="#121212" />
        <circle r="34" fill="none" stroke="#3d3d3d" strokeWidth="9" strokeDasharray="1.4 3.2" />
      </g>

      {/* caliper (fixed) */}
      <path d={arcBand(25, 40, 200, 252)} className="hc__accent" />

      {/* rim: five twin spokes, lip, centre lock (spins) */}
      <g className="hc__spin">
        <circle r="45" fill="none" stroke={`url(#${ids.rim})`} strokeWidth="4" />
        {Array.from({ length: 5 }).flatMap((_, i) =>
          [-7, 7].map((o) => (
            <path
              key={`${i}${o}`}
              transform={`rotate(${i * 72 + o})`}
              d="M -2.6 -12 L -4.6 -43 L 1.6 -43.5 L 2.4 -12 Z"
              fill={`url(#${ids.spoke})`}
            />
          )),
        )}
        <circle r="13" fill="#1b1b1b" stroke="#cfcfcf" strokeWidth="2" />
        <path d="M 0 -6.5 L 5.6 -3.25 L 5.6 3.25 L 0 6.5 L -5.6 3.25 L -5.6 -3.25 Z" fill="#d9d9d9" />
      </g>

      {/* spin blur — strong while moving, gone once the car settles */}
      <circle className="hc__blur" r="46" fill={`url(#${ids.blur})`} />
    </g>
  )
}

function HeroCar({ delay = 0, duration = 2.4 }) {
  const uid = useId().replace(/:/g, '')
  const k = (n) => `hc-${n}-${uid}`
  const ids = {
    paint: k('paint'),
    spec: k('spec'),
    shade: k('shade'),
    glass: k('glass'),
    rim: k('rim'),
    spoke: k('spoke'),
    blur: k('blur'),
    beam: k('beam'),
    glow: k('glow'),
    checker: k('checker'),
    checkFade: k('checkfade'),
    clip: k('clip'),
    above: k('above'),
    refl: k('refl'),
    reflFade: k('reflfade'),
    sweep: k('sweep'),
    wing: k('wing'),
    shadow: k('shadow'),
    shell: k('shell'),
  }
  const lights = { delay: delay + duration * 0.22, duration: 1.5, ease: 'easeOut' }

  return (
    <svg
      className="hc"
      viewBox="0 0 960 340"
      role="img"
      aria-label="K76 GT race car"
      style={{ '--delay': `${delay}s`, '--run': `${duration}s`, '--settle': `${delay + duration}s` }}
    >
      <defs>
        <linearGradient id={ids.paint} gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="268">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".2" stopColor="#ececec" />
          <stop offset=".38" stopColor="#c6c6c6" />
          <stop offset=".46" stopColor="#d8d8d8" />
          <stop offset=".6" stopColor="#8e8e8e" />
          <stop offset=".78" stopColor="#4a4a4a" />
          <stop offset="1" stopColor="#141414" />
        </linearGradient>
        {/* diagonal reflection streaks across the metallic paint */}
        <linearGradient id={ids.spec} gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="960" y2="260">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".14" stopColor="#fff" stopOpacity="0" />
          <stop offset=".18" stopColor="#fff" stopOpacity=".38" />
          <stop offset=".215" stopColor="#fff" stopOpacity="0" />
          <stop offset=".47" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".53" stopColor="#fff" stopOpacity="0" />
          <stop offset=".8" stopColor="#fff" stopOpacity="0" />
          <stop offset=".84" stopColor="#fff" stopOpacity=".3" />
          <stop offset=".87" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={ids.shade} gradientUnits="userSpaceOnUse" x1="0" y1="196" x2="0" y2="266">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".62" />
        </linearGradient>
        <linearGradient id={ids.glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2e2e2e" />
          <stop offset=".45" stopColor="#060606" />
          <stop offset="1" stopColor="#151515" />
        </linearGradient>
        <linearGradient id={ids.wing} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6d6d6" />
          <stop offset="1" stopColor="#3a3a3a" />
        </linearGradient>
        <linearGradient id={ids.rim} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f2f2" />
          <stop offset="1" stopColor="#6d6d6d" />
        </linearGradient>
        <linearGradient id={ids.spoke} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d8d8d" />
          <stop offset=".5" stopColor="#ededed" />
          <stop offset="1" stopColor="#9a9a9a" />
        </linearGradient>
        <radialGradient id={ids.blur}>
          <stop offset="0" stopColor="#2a2a2a" />
          <stop offset=".3" stopColor="#5a5a5a" stopOpacity=".9" />
          <stop offset=".85" stopColor="#8a8a8a" stopOpacity=".75" />
          <stop offset="1" stopColor="#bdbdbd" stopOpacity=".5" />
        </radialGradient>
        <radialGradient id={ids.beam} cx="1" cy=".5" r="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".35" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.shadow}>
          <stop offset="0" stopColor="#000" stopOpacity=".95" />
          <stop offset=".7" stopColor="#000" stopOpacity=".6" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ids.sweep} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern id={ids.checker} width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="7" height="7" fill="#0b0b0b" />
          <rect x="7" y="7" width="7" height="7" fill="#0b0b0b" />
        </pattern>
        <linearGradient id={ids.checkFade} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={ids.refl} maskUnits="userSpaceOnUse" x="0" y="300" width="960" height="120">
          <rect x="0" y="300" width="960" height="120" fill={`url(#${ids.reflFade})`} />
        </mask>
        <linearGradient id={ids.reflFade} gradientUnits="userSpaceOnUse" x1="0" y1="302" x2="0" y2="392">
          <stop offset="0" stopColor="#fff" stopOpacity=".3" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={ids.clip}>
          <path d={SHELL} />
        </clipPath>
        <clipPath id={ids.above}>
          <rect x="0" y="0" width="960" height="262" />
        </clipPath>
      </defs>

      {/* Wet-road reflection of the body */}
      <g mask={`url(#${ids.refl})`}>
        <use href={`#${ids.shell}`} transform="translate(0 604) scale(1 -1)" />
      </g>

      {/* Ground shadow */}
      <ellipse cx="482" cy="303" rx="440" ry="15" fill={`url(#${ids.shadow})`} />

      {/* Headlight beam + its glare on the wet track */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={lights}>
        <g className="hc__beam">
          <path d="M 60 230 L -330 176 L -330 300 Z" fill={`url(#${ids.beam})`} />
          <ellipse cx="-70" cy="306" rx="240" ry="9" fill={`url(#${ids.glow})`} opacity=".35" />
        </g>
      </motion.g>

      <g className="hc__body">
        {/* Rear wing: swan-neck uprights, main plane, gurney, endplate */}
        <path d="M 868 156 C 858 134 856 114 864 96 L 876 96 C 868 114 870 134 882 156 Z" fill="#3a3a3a" />
        <path d="M 818 152 C 810 132 808 114 816 98 L 826 98 C 820 114 822 132 832 152 Z" fill="#262626" />
        <path d="M 788 94 C 834 84 904 79 948 81 L 950 94 C 906 95 840 101 792 106 Z" fill={`url(#${ids.wing})`} />
        <path d="M 792 106 C 840 101 906 95 950 94 L 950 99 C 906 100 840 105 794 110 Z" fill="#0d0d0d" />
        <path d="M 932 56 L 952 59 L 954 112 L 936 112 Z" fill="#202020" />
        <path d="M 936 62 L 948 64 L 949 106" stroke="#fff" strokeOpacity=".28" strokeWidth="1.2" fill="none" />

        {/* Arch liners (seen above the tyres) */}
        <g clipPath={`url(#${ids.above})`}>
          <circle cx="200" cy="240" r="68" fill="#040404" />
          <circle cx="735" cy="240" r="68" fill="#040404" />
        </g>

        {/* Body shell: paint, reflections, lower shade */}
        <path id={ids.shell} d={SHELL} fill={`url(#${ids.paint})`} />
        <path d={SHELL} fill={`url(#${ids.spec})`} />
        <path d={SHELL} fill={`url(#${ids.shade})`} />
        {/* door scallop: breaks up the side and gives the hips some shape */}
        <path d="M 268 252 C 330 236 430 214 540 208 C 610 204 650 208 670 218 L 670 252 Z" fill="#000" opacity=".2" />

        {/* Ambient light sweep across the paint (CSS, after the car settles) */}
        <g clipPath={`url(#${ids.clip})`}>
          <rect className="hc__sweep" x="-260" y="60" width="150" height="240" fill={`url(#${ids.sweep})`} transform="skewX(-24)" />
        </g>

        {/* Arch lips */}
        <path d="M 136 262 A 68 68 0 1 1 264 262" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="1.5" />
        <path d="M 671 262 A 68 68 0 1 1 799 262" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="1.5" />

        {/* Glass: side window, B-pillar, driver helmet, glare */}
        <path
          d="M 384 154 C 414 130 448 114 488 109 C 524 105 556 105 584 109 C 630 116 670 128 704 140 C 600 146 480 150 384 156 Z"
          fill={`url(#${ids.glass})`}
        />
        <path d="M 520 130 C 520 119 529 112 540 112 C 552 112 560 121 560 132 C 560 139 555 143 546 143 L 526 143 C 522 141 520 136 520 130 Z" fill="#262626" />
        <path d="M 528 121 C 535 116 548 116 555 123" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
        <path d="M 590 108 L 604 110 L 624 145 L 608 146 Z" fill={`url(#${ids.paint})`} />
        <path d="M 408 146 C 434 126 462 116 494 112 L 488 118 C 460 122 434 132 418 146 Z" fill="#fff" opacity=".14" />
        <path d="M 384 156 C 480 150 600 146 704 140" stroke="#000" strokeOpacity=".6" strokeWidth="2.5" fill="none" />

        {/* Roof highlight, roof fin, mirror */}
        <path d="M 470 108 C 510 102 556 101 590 106" stroke="#fff" strokeOpacity=".75" strokeWidth="2" fill="none" />
        <path d="M 610 108 L 650 116 L 664 124 L 616 114 Z" fill="#2c2c2c" />
        <path d="M 388 150 L 370 140 L 362 146 L 368 156 L 386 158 Z" fill="#1c1c1c" />
        <path d="M 370 142 L 384 150" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />

        {/* Fender + haunch highlights, side character line */}
        <path d="M 116 207 C 150 196 172 180 204 176 C 236 172 264 175 300 172 C 330 169 352 163 372 156" stroke="#fff" strokeOpacity=".8" strokeWidth="1.8" fill="none" />
        <path d="M 704 141 C 750 145 790 147 830 150 C 870 152 900 154 924 162" stroke="#fff" strokeOpacity=".75" strokeWidth="1.8" fill="none" />
        <path d="M 300 192 C 450 180 620 172 770 174" stroke="#fff" strokeOpacity=".3" strokeWidth="1.2" fill="none" />

        {/* Panel lines */}
        <path d="M 386 158 C 382 200 378 230 376 252 M 612 146 C 622 190 628 220 630 252" stroke="#000" strokeOpacity=".4" strokeWidth="1.5" fill="none" />
        <path d="M 120 210 C 150 214 176 222 196 236" stroke="#000" strokeOpacity=".2" strokeWidth="1.2" fill="none" />

        {/* Front fender gills + side intake */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${306 + i * 11} 192 L ${298 + i * 11} 228`} stroke="#0a0a0a" strokeWidth="5" strokeLinecap="round" />
        ))}
        <path d="M 638 200 C 650 190 664 186 672 187 L 668 228 C 658 226 646 226 636 228 Z" fill="#0b0b0b" />

        {/* Livery: accent swoosh, checkered haunch, K76 wordmark, 76 roundel */}
        <path d="M 296 240 C 420 231 560 225 666 222 L 652 233 C 540 237 420 243 294 250 Z" className="hc__accent" />
        <g clipPath={`url(#${ids.clip})`} opacity=".85">
          <path d="M 686 136 L 860 146 L 860 214 L 686 214 Z" fill={`url(#${ids.checker})`} mask={`url(#${ids.checkFade}-m)`} />
        </g>
        <mask id={`${ids.checkFade}-m`} maskUnits="userSpaceOnUse" x="680" y="130" width="190" height="90">
          <rect x="680" y="130" width="190" height="90" fill={`url(#${ids.checkFade})`} />
        </mask>
        <image href="/k76-wordmark.png" x="404" y="170" width="86" height="25" style={{ filter: 'invert(1)' }} />
        <circle cx="556" cy="204" r="25" fill="#fff" stroke="#000" strokeWidth="2.5" />
        <circle cx="556" cy="204" r="20" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="2 2" />
        <text x="556" y="205" className="hc__num" textAnchor="middle" dominantBaseline="central">
          76
        </text>

        {/* Lower aero: side skirt, splitter, front intake, dive plane, diffuser, exhaust */}
        <path d="M 262 252 L 672 252 L 668 268 L 266 268 Z" fill="#0e0e0e" />
        <path d="M 264 252 L 670 252" stroke="#fff" strokeOpacity=".25" strokeWidth="1" />
        <path d="M 22 258 L 150 260 L 146 270 L 28 271 Z" fill="#0d0d0d" />
        <path d="M 24 258 L 148 260" stroke="#fff" strokeOpacity=".3" strokeWidth="1" />
        <path d="M 40 240 C 60 236 96 234 128 236 L 130 256 L 44 258 Z" fill="#0a0a0a" />
        <path d="M 48 244 L 126 241 M 46 250 L 128 248" stroke="#2b2b2b" strokeWidth="1.5" />
        <path d="M 100 230 L 134 225 L 134 229 L 104 234 Z" fill="#161616" />
        <rect x="30" y="246" width="10" height="5" rx="1" className="hc__accent" />
        <path d="M 850 244 L 918 238 L 904 266 L 840 266 Z" fill="#0b0b0b" />
        <path d="M 862 244 L 854 266 M 876 242 L 868 266 M 890 241 L 882 266" stroke="#2a2a2a" strokeWidth="2" />
        <ellipse cx="822" cy="256" rx="7" ry="4.5" fill="#1d1d1d" stroke="#6a6a6a" strokeWidth="1.2" />

        {/* Headlight: lens + DRL (lit by the group below) */}
        <path d="M 56 228 C 80 218 110 210 146 204 L 144 214 C 112 219 86 226 62 234 Z" fill="#1c1c1c" />
        <path d="M 64 229 C 90 220 116 213 140 209" stroke="#9a9a9a" strokeWidth="1.5" fill="none" />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={lights}>
          <path d="M 56 228 C 80 218 110 210 146 204 L 144 214 C 112 219 86 226 62 234 Z" fill="#fff" opacity=".92" />
          <circle cx="70" cy="228" r="62" fill={`url(#${ids.glow})`} />
        </motion.g>

        {/* Taillight */}
        <path d="M 912 158 L 926 166 L 926 186 L 912 184 Z" className="hc__tail" />
        <circle cx="922" cy="174" r="26" fill={`url(#${ids.glow})`} opacity=".35" />
      </g>

      <Wheel cx={200} cy={240} ids={ids} />
      <Wheel cx={735} cy={240} ids={ids} />
    </svg>
  )
}

export default memo(HeroCar)
