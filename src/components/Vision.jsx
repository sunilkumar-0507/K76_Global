import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Eyebrow, Reveal, SplitTitle } from './motion'

const sequence = ['Think Beyond Limits.', 'Embrace Technology.', 'Create Opportunities.']

function SeqLine({ text, progress, i }) {
  const start = 0.15 + i * 0.17
  const opacity = useTransform(progress, [start, start + 0.12], [0.15, 1])
  const x = useTransform(progress, [start, start + 0.12], [-30, 0])
  const width = useTransform(progress, [start, start + 0.12], ['0%', '100%'])
  return (
    <motion.li className="seq__item" style={{ opacity, x }}>
      <span className="seq__num">0{i + 1}</span>
      <span className="seq__text">{text}</span>
      <motion.span className="seq__bar" style={{ width }} />
    </motion.li>
  )
}

export default function Vision() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  return (
    <section id="about" ref={ref} className="section vision">
      <div className="vision__map" aria-hidden="true">
        <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={i}
              className="vision__wave"
              d={`M0 ${120 + i * 14} C 200 ${40 + i * 18}, 600 ${300 - i * 10}, 800 ${140 + i * 12}`}
              style={{ animationDelay: `${i * -0.6}s` }}
            />
          ))}
        </svg>
      </div>
      <div className="container vision__grid">
        <div>
          <Eyebrow>THE WORLD IS CHANGING</Eyebrow>
          <SplitTitle className="h2" text="The Future Belongs to Businesses That Move Forward." accent={[6, 7]} />
          <Reveal delay={0.1}>
            <p className="lead">The digital world never stands still.</p>
            <p className="muted">
              Businesses need more than an online presence. They need visibility, technology and the right strategy to
              stay competitive.
            </p>
            <p className="vision__close">
              At K76 Global, we bring <span className="grad-text">all three</span> together.
            </p>
          </Reveal>
        </div>
        <ul className="seq">
          {sequence.map((s, i) => (
            <SeqLine key={s} text={s} i={i} progress={scrollYProgress} />
          ))}
        </ul>
      </div>
    </section>
  )
}
