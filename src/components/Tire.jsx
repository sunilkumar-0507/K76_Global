import { useId } from 'react'
import { motion } from 'framer-motion'

/**
 * A racing tyre drawn in SVG: tread blocks, lettered sidewall, five-spoke rim
 * and a K76 hub. `spin` is a motion value (degrees) so scroll can turn it.
 */
export default function Tire({ spin, label = 'K76 GLOBAL • BUILD • MARKET • SCALE • DIGITAL GROWTH × SOFTWARE INNOVATION •', hub = 'K76', className = '' }) {
  const uid = useId().replace(/:/g, '')
  const textPath = `tire-text-${uid}`
  const rimGrad = `tire-rim-${uid}`
  const sheen = `tire-sheen-${uid}`

  const blocks = 60
  const spokes = 5

  return (
    <svg className={`tire ${className}`} viewBox="-200 -200 400 400" role="img" aria-label="K76 racing tyre">
      <defs>
        <path id={textPath} d="M 0,-146 a 146,146 0 1,1 -0.01,0" />
        <radialGradient id={rimGrad} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#f2f2f2" />
          <stop offset=".55" stopColor="#9a9a9a" />
          <stop offset="1" stopColor="#3c3c3c" />
        </radialGradient>
        <linearGradient id={sheen} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".05" />
        </linearGradient>
      </defs>

      <motion.g style={{ rotate: spin, transformOrigin: '0px 0px', transformBox: 'view-box' }}>
        {/* Tread */}
        <circle r="198" fill="#0c0c0c" />
        {Array.from({ length: blocks }).map((_, i) => (
          <g key={i} transform={`rotate(${(i * 360) / blocks})`}>
            <rect x="-6.5" y="-199" width="13" height="20" rx="2" fill="#262626" />
            <rect x={i % 2 ? -2 : -9} y="-176" width="11" height="9" rx="1.5" fill="#1b1b1b" />
          </g>
        ))}
        <circle r="168" fill="#070707" stroke="#1f1f1f" strokeWidth="2" />

        {/* Sidewall lettering */}
        <text className="tire__text">
          <textPath href={`#${textPath}`} startOffset="0" textLength={Math.round(2 * Math.PI * 146) - 8} lengthAdjust="spacing">
            {label}
          </textPath>
        </text>
        <circle r="128" fill="none" stroke="#2a2a2a" strokeWidth="1.5" />

        {/* Rim */}
        <circle r="122" fill={`url(#${rimGrad})`} />
        <circle r="112" fill="#0a0a0a" />
        {Array.from({ length: spokes }).map((_, i) => (
          <path
            key={i}
            transform={`rotate(${(i * 360) / spokes})`}
            d="M -9,-30 L -20,-108 Q 0,-114 20,-108 L 9,-30 Z"
            fill={`url(#${rimGrad})`}
          />
        ))}
        <circle r="112" fill="none" stroke="#d9d9d9" strokeWidth="3" />

        {/* Hub */}
        <circle r="34" fill="#111" stroke="#cfcfcf" strokeWidth="3" />
        {Array.from({ length: spokes }).map((_, i) => {
          const a = ((i * 360) / spokes - 90) * (Math.PI / 180)
          return <circle key={i} cx={Math.cos(a) * 22} cy={Math.sin(a) * 22} r="3.4" fill="#bdbdbd" />
        })}
        <text className="tire__hub" textAnchor="middle" dominantBaseline="central">
          {hub}
        </text>
      </motion.g>

      {/* Light that stays put while the tyre turns */}
      <circle r="198" fill={`url(#${sheen})`} pointerEvents="none" />
    </svg>
  )
}
