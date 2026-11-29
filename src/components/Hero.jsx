import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Tire from './Tire'
import { INTRO } from './Splash'
import { Button, ease } from './ui'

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

export default function Hero() {
  const ref = useRef(null)
  const { scrollY } = useScroll()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Rolling the page rolls the tyre.
  const spin = useSpring(useTransform(scrollY, (v) => v * 0.35), { stiffness: 90, damping: 20 })
  const tireX = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  const tireY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section id="home" ref={ref} className="hero">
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
                    hidden: { x: '-105%', skewX: -18 },
                    show: { x: '0%', skewX: 0, transition: { duration: 1, ease } },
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
            transition={{ duration: 0.9, delay: INTRO + 0.6, ease }}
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

        <motion.div className="hero__tire" style={{ x: tireX, y: tireY }}>
          {/* Rolls in from the right as the lights go out */}
          <motion.div
            className="hero__tire-roll"
            initial={{ x: '85vw', rotate: 720 }}
            animate={{ x: 0, rotate: 0 }}
            transition={{ duration: 1.5, delay: INTRO - 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Tire spin={spin} />
          </motion.div>
          <motion.span
            className="hero__shadow"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: INTRO + 0.8, duration: 0.8 }}
          />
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
