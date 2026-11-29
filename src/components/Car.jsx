import { useId } from 'react'
import { motion } from 'framer-motion'

/** One road wheel: tyre, five-spoke rim, brake disc. */
function Wheel({ cx, cy }) {
  const spokes = 5
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {/* tyre */}
      <circle r="56" fill="#0b0b0b" />
      <circle r="56" fill="none" stroke="#1e1e1e" strokeWidth="5" strokeDasharray="3 4" />
      <circle r="42" fill="#151515" />
      {/* brake disc */}
      <circle r="31" fill="none" stroke="#3a3a3a" strokeWidth="7" strokeDasharray="2 2.5" />
      {/* rim */}
      <circle r="40" fill="none" stroke="#d6d6d6" strokeWidth="3" />
      {Array.from({ length: spokes }).map((_, i) => (
        <path
          key={i}
          transform={`rotate(${(i * 360) / spokes + 18})`}
          d="M -4 -9 L -10 -38 Q 0 -41 10 -38 L 4 -9 Z"
          fill="#cfcfcf"
        />
      ))}
      <circle r="11" fill="#1a1a1a" stroke="#cfcfcf" strokeWidth="2.5" />
      <circle r="3.2" fill="#cfcfcf" />
    </g>
  )
}

/**
 * Side-on GT race car (original design — not modelled on any real make),
 * facing left. Monochrome metallic paint, K76 livery, rear wing, splitter.
 */
export default function Car({ delay = 0 }) {
  const uid = useId().replace(/:/g, '')
  const paint = `car-paint-${uid}`
  const glass = `car-glass-${uid}`
  const beam = `car-beam-${uid}`
  const shade = `car-shade-${uid}`

  const body =
    'M 56 222 C 56 206 64 192 76 184 C 100 172 140 164 190 156 L 225 140 C 245 124 270 110 300 104 ' +
    'C 330 98 380 98 420 104 C 470 112 520 140 560 156 L 708 168 C 722 170 728 176 728 186 L 722 220 ' +
    'L 708 236 L 668 236 A 68 68 0 0 0 532 236 L 256 236 A 68 68 0 0 0 120 236 L 66 236 Z'

  return (
    <svg className="racecar" viewBox="0 0 800 300" role="img" aria-label="K76 race car">
      <defs>
        <linearGradient id={paint} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".38" stopColor="#d9d9d9" />
          <stop offset=".62" stopColor="#8c8c8c" />
          <stop offset="1" stopColor="#2b2b2b" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a3a3a" />
          <stop offset=".5" stopColor="#0a0a0a" />
          <stop offset="1" stopColor="#1c1c1c" />
        </linearGradient>
        <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".55" />
        </linearGradient>
        <radialGradient id={beam} cx="1" cy=".5" r="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="392" cy="292" rx="350" ry="9" fill="#fff" opacity=".07" />
      <ellipse cx="392" cy="290" rx="300" ry="6" fill="#000" opacity=".9" />

      {/* Headlight beam */}
      <motion.path
        d="M 70 196 L -170 160 L -170 250 Z"
        fill={`url(#${beam})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.7] }}
        transition={{ duration: 1.4, delay: delay + 1.3 }}
      />

      <g className="racecar__body">
        {/* Rear wing */}
        <path d="M 676 168 L 690 134 L 698 134 L 688 168 Z" fill="#2a2a2a" />
        <path d="M 724 172 L 734 134 L 742 134 L 734 172 Z" fill="#2a2a2a" />
        <path d="M 640 126 L 770 120 L 774 132 L 644 138 Z" fill={`url(#${paint})`} />
        <path d="M 766 108 L 776 108 L 778 136 L 768 138 Z" fill="#cfcfcf" />

        {/* Body shell */}
        <path d={body} fill={`url(#${paint})`} />
        <path d={body} fill={`url(#${shade})`} />

        {/* Greenhouse */}
        <path
          d="M 238 142 C 262 122 292 110 322 108 C 368 104 420 108 470 124 L 506 142 Z"
          fill={`url(#${glass})`}
        />
        <path d="M 404 106 L 398 142" stroke="#bdbdbd" strokeWidth="5" />
        <path d="M 262 128 C 300 114 340 110 380 110" stroke="#fff" strokeOpacity=".35" strokeWidth="2" fill="none" />

        {/* Shoulder highlight + door shut lines */}
        <path d="M 196 160 C 300 150 470 150 560 160" stroke="#fff" strokeOpacity=".8" strokeWidth="2" fill="none" />
        <path d="M 270 150 L 266 228 M 470 148 L 476 228" stroke="#000" strokeOpacity=".35" strokeWidth="1.5" fill="none" />

        {/* Side intake ahead of the rear wheel */}
        <path d="M 488 196 C 504 184 520 180 532 182 L 528 214 C 514 210 500 208 488 210 Z" fill="#0d0d0d" />

        {/* Side skirt & splitter */}
        <path d="M 256 226 L 532 226 L 532 238 L 256 238 Z" fill="#111" />
        <path d="M 30 238 L 124 238 L 124 244 L 40 244 Z" fill="#1c1c1c" />
        <path d="M 708 236 L 742 236 L 736 244 L 704 244 Z" fill="#1c1c1c" />

        {/* Chequered livery band */}
        <g opacity=".9">
          {Array.from({ length: 12 }).map((_, i) =>
            [0, 1].map((r) => (
              <rect key={`${i}${r}`} x={300 + i * 9} y={204 + r * 9} width="9" height="9" fill={(i + r) % 2 ? '#000' : '#fff'} />
            )),
          )}
        </g>

        {/* Race number roundel */}
        <circle cx="352" cy="180" r="20" fill="#fff" stroke="#000" strokeWidth="2" />
        <text x="352" y="181" className="racecar__num" textAnchor="middle" dominantBaseline="central">
          76
        </text>

        {/* K76 wordmark on the rear quarter */}
        <image href="/k76-wordmark.png" x="560" y="182" width="86" height="25" style={{ filter: 'invert(1)' }} />

        {/* Mirror */}
        <path d="M 246 136 L 232 130 L 228 138 L 244 142 Z" fill="#1a1a1a" />

        {/* Lights */}
        <path d="M 66 192 C 80 184 102 178 128 176 L 124 184 C 104 186 86 190 72 198 Z" className="racecar__head" />
        <path d="M 716 178 L 728 180 L 726 196 L 714 194 Z" className="racecar__tail" />
      </g>

      <Wheel cx={188} cy={236} />
      <Wheel cx={600} cy={236} />
    </svg>
  )
}
