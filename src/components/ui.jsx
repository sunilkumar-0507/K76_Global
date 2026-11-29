import { Fragment } from 'react'
import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

/** Fade + rise into view once. */
export function Reveal({ as = 'div', children, className, delay = 0, y = 40, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Masked word-by-word headline. Words listed in `outline` render as hollow type. */
export function SplitTitle({ text, as = 'h2', className = '', outline = [], delay = 0 }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.05, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="mask" aria-hidden="true">
            <motion.span
              className={outline.includes(i) ? 'is-outline' : undefined}
              variants={{
                hidden: { y: '110%', skewX: -12 },
                show: { y: '0%', skewX: 0, transition: { duration: 0.8, ease } },
              }}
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

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
      <path d="M0 6h16M11 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

export function Button({ href, children, variant = 'solid' }) {
  return (
    <a href={href} className={`btn btn--${variant}`}>
      <span>{children}</span>
      <Arrow />
    </a>
  )
}

/** Section label styled like a timing-screen sector marker. */
export function Sector({ children }) {
  return (
    <p className="sector">
      <span className="sector__flag" aria-hidden="true" />
      <span className="sector__text">{children}</span>
    </p>
  )
}
