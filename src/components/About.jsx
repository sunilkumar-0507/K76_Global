import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal, Sector, SplitTitle } from './ui'

const sequence = ['Think Beyond Limits.', 'Embrace Technology.', 'Create Opportunities.']

function Lap({ text, progress, i }) {
  const start = 0.18 + i * 0.14
  const fill = useTransform(progress, [start, start + 0.14], ['0%', '100%'])
  const opacity = useTransform(progress, [start - 0.04, start + 0.08], [0.25, 1])
  return (
    <motion.li className="lap" style={{ opacity }}>
      <span className="lap__n">LAP {String(i + 1).padStart(2, '0')}</span>
      <span className="lap__text">{text}</span>
      <span className="lap__bar" aria-hidden="true">
        <motion.span style={{ width: fill }} />
      </span>
    </motion.li>
  )
}

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  return (
    <section id="about" ref={ref} className="section about">
      <div className="container about__grid">
        <div>
          <Sector>THE WORLD IS CHANGING</Sector>
          <SplitTitle className="h2" text="The Future Belongs to Businesses That Move Forward." outline={[6, 7]} />
          <Reveal delay={0.1}>
            <p className="lead">The digital world never stands still.</p>
            <p className="muted">
              Businesses need more than an online presence. They need visibility, technology and the right strategy to
              stay competitive.
            </p>
            <p className="about__close">
              At K76 Global, we bring <strong>all three</strong> together.
            </p>
          </Reveal>
        </div>
        <ol className="laps">
          {sequence.map((s, i) => (
            <Lap key={s} text={s} i={i} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  )
}
