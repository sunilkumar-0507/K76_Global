import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Show the full splash once per browser session; later page loads go straight in.
let seen = false
try {
  seen = sessionStorage.getItem('k76-splash') === '1'
  sessionStorage.setItem('k76-splash', '1')
} catch {
  /* storage blocked — just show the splash */
}
const skip = reduce || seen

const EXIT_AT = 2.75 // seconds: when the splash starts to clear
/** Seconds until the splash has cleared — hero animations wait for this. */
export const INTRO = skip ? 0 : EXIT_AT

const ease = [0.22, 1, 0.36, 1]

/**
 * Splash: the K76 wordmark drives in from the left on a skid of tyre marks,
 * headlights sweep across it, and the start lights count down as the loader.
 * Lights out → the screen wipes away to reveal the site.
 */
export default function Splash() {
  const [lit, setLit] = useState(0)
  const [done, setDone] = useState(skip)

  useEffect(() => {
    if (skip) return
    const t = []
    for (let i = 1; i <= 5; i++) t.push(setTimeout(() => setLit(i), 1000 + (i - 1) * 260))
    t.push(setTimeout(() => setLit(0), 1000 + 4 * 260 + 420)) // lights out
    t.push(setTimeout(() => setDone(true), EXIT_AT * 1000))
    document.documentElement.style.overflow = 'hidden'
    return () => {
      t.forEach(clearTimeout)
      document.documentElement.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (done) document.documentElement.style.overflow = ''
  }, [done])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="splash"
          role="presentation"
          aria-hidden="true"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="splash__streaks">
            {[18, 30, 41, 52, 60, 71, 83].map((top, i) => (
              <span key={top} style={{ top: `${top}%`, animationDelay: `${i * -0.17}s` }} />
            ))}
          </div>

          <div className="splash__brand">
            {/* Headlight flare sweeping across */}
            <motion.span
              className="splash__flare"
              initial={{ x: '-120%', opacity: 0 }}
              animate={{ x: '120%', opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.9, delay: 0.75, ease: 'easeInOut' }}
            />

            {/* Glow lives on a wrapper so the image's clip-path can't box it in */}
            <motion.div
              className="splash__glow"
              initial={{ filter: 'drop-shadow(0 0 0px rgba(255,255,255,0))' }}
              animate={{
                filter: [
                  'drop-shadow(0 0 0px rgba(255,255,255,0))',
                  'drop-shadow(0 0 22px rgba(255,255,255,0.55))',
                  'drop-shadow(0 0 0px rgba(255,255,255,0))',
                ],
              }}
              transition={{ duration: 1.1, delay: 0.75, times: [0, 0.4, 1] }}
            >
              <motion.img
                src="/k76-wordmark.png"
                alt=""
                className="splash__logo"
                width="852"
                height="250"
                initial={{ x: -90, skewX: -22, opacity: 0, filter: 'blur(14px)', clipPath: 'inset(0 100% 0 0)' }}
                animate={{ x: 0, skewX: 0, opacity: 1, filter: 'blur(0px)', clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 0.9, delay: 0.15, ease }}
              />
            </motion.div>

            {/* Tyre marks laid under the wordmark */}
            <div className="splash__skid">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.25, ease }}
              />
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.32, ease }}
              />
            </div>

            <motion.p
              className="splash__tag"
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              animate={{ opacity: 1, letterSpacing: '0.9em' }}
              transition={{ duration: 1, delay: 0.7, ease }}
            >
              GLOBAL
            </motion.p>
          </div>

          <motion.div
            className="splash__lights"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`splash__bulb ${lit > i ? 'is-on' : ''}`} />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
