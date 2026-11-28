import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Button, Eyebrow, Reveal, SplitTitle } from './motion'

const ease = [0.22, 1, 0.36, 1]

/** Growth-engine visual: animated funnel → rising chart. */
function MarketingVisual() {
  const bars = [28, 42, 36, 58, 52, 74, 68, 92]
  return (
    <div className="visual visual--gold" aria-hidden="true">
      <div className="visual__chrome">
        <span />
        <span />
        <span />
        <em>growth-engine</em>
      </div>
      <div className="mv">
        <div className="mv__funnel">
          {['Reach', 'Engage', 'Convert'].map((s, i) => (
            <motion.div
              key={s}
              className="mv__stage"
              style={{ width: `${100 - i * 22}%` }}
              initial={{ opacity: 0, scaleX: 0.4 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease }}
            >
              {s}
            </motion.div>
          ))}
        </div>
        <div className="mv__chart">
          {bars.map((b, i) => (
            <motion.span
              key={i}
              className="mv__bar"
              initial={{ height: 0 }}
              whileInView={{ height: `${b}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.4 + i * 0.07, ease }}
            />
          ))}
          <svg className="mv__line" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path
              d="M0 80 L14 66 L28 70 L42 48 L56 52 L70 30 L84 34 L100 8"
              fill="none"
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: 0.6, ease }}
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

const code = [
  ['k', 'const '],
  ['f', 'product'],
  ['p', ' = '],
  ['k', 'await '],
  ['f', 'k76.build'],
  ['p', '({\n'],
  ['s', '  idea'],
  ['p', ': '],
  ['g', '"your vision"'],
  ['p', ',\n'],
  ['s', '  stack'],
  ['p', ': ['],
  ['g', '"web"'],
  ['p', ', '],
  ['g', '"mobile"'],
  ['p', ', '],
  ['g', '"ai"'],
  ['p', '],\n'],
  ['s', '  scale'],
  ['p', ': '],
  ['k', 'true'],
  ['p', ',\n});\n\n'],
  ['f', 'product'],
  ['p', '.'],
  ['f', 'launch'],
  ['p', '();'],
]
const totalChars = code.reduce((n, [, t]) => n + t.length, 0)

/** Innovation-engine visual: a code editor that types itself. */
function SoftwareVisual() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(totalChars)
      return
    }
    const id = setInterval(() => setN((c) => (c >= totalChars ? c : c + 1)), 28)
    return () => clearInterval(id)
  }, [inView])

  let left = n
  return (
    <div className="visual visual--cyan" ref={ref} aria-hidden="true">
      <div className="visual__chrome">
        <span />
        <span />
        <span />
        <em>launch.js</em>
      </div>
      <pre className="sv__code">
        {code.map(([cls, text], i) => {
          if (left <= 0) return null
          const part = text.slice(0, left)
          left -= text.length
          return (
            <span key={i} className={`tk-${cls}`}>
              {part}
            </span>
          )
        })}
        <span className="sv__caret" />
      </pre>
      <div className={`sv__status ${n >= totalChars ? 'is-live' : ''}`}>
        <span className="sv__dot" />
        {n >= totalChars ? 'Deployed · scaling' : 'Compiling…'}
      </div>
    </div>
  )
}

export function ServiceSection({ data, tone, reverse = false }) {
  const Visual = tone === 'gold' ? MarketingVisual : SoftwareVisual
  return (
    <section id={data.id} className={`section services services--${tone}`}>
      <div className={`container services__head ${reverse ? 'is-reverse' : ''}`}>
        <div className="services__copy">
          <Eyebrow tone={tone}>{data.label}</Eyebrow>
          <SplitTitle className="h2" text={data.title} />
          <Reveal delay={0.1}>
            <p className="lead">{data.intro}</p>
            <p className="muted">{data.body}</p>
            <Button href="#contact" variant={tone === 'gold' ? 'gold' : 'primary'}>
              {data.cta}
            </Button>
          </Reveal>
        </div>
        <Reveal className="services__visual" delay={0.15} y={60}>
          <Visual />
        </Reveal>
      </div>

      <div className="container">
        <Reveal as="p" className="services__label" y={12}>
          Our expertise
        </Reveal>
        <ul className="svc-grid">
          {data.services.map(([name, desc], i) => (
            <motion.li
              key={name}
              className="svc"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease }}
            >
              <span className="svc__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="svc__name">{name}</h3>
              <p className="svc__desc">{desc}</p>
              <span className="svc__glow" aria-hidden="true" />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
