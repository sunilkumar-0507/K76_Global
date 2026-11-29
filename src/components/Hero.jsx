import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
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
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // Photo drifts and slowly zooms as the hero scrolls away.
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const numY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section id="home" ref={ref} className="hero">
      {/* Real photo: Mercedes-AMG GT3 at night, Spa-Francorchamps — by Tom Verdoot on Pexels
          (pexels.com/photo/14905479), free under the Pexels License. Converted to black & white. */}
      <motion.div
        className="hero__photo"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: Math.max(0, INTRO - 0.3), ease: 'easeOut' }}
      >
        <motion.picture style={{ scale: photoScale, y: photoY }}>
          <source media="(max-width: 900px)" srcSet="/hero-car-mobile.jpg" />
          <img
            src="/hero-car.jpg"
            srcSet="/hero-car-1280.jpg 1280w, /hero-car.jpg 2400w"
            sizes="100vw"
            alt=""
            width="2400"
            height="1349"
            fetchpriority="high"
          />
        </motion.picture>
        <span className="hero__photo-shade" />
      </motion.div>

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

        <motion.span
          className="hero__number"
          aria-hidden="true"
          style={{ y: numY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: INTRO + 0.2, ease }}
        >
          K76
        </motion.span>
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
