import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Eyebrow, Reveal, SplitTitle } from './motion'
import { pillars, process, industries } from '../data/content'

const ease = [0.22, 1, 0.36, 1]

export function Why() {
  return (
    <section className="section why">
      <div className="container">
        <Eyebrow>THE K76 APPROACH</Eyebrow>
        <SplitTitle className="h2 narrow" text="We Don't Just Deliver Services. We Build Partnerships." accent={[6, 7]} />
        <ul className="why__grid">
          {pillars.map(([title, desc], i) => (
            <motion.li
              key={title}
              className={`why__card ${i === 0 ? 'why__card--lead' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease }}
            >
              <span className="why__index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="section process">
      <div className="process__tunnel" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * -1.1}s` }} />
        ))}
      </div>
      <div className="container">
        <Eyebrow>FROM IDEA TO IMPACT</Eyebrow>
        <SplitTitle className="h2 narrow" text="Every Great Result Starts With a Clear Process." accent={[6, 7]} />

        <div className="steps" ref={ref}>
          <div className="steps__rail" aria-hidden="true">
            <motion.span className="steps__fill" style={{ scaleX: fill }} />
            <motion.span className="steps__fill steps__fill--v" style={{ scaleY: fill }} />
          </div>
          <ol className="steps__list">
            {process.map(([name, desc], i) => (
              <motion.li
                key={name}
                className="step"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
              >
                <span className="step__node" aria-hidden="true" />
                <span className="step__num">0{i + 1}</span>
                <h3 className="step__name">{name}</h3>
                <p className="step__desc">{desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="section industries">
      <div className="container">
        <Eyebrow tone="gold">INDUSTRIES WE SERVE</Eyebrow>
        <div className="industries__head">
          <SplitTitle className="h2" text="Different Industries. Shared Ambition." accent={[2, 3]} />
          <Reveal>
            <p className="muted">
              We work with businesses across industries, delivering digital experiences and technology solutions aligned
              with their goals.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="container">
        <ul className="ind-grid">
          {industries.map((name, i) => (
            <motion.li
              key={name}
              className="ind"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease }}
            >
              <span className="ind__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="ind__name">{name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
