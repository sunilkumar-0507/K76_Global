import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Tyre tracks that weave down the whole page, hugging the side margins and
 * cutting across between sections. They are "laid down" as you scroll: the
 * drawn length follows the viewport, smoothed by a spring, with a glowing
 * contact patch riding at the head of the tracks.
 */

// Build a winding route as a series of smooth S-bends.
function buildRoute(w, h, axleGap, startY) {
  const stretch = w < 700 ? 900 : 1300 // vertical distance per bend
  const left = w < 700 ? w * 0.06 : w * 0.05
  const right = w - left
  const bends = Math.max(2, Math.round((h - startY) / stretch))
  const step = (h - startY) / bends

  // Roll off the hero's start line, centre of the grid.
  const pts = [{ x: w * 0.5, y: startY }]
  for (let i = 1; i <= bends; i++) {
    const nearLeft = i % 2 === 1
    // Alternate sides; occasionally pull toward the middle for a chicane.
    const chicane = i % 3 === 0
    const x = chicane ? w * (nearLeft ? 0.3 : 0.7) : nearLeft ? left : right
    pts.push({ x, y: Math.min(h + 40, startY + i * step) })
  }

  const make = (dx) => {
    let d = `M ${pts[0].x + dx} ${pts[0].y}`
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]
      const b = pts[i]
      const k = (b.y - a.y) * 0.55
      d += ` C ${a.x + dx} ${a.y + k}, ${b.x + dx} ${b.y - k}, ${b.x + dx} ${b.y}`
    }
    return d
  }

  return { a: make(-axleGap / 2), b: make(axleGap / 2), centre: make(0) }
}

export default function TireTracks() {
  const wrap = useRef(null)
  const guide = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0, start: 0 })
  const [len, setLen] = useState(1)

  useLayoutEffect(() => {
    const host = wrap.current?.parentElement
    if (!host) return
    const measure = () => {
      const hero = host.querySelector('.hero')
      setSize({ w: host.clientWidth, h: host.scrollHeight, start: hero ? hero.offsetHeight - 9 : 0 })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    return () => ro.disconnect()
  }, [])

  const mobile = size.w < 700
  const tread = mobile ? 12 : 20
  const axle = mobile ? 30 : 52
  const route = useMemo(
    () => (size.w ? buildRoute(size.w, size.h, axle, size.start) : null),
    [size.w, size.h, size.start, axle],
  )

  useEffect(() => {
    if (guide.current) setLen(guide.current.getTotalLength() || 1)
  }, [route])

  // Head of the track sits ~75% down the viewport.
  const { scrollY } = useScroll()
  const raw = useTransform(scrollY, (y) => {
    if (!size.h) return 0
    const head = y + window.innerHeight * 0.75
    return Math.min(1, Math.max(0, (head - size.start) / (size.h - size.start)))
  })
  const drawn = useSpring(raw, { stiffness: 70, damping: 22, mass: 0.6 })
  const dashOffset = useTransform(drawn, (p) => len * (1 - p))

  // Contact patch that rides at the front of the tracks.
  const hx = useMotionValue(-100)
  const hy = useMotionValue(-100)
  const placeHead = (p) => {
    const g = guide.current
    if (!g) return
    const pt = g.getPointAtLength(len * p)
    hx.set(pt.x)
    hy.set(pt.y)
  }
  useMotionValueEvent(drawn, 'change', placeHead)
  useEffect(() => placeHead(drawn.get()), [len]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={wrap} className="tracks" aria-hidden="true">
      {route && (
        <svg width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`}>
          <defs>
            <mask id="tracks-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width={size.w} height={size.h}>
              <motion.path
                d={route.centre}
                fill="none"
                stroke="#fff"
                strokeWidth={axle + tread * 3}
                strokeLinecap="round"
                strokeDasharray={len}
                style={{ strokeDashoffset: dashOffset }}
              />
            </mask>
          </defs>

          <path ref={guide} d={route.centre} fill="none" stroke="none" />

          <g mask="url(#tracks-reveal)">
            {[route.a, route.b].map((d, i) => (
              <g key={i}>
                {/* rubber smear */}
                <path d={d} className="tracks__smear" strokeWidth={tread + 6} />
                {/* tread blocks */}
                <path d={d} className="tracks__tread" strokeWidth={tread} strokeDasharray={mobile ? '3 4' : '4 6'} />
                {/* shoulder grooves */}
                <path d={d} className="tracks__groove" strokeWidth={tread * 0.28} />
              </g>
            ))}
          </g>

          <motion.g style={{ x: hx, y: hy }} className="tracks__head">
            <circle r={axle * 0.9} className="tracks__glow" />
            <circle r={3.5} className="tracks__dot" />
          </motion.g>
        </svg>
      )}
    </div>
  )
}
