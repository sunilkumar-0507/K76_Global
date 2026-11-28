import { lazy, Suspense, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from './motion'
import { globeMarkers, globeArcs } from '../data/content'

const Globe = lazy(() => import('./Globe'))

const ease = [0.22, 1, 0.36, 1]
const lines = [
  { text: 'WE BUILD.', cls: '' },
  { text: 'WE MARKET.', cls: 'gold-text' },
  { text: 'WE SCALE.', cls: 'grad-text' },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const globeY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const globeScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const globeOpacity = useTransform(scrollYProgress, [0.4, 1], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section id="home" ref={ref} className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="grid-floor" />
      </div>

      <motion.div
        className="hero__globe"
        style={{ y: globeY, scale: globeScale, opacity: globeOpacity }}
      >
        <motion.div
          className="hero__globe-inner"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease, delay: 0.2 }}
        >
          <Suspense fallback={null}>
            <Globe markers={globeMarkers} arcs={globeArcs} startLon={20} />
          </Suspense>
        </motion.div>
      </motion.div>

      <motion.div className="container hero__content" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.p
          className="eyebrow eyebrow--cyan"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          <span className="eyebrow__line" />
          DIGITAL GROWTH × SOFTWARE INNOVATION
        </motion.p>

        <motion.h1
          className="hero__title"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.14, delayChildren: 0.2 }}
          aria-label="We build. We market. We scale."
        >
          {lines.map((l) => (
            <span className="mask hero__line" key={l.text} aria-hidden="true">
              <motion.span
                className={l.cls}
                variants={{ hidden: { y: '115%' }, show: { y: '0%', transition: { duration: 1.1, ease } } }}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease }}
        >
          <p className="lead hero__lead">
            We turn ambitious ideas into powerful digital experiences and business growth opportunities.
          </p>
          <p className="muted hero__sub">
            Combining strategic digital marketing with innovative software development to help businesses move forward.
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

      <motion.a
        href="#about"
        className="scroll-cue"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ opacity: contentOpacity }}
      >
        <span className="scroll-cue__track">
          <span className="scroll-cue__dot" />
        </span>
        SCROLL
      </motion.a>
    </section>
  )
}
