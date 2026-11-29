import { motion } from 'framer-motion'
import { Button, Reveal, Sector, SplitTitle, ease } from './ui'

// Two invented circuit layouts (not real-world tracks).
const circuits = {
  a: 'M60 230 L300 230 C350 230 360 190 330 165 L250 110 C230 95 240 70 265 65 L320 55 C350 50 350 20 320 20 L120 20 C80 20 60 45 75 75 L110 140 C120 160 100 175 80 170 L60 165 C35 160 25 190 35 210 C42 224 50 230 60 230 Z',
  b: 'M80 250 L250 250 C300 250 330 220 320 180 C312 150 280 150 270 125 C262 100 300 90 330 85 C365 80 370 40 340 30 L180 30 C150 30 140 55 160 75 L190 105 C205 120 190 140 170 135 L90 120 C55 113 40 140 45 170 L55 225 C58 240 66 250 80 250 Z',
}

function Circuit({ shape, name }) {
  const d = circuits[shape]
  const start = shape === 'a' ? { x: 180, y: 230 } : { x: 165, y: 250 }
  return (
    <figure className="circuit">
      <figcaption className="circuit__head">
        <span>{name}</span>
        <span className="circuit__live">
          <i /> ON TRACK
        </span>
      </figcaption>
      <svg viewBox="0 0 400 280" className="circuit__svg" aria-hidden="true">
        <path d={d} className="circuit__edge" />
        <path d={d} className="circuit__asphalt" />
        <path d={d} className="circuit__centre" />
        <motion.path
          d={d}
          className="circuit__draw"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
        {/* start / finish */}
        <g transform={`translate(${start.x - 5} ${start.y - 11})`}>
          {[0, 1, 2, 3, 4, 5].map((r) =>
            [0, 1].map((c) => (
              <rect key={`${r}${c}`} x={c * 5} y={r * 3.7} width="5" height="3.7" fill={(r + c) % 2 ? '#000' : '#fff'} />
            )),
          )}
        </g>
        <circle r="7" className="circuit__car-glow">
          <animateMotion dur="7s" repeatCount="indefinite" path={d} />
        </circle>
        <circle r="4" className="circuit__car">
          <animateMotion dur="7s" repeatCount="indefinite" path={d} />
        </circle>
      </svg>
    </figure>
  )
}

export function ServiceSector({ data, shape, reverse = false }) {
  return (
    <section id={data.id} className="section sector-sec">
      <div className={`container sector-sec__head ${reverse ? 'is-reverse' : ''}`}>
        <div className="sector-sec__copy">
          <Sector>{data.label}</Sector>
          <SplitTitle className="h2" text={data.title} outline={reverse ? [2, 3] : [3, 4]} />
          <Reveal delay={0.1}>
            <p className="lead">{data.intro}</p>
            <p className="muted">{data.body}</p>
            <Button href="#contact" variant={reverse ? 'ghost' : 'solid'}>
              {data.cta}
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.15} y={60}>
          <Circuit shape={shape} name={data.label.split('/ ')[1]} />
        </Reveal>
      </div>

      <div className="container">
        <div className="tower">
          <div className="tower__head" aria-hidden="true">
            <span>POS</span>
            <span>OUR EXPERTISE</span>
            <span className="tower__head-desc">WHAT IT DELIVERS</span>
          </div>
          <ol className="tower__list">
            {data.services.map(([name, desc], i) => (
              <motion.li
                key={name}
                className="tower__row"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease }}
              >
                <span className="tower__pos">P{i + 1}</span>
                <h3 className="tower__name">{name}</h3>
                <p className="tower__desc">{desc}</p>
                <span className="tower__tread" aria-hidden="true" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
