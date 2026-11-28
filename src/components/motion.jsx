import { Fragment, useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/** Fades + lifts children into view once. */
export function Reveal({ children, delay = 0, y = 36, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  )
}

/** Masked, word-by-word headline reveal. */
export function SplitTitle({ text, as = 'h2', className = '', delay = 0, accent = [] }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="mask" aria-hidden="true">
            <motion.span
              className={accent.includes(i) ? 'grad-text' : undefined}
              variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease } } }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}

export function Eyebrow({ children, tone = 'cyan' }) {
  return (
    <Reveal as="p" className={`eyebrow eyebrow--${tone}`} y={16}>
      <span className="eyebrow__line" />
      {children}
    </Reveal>
  )
}

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [24, 0])
  return (
    <motion.span className="statement__word" style={{ opacity, y }}>
      {word}&nbsp;
    </motion.span>
  )
}

/** Pinned, scroll-scrubbed cinematic statement between scenes. */
export function Statement({ index, text }) {
  const ref = useRef(null)
  // Track the whole pass (entering → pinned → leaving) so the line scrolls
  // in with the page and hands off directly to the next scene.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0.12, 0.3, 0.7, 0.88], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.9, 1, 1.12])
  const blur = useTransform(scrollYProgress, [0.12, 0.3, 0.7, 0.88], [10, 0, 0, 10])
  const filter = useMotionTemplate`blur(${blur}px)`
  const lineScale = useTransform(scrollYProgress, [0.25, 0.65], [0, 1])
  const words = text.split(' ')

  return (
    <section ref={ref} className="statement" aria-label={text}>
      <div className="statement__sticky">
        <motion.div className="statement__inner" style={{ opacity, scale, filter }} aria-hidden="true">
          <span className="statement__index">{String(index).padStart(2, '0')}</span>
          <p className="statement__text">
            {words.map((w, i) => {
              const start = 0.2 + (i / words.length) * 0.32
              return <Word key={i} word={w} progress={scrollYProgress} range={[start, start + 0.12]} />
            })}
          </p>
          <motion.span className="statement__line" style={{ scaleX: lineScale }} />
        </motion.div>
      </div>
    </section>
  )
}

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Button({ href, children, variant = 'primary' }) {
  return (
    <a href={href} className={`btn btn--${variant}`}>
      <span>{children}</span>
      <Arrow />
    </a>
  )
}
