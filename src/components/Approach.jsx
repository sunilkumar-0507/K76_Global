import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Reveal, Sector, SplitTitle, ease } from './ui'
import { pillars, process, industries } from '../data/content'

export function Why() {
  return (
    <section className="section why">
      <div className="container">
        <Sector>THE K76 APPROACH</Sector>
        <SplitTitle className="h2 narrow" text="We Don't Just Deliver Services. We Build Partnerships." outline={[6, 7]} />
        <ul className="pit">
          {pillars.map(([title, desc], i) => (
            <motion.li
              key={title}
              className="pit__card"
              initial={{ opacity: 0, y: 50, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.07, ease }}
            >
              <span className="pit__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Top-down race car (original design). Faces right. */
function Car() {
  return (
    <svg viewBox="0 0 120 56" className="car__svg" aria-hidden="true">
      {/* wheels */}
      <rect x="14" y="2" width="22" height="12" rx="3" fill="#111" stroke="#fff" strokeWidth="1.5" />
      <rect x="14" y="42" width="22" height="12" rx="3" fill="#111" stroke="#fff" strokeWidth="1.5" />
      <rect x="78" y="4" width="18" height="10" rx="3" fill="#111" stroke="#fff" strokeWidth="1.5" />
      <rect x="78" y="42" width="18" height="10" rx="3" fill="#111" stroke="#fff" strokeWidth="1.5" />
      {/* rear wing */}
      <rect x="2" y="10" width="8" height="36" rx="1.5" fill="#fff" />
      {/* body */}
      <path d="M10 22 L40 16 L70 20 L104 25 L114 28 L104 31 L70 36 L40 40 L10 34 Z" fill="#fff" />
      {/* front wing */}
      <rect x="104" y="12" width="7" height="32" rx="1.5" fill="#fff" />
      {/* cockpit */}
      <ellipse cx="52" cy="28" rx="9" ry="5" fill="#000" />
      <text x="72" y="31" fontSize="9" fontWeight="800" fill="#000" fontFamily="Anton, sans-serif">
        76
      </text>
    </svg>
  )
}

export function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })

  return (
    <section id="process" className="section process">
      <div className="container">
        <Sector>FROM IDEA TO IMPACT</Sector>
        <SplitTitle className="h2 narrow" text="Every Great Result Starts With a Clear Process." outline={[6, 7]} />

        <div className="road-wrap" ref={ref}>
          <motion.div className="road" style={{ '--p': p }} aria-hidden="true">
            <span className="road__kerb road__kerb--a" />
            <span className="road__lane" />
            <span className="road__kerb road__kerb--b" />
            <motion.span className="road__trail" />
            <span className="road__finish" />
            <span className="car">
              <Car />
            </span>
          </motion.div>

          <ol className="turns">
            {process.map(([name, desc], i) => (
              <motion.li
                key={name}
                className="turn"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, delay: i * 0.1, ease }}
              >
                <span className="turn__marker">T{i + 1}</span>
                <h3 className="turn__name">{name}</h3>
                <p className="turn__desc">{desc}</p>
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
        <Sector>INDUSTRIES WE SERVE</Sector>
        <div className="industries__head">
          <SplitTitle className="h2" text="Different Industries. Shared Ambition." outline={[2, 3]} />
          <Reveal>
            <p className="muted">
              We work with businesses across industries, delivering digital experiences and technology solutions aligned
              with their goals.
            </p>
          </Reveal>
        </div>

        <ol className="grid-start">
          {industries.map((name, i) => (
            <motion.li
              key={name}
              className="slot"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: (i % 2) * 0.12, ease }}
            >
              <span className="slot__pos">P{i + 1}</span>
              <span className="slot__name">{name}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
