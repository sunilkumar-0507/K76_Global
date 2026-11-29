import { memo } from 'react'

/*
 * Night circuit behind the hero car, drawn in SVG (no photos).
 * Back to front: floodlight glows → light towers → catch fence → armco barrier →
 * kerb → asphalt → wet reflections → track lines + perspective grid markings.
 * The CSS sizes it at its exact 16:9 ratio and pins the horizon (y=520) to --hz, so the car
 * can be placed on the road at any screen size; the asphalt runs on past the viewBox.
 * Continuous effects (floodlight flicker, wet shimmer) are CSS keyframes in index.css.
 */

const HORIZON = 520
const KERB = 536
const towers = [
  { x: 690, h: 0.78 },
  { x: 1010, h: 0.92 },
  { x: 1330, h: 1 },
  { x: 1560, h: 0.86 },
]
// lane lines bunch up toward the horizon
const laneYs = [552, 566, 586, 614, 652, 702, 768, 852]
// perspective lines converging on a vanishing point far left on the horizon
const VP = { x: 120, y: HORIZON }
const perspective = [560, 760, 980, 1220, 1480, 1760, 2060].map((xb) => {
  const t = (640 - VP.y) / (900 - VP.y)
  return { x1: VP.x + (xb - VP.x) * t, y1: 640, x2: xb, y2: 900 }
})

function TrackScene() {
  return (
    <svg className="track" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="trk-flood">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".3" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="trk-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".07" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="trk-asphalt" gradientUnits="userSpaceOnUse" x1="0" y1={KERB} x2="0" y2="900">
          <stop offset="0" stopColor="#101010" />
          <stop offset=".35" stopColor="#151515" />
          <stop offset="1" stopColor="#0b0b0b" />
        </linearGradient>
        <linearGradient id="trk-wet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".2" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".06" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="trk-armco" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6a6a6a" />
          <stop offset=".5" stopColor="#2e2e2e" />
          <stop offset="1" stopColor="#1a1a1a" />
        </linearGradient>
      </defs>

      {/* Faint circuit map in the night sky */}
      <path
        className="track__map"
        d="M 260 300 C 260 220 330 190 400 210 L 520 250 C 560 262 600 240 610 200 C 622 150 690 140 720 180 L 760 240 C 790 290 760 340 700 350 L 420 380 C 330 390 260 360 260 300 Z"
        fill="none"
        stroke="#fff"
        strokeWidth="1.5"
      />

      {/* Floodlight towers */}
      {towers.map(({ x, h }) => {
        const top = HORIZON - 380 * h
        return (
          <g key={x}>
            <ellipse className="track__glow" cx={x} cy={top + 10} rx={260 * h} ry={190 * h} fill="url(#trk-flood)" />
            <path d={`M ${x - 46 * h} ${top + 30} L ${x + 46 * h} ${top + 30} L ${x + 170 * h} ${HORIZON + 8} L ${x - 170 * h} ${HORIZON + 8} Z`} fill="url(#trk-cone)" />
            <rect x={x - 2.5} y={top + 26} width="5" height={HORIZON - top - 18} fill="#161616" />
            <rect x={x - 50 * h} y={top - 4} width={100 * h} height={32 * h} rx="2" fill="#101010" />
            {Array.from({ length: 2 }).flatMap((_, r) =>
              Array.from({ length: 6 }).map((__, c) => (
                <rect
                  key={`${r}${c}`}
                  className="track__lamp"
                  x={x - 46 * h + c * 15.6 * h}
                  y={top + r * 14 * h}
                  width={12 * h}
                  height={9 * h}
                  fill="#fff"
                />
              )),
            )}
          </g>
        )
      })}

      {/* Catch fence */}
      <g stroke="#fff" opacity=".06">
        {Array.from({ length: 134 }).map((_, i) => (
          <line key={i} x1={i * 12} y1="452" x2={i * 12} y2="506" strokeWidth="1" />
        ))}
        <line x1="0" y1="452" x2="1600" y2="452" strokeWidth="2" />
      </g>

      {/* Armco barrier with posts */}
      <rect x="0" y="504" width="1600" height="9" fill="url(#trk-armco)" />
      <rect x="0" y="515" width="1600" height="9" fill="url(#trk-armco)" />
      {Array.from({ length: 28 }).map((_, i) => (
        <rect key={i} x={i * 60 + 18} y="502" width="5" height="26" fill="#0c0c0c" />
      ))}

      {/* Kerb */}
      <rect x="0" y="526" width="1600" height={KERB - 526} fill="#0c0c0c" />
      {Array.from({ length: 40 }).map((_, i) => (
        <path
          key={i}
          className={i % 2 ? 'kerb-b' : 'kerb-a'}
          d={`M ${i * 42} 527 L ${i * 42 + 42} 527 L ${i * 42 + 34} ${KERB + 6} L ${i * 42 - 8} ${KERB + 6} Z`}
        />
      ))}

      {/* Asphalt */}
      <rect x="0" y={KERB + 6} width="1600" height={900 - KERB - 6} fill="url(#trk-asphalt)" />
      <rect x="0" y="899" width="1600" height="1600" fill="#0b0b0b" />

      {/* Wet-track reflections of the floodlights */}
      {towers.map(({ x, h }, i) => (
        <rect
          key={x}
          className="track__wet"
          style={{ animationDelay: `${-i * 1.7}s` }}
          x={x - 34 * h}
          y={KERB + 8}
          width={68 * h}
          height={900 - KERB}
          fill="url(#trk-wet)"
        />
      ))}

      {/* Track edge line, lane lines, dashed centre line */}
      <line x1="0" y1="550" x2="1600" y2="550" stroke="#fff" strokeOpacity=".55" strokeWidth="3" />
      {laneYs.map((y, i) => (
        <line key={y} x1="0" y1={y} x2="1600" y2={y} stroke="#fff" strokeOpacity={0.03 + i * 0.006} strokeWidth={1 + i * 0.25} />
      ))}
      <line x1="0" y1="690" x2="1600" y2="690" stroke="#fff" strokeOpacity=".16" strokeWidth="4" strokeDasharray="70 60" />

      {/* Perspective grid-slot markings */}
      <g stroke="#fff" fill="none">
        {perspective.map((l, i) => (
          <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} strokeOpacity=".05" strokeWidth="2" />
        ))}
        {[
          [1080, 760],
          [1300, 840],
        ].map(([x, y]) => (
          <path key={x} d={`M ${x} ${y} L ${x + 150} ${y} L ${x + 180} ${y + 34}`} strokeOpacity=".28" strokeWidth="4" />
        ))}
      </g>
    </svg>
  )
}

export default memo(TrackScene)
