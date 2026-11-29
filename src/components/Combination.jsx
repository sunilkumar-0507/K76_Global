import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Tire from './Tire'
import { Reveal, Sector, SplitTitle } from './ui'

/** Two tyres roll in from either side and lock onto one K76 axle. */
export default function Combination() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const leftX = useTransform(scrollYProgress, [0, 1], ['-70vw', '0vw'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['70vw', '0vw'])
  const leftSpin = useTransform(scrollYProgress, [0, 1], [-540, 0])
  const rightSpin = useTransform(scrollYProgress, [0, 1], [540, 0])
  const axle = useTransform(scrollYProgress, [0.75, 1], [0, 1])

  return (
    <section ref={ref} className="section combo">
      <div className="container combo__head">
        <Sector>ONE VISION. TWO CAPABILITIES.</Sector>
        <SplitTitle
          className="h2 center"
          text="Marketing Creates Opportunities. Technology Makes Them Possible."
          outline={[3, 4, 5]}
        />
      </div>

      <div className="combo__stage" aria-hidden="true">
        <motion.span className="combo__axle" style={{ scaleX: axle }} />
        <motion.div className="combo__wheel" style={{ x: leftX }}>
          <Tire spin={leftSpin} hub="MKT" label="MARKETING • ATTRACT • ENGAGE • CONVERT • MARKETING • ATTRACT • ENGAGE • CONVERT •" />
          <span className="combo__label">MARKETING</span>
        </motion.div>
        <motion.div className="combo__badge" style={{ scale: axle, opacity: axle }}>
          K76
        </motion.div>
        <motion.div className="combo__wheel" style={{ x: rightX }}>
          <Tire spin={rightSpin} hub="TECH" label="TECHNOLOGY • BUILD • INNOVATE • SCALE • TECHNOLOGY • BUILD • INNOVATE • SCALE •" />
          <span className="combo__label">TECHNOLOGY</span>
        </motion.div>
      </div>

      <div className="container combo__copy">
        <Reveal>
          <p className="muted">A powerful marketing strategy brings customers closer to your business.</p>
          <p className="muted">Powerful technology helps your business deliver, operate and scale.</p>
          <p className="lead">At K76 Global, we connect both to create a stronger digital foundation for growth.</p>
        </Reveal>
        <dl className="combo__pair">
          <div>
            <dt>MARKETING</dt>
            <dd>Attract. Engage. Convert.</dd>
          </div>
          <div>
            <dt>TECHNOLOGY</dt>
            <dd>Build. Innovate. Scale.</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
