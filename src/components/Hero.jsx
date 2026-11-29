import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { INTRO } from './Splash'
import { Button, ease } from './ui'
import HeroCar from './HeroCar'
import TrackScene from './TrackScene'

const lines = [
  { text: 'WE BUILD.', cls: '' },
  { text: 'WE MARKET.', cls: 'is-outline' },
  { text: 'WE SCALE.', cls: '' },
]

// Speed streaks behind the headline (fixed values so renders stay stable).
const streaks = [8, 17, 23, 31, 38, 46, 52, 61, 67, 74, 82, 90].map((top, i) => ({
  top,
  width: 18 + ((i * 37) % 30),
  dur: 0.9 + ((i * 13) % 9) / 10,
  delay: -((i * 7) % 10) / 10,
}))

// Car run-in: starts as the splash clears, settles on the right.
const CAR_DELAY = INTRO + 0.15
const CAR_RUN = 2.4

export default function Hero() {
  const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Track drifts and slowly zooms, the car rolls down a touch, as the hero scrolls away.
  const envScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const envY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const carY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const numY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section id="home" ref={ref} className="hero">
      {/* Animated night circuit + SVG race car (no photos) */}
      <div className="hero__scene" aria-hidden="true">
        <motion.div
          className="hero__env"
          style={{ scale: envScale, y: envY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: Math.max(0, INTRO - 0.3), ease: 'easeOut' }}
        >
          <TrackScene />
          <div className="hero__smoke">
            <span />
            <span />
            <span />
          </div>
        </motion.div>
        <span className="hero__scene-shade" />

        <motion.span
          className="hero__number"
          style={{ y: numY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: INTRO + 0.2, ease }}
        >
          K76
        </motion.span>

        <motion.div className="hero__car" style={{ y: carY }}>
          <motion.div
            initial={{ x: '118%' }}
            animate={{ x: '0%' }}
            transition={{ delay: CAR_DELAY, duration: CAR_RUN, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroCar delay={CAR_DELAY} duration={CAR_RUN} />
          </motion.div>
        </motion.div>
      </div>

      <div className="hero__streaks" aria-hidden="true">
        {streaks.map((s, i) => (
          <span
            key={i}
            style={{ top: `${s.top}%`, width: `${s.width}vw`, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
          />
        ))}
      </div>

      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.p
            className="hero__kicker"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: INTRO, ease }}
          >
            <span className="hero__kicker-flag" aria-hidden="true" />
            DIGITAL GROWTH × SOFTWARE INNOVATION
          </motion.p>

          <motion.h1
            className="hero__title"
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.12, delayChildren: INTRO + 0.1 }}
            aria-label="We build. We market. We scale."
          >
            {lines.map((l) => (
              <span className="mask hero__line" key={l.text} aria-hidden="true">
                <motion.span
                  className={l.cls}
                  variants={{
                    hidden: { y: '108%' },
                    show: { y: '0%', transition: { duration: 1, ease } },
                  }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: INTRO + 0.9, ease }}
          >
            <p className="lead">
              We turn ambitious ideas into powerful digital experiences and business growth opportunities.
            </p>
            <p className="muted">
              Combining strategic digital marketing with innovative software development to help businesses move
              forward.
            </p>
            <div className="btn-row">
              <Button href="#contact">START A PROJECT</Button>
              <Button href="#about" variant="ghost">
                EXPLORE OUR WORLD
              </Button>
            </div>
            <p className="hero__tag">Your next growth chapter starts here.</p>
          </motion.div>
        </motion.div>

      </div>

      <motion.a
        href="#about"
        className="scroll-cue"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: INTRO + 1.2 }}
        style={{ opacity: copyOpacity }}
      >
        <span className="scroll-cue__wheel" aria-hidden="true" />
        SCROLL
      </motion.a>
    </section>
  )
}
