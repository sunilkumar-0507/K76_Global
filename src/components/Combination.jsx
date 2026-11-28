import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Eyebrow, Reveal, SplitTitle } from './motion'

export default function Combination() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const leftX = useTransform(scrollYProgress, [0, 1], ['-38%', '0%'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['38%', '0%'])
  const core = useTransform(scrollYProgress, [0.65, 1], [0, 1])

  return (
    <section ref={ref} className="section combo">
      <div className="container combo__head">
        <Eyebrow tone="violet">ONE VISION. TWO CAPABILITIES.</Eyebrow>
        <SplitTitle
          className="h2 center"
          text="Marketing Creates Opportunities. Technology Makes Them Possible."
          accent={[0, 3]}
        />
      </div>

      <div className="combo__stage" aria-hidden="true">
        <motion.div className="orb orb--gold" style={{ x: leftX }}>
          <span className="orb__label">MARKETING</span>
          <span className="orb__words">Attract. Engage. Convert.</span>
        </motion.div>
        <motion.div className="orb orb--cyan" style={{ x: rightX }}>
          <span className="orb__label">TECHNOLOGY</span>
          <span className="orb__words">Build. Innovate. Scale.</span>
        </motion.div>
        <motion.div className="combo__core" style={{ opacity: core, scale: core }}>
          K76
        </motion.div>
      </div>

      <div className="container combo__copy">
        <Reveal>
          <p className="muted">A powerful marketing strategy brings customers closer to your business.</p>
          <p className="muted">Powerful technology helps your business deliver, operate and scale.</p>
          <p className="lead">
            At K76 Global, we connect both to create a stronger digital foundation for growth.
          </p>
        </Reveal>
        <dl className="combo__pair">
          <div>
            <dt className="gold-text">MARKETING</dt>
            <dd>Attract. Engage. Convert.</dd>
          </div>
          <div>
            <dt className="grad-text">TECHNOLOGY</dt>
            <dd>Build. Innovate. Scale.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
