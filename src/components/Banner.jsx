import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Trackside advertising board: a tilted full-width band whose text slides
 * sideways with scroll. Alternate boards flip colours and direction.
 */
export default function Banner({ text, i = 0 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const forward = i % 2 === 0
  const x = useTransform(scrollYProgress, [0, 1], forward ? ['-4%', '-46%'] : ['-46%', '-4%'])
  const light = i % 2 === 1

  return (
    <section ref={ref} className={`banner ${light ? 'banner--light' : ''} ${forward ? '' : 'banner--tilt-r'}`} aria-label={text}>
      <div className="banner__board">
        <span className="banner__kerb" aria-hidden="true" />
        <motion.div className="banner__track" style={{ x }} aria-hidden="true">
          {Array.from({ length: 4 }).map((_, k) => (
            <span key={k} className="banner__item">
              <span className="banner__text">{text}</span>
              <span className="banner__flag" />
            </span>
          ))}
        </motion.div>
        <span className="banner__kerb" aria-hidden="true" />
      </div>
    </section>
  )
}
