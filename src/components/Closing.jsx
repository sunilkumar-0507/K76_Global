import { lazy, Suspense, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from './Nav'
import { Button, Eyebrow, Reveal, SplitTitle, Arrow } from './motion'
import { sendEnquiry } from '../lib/sendEnquiry'
import { markets, globeMarkers, globeArcs, workCategories, budgets, nav } from '../data/content'

const Globe = lazy(() => import('./Globe'))

const ease = [0.22, 1, 0.36, 1]

export function GlobalReach() {
  return (
    <section className="section reach">
      <div className="container reach__grid">
        <div className="reach__copy">
          <Eyebrow>THINK GLOBAL. BUILD WITHOUT BOUNDARIES.</Eyebrow>
          <SplitTitle className="h2" text="One Partner. A World of Possibilities." accent={[3, 4, 5]} />
          <Reveal>
            <p className="lead">Great ideas have no geographical boundaries.</p>
            <p className="muted">
              We collaborate with ambitious businesses across international markets, delivering digital strategies and
              technology solutions designed for a connected world.
            </p>
          </Reveal>
          <ul className="markets">
            {markets.map((m, i) => (
              <motion.li
                key={m}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.06, ease }}
              >
                {m}
              </motion.li>
            ))}
          </ul>
          <Reveal as="p" className="reach__tag" delay={0.3}>
            Different markets. Different opportunities. One shared ambition to grow.
          </Reveal>
        </div>
        <Reveal className="reach__globe" y={60}>
          <Suspense fallback={null}>
            <Globe markers={globeMarkers} arcs={globeArcs} showLabels speed={0.08} startLon={40} />
          </Suspense>
        </Reveal>
      </div>
    </section>
  )
}

const patterns = ['pat--grid', 'pat--rings', 'pat--waves', 'pat--nodes']

export function Portfolio() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <Eyebrow tone="violet">SELECTED WORK</Eyebrow>
        <div className="work__head">
          <SplitTitle className="h2" text="Ideas Into Execution. Execution Into Impact." accent={[3, 4, 5]} />
          <Reveal>
            <p className="muted">
              Explore our approach to building digital experiences, developing software and creating marketing
              solutions.
            </p>
            {/* Point this at the portfolio page once genuine case studies are published. */}
            <Button href="#contact" variant="ghost">
              EXPLORE OUR WORK
            </Button>
          </Reveal>
        </div>

        <ul className="work__grid">
          {workCategories.map(([name, desc], i) => (
            <motion.li
              key={name}
              className="work__card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease }}
            >
              <div className={`work__art ${patterns[i]}`} aria-hidden="true">
                <span className="work__art-glow" />
              </div>
              <div className="work__body">
                <span className="work__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <span className="work__more">
                  Case studies coming soon <Arrow />
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function FinalCTA() {
  return (
    <section className="final">
      <div className="final__rings" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} style={{ animationDelay: `${i * -1.3}s` }} />
        ))}
      </div>
      <div className="container final__inner">
        <Eyebrow tone="gold">YOUR NEXT CHAPTER STARTS NOW</Eyebrow>
        <SplitTitle as="h2" className="h1 center" text="Don't Just Imagine What's Possible. Build It." accent={[5, 6]} />
        <Reveal delay={0.15}>
          <p className="lead center">Your next business opportunity could start with one conversation.</p>
          <p className="muted center final__body">
            Whether you want to accelerate your digital growth or develop your next software solution, K76 Global is
            ready to explore what's possible with you.
          </p>
          <p className="final__kicker">LET'S CREATE SOMETHING MEANINGFUL</p>
          <div className="btn-row center">
            <Button href="#contact">START A CONVERSATION</Button>
            <Button href="#contact" variant="ghost">
              BOOK A DISCOVERY CALL
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const empty = {
  name: '',
  email: '',
  company: '',
  country: '',
  website: '',
  interest: '',
  budget: '',
  description: '',
}

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your business email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (!v.country.trim()) e.country = 'Please enter your country.'
  if (v.website && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(v.website)) e.website = 'Please enter a valid URL.'
  if (!v.interest) e.interest = 'Please choose what you are interested in.'
  if (!v.description.trim()) e.description = 'Tell us a little about your project.'
  return e
}

function Field({ id, label, error, optional, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {children}
      {error && (
        <span className="field__error" id={`${id}-err`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [sendError, setSendError] = useState('')
  const [botcheck, setBotcheck] = useState(false)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    setSendError('')
    try {
      await sendEnquiry(values, { botcheck })
      setStatus('sent')
    } catch (err) {
      console.error('Enquiry failed:', err)
      setSendError(err.message)
      setStatus('error')
    }
  }

  const aria = (k) => ({ id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `f-${k}-err` : undefined })

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Eyebrow>CONTACT</Eyebrow>
          <SplitTitle className="h2" text="Tell Us What You're Planning." accent={[4]} />
          <Reveal>
            <p className="muted">Let's understand your requirements and explore how we can help.</p>
          </Reveal>
        </div>

        <Reveal className="contact__panel" y={50}>
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="done"
                className="contact__done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease }}
                role="status"
              >
                <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
                  <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeWidth="2" opacity=".35" />
                  <motion.path
                    d="M17 29l7 7 15-16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                  />
                </svg>
                <h3>Enquiry received</h3>
                <p>Thank you for considering K76 Global. Our team will review your enquiry and get in touch.</p>
                <button
                  className="btn btn--ghost btn--small"
                  onClick={() => {
                    setValues(empty)
                    setStatus('idle')
                  }}
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" className="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -10 }}>
                <Field id="f-name" label="Full Name" error={errors.name}>
                  <input {...aria('name')} autoComplete="name" value={values.name} onChange={set('name')} />
                </Field>
                <Field id="f-email" label="Business Email" error={errors.email}>
                  <input {...aria('email')} type="email" autoComplete="email" value={values.email} onChange={set('email')} />
                </Field>
                <Field id="f-company" label="Company Name" optional>
                  <input {...aria('company')} autoComplete="organization" value={values.company} onChange={set('company')} />
                </Field>
                <Field id="f-country" label="Country" error={errors.country}>
                  <input {...aria('country')} autoComplete="country-name" value={values.country} onChange={set('country')} />
                </Field>
                <Field id="f-website" label="Website URL" error={errors.website} optional>
                  <input {...aria('website')} type="url" inputMode="url" placeholder="https://" value={values.website} onChange={set('website')} />
                </Field>
                <Field id="f-budget" label="Estimated Project Budget" optional>
                  <select {...aria('budget')} value={values.budget} onChange={set('budget')}>
                    <option value="">Select a range</option>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </Field>

                <fieldset className={`field field--full chips ${errors.interest ? 'has-error' : ''}`}>
                  <legend>Interested In</legend>
                  <div className="chips__row">
                    {['Digital Marketing', 'Software Development', 'Both'].map((opt, i) => (
                      <label key={opt} className={`chip ${values.interest === opt ? 'is-on' : ''}`}>
                        <input
                          type="radio"
                          name="interest"
                          id={i === 0 ? 'f-interest' : undefined}
                          value={opt}
                          checked={values.interest === opt}
                          onChange={set('interest')}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                  {errors.interest && (
                    <span className="field__error" role="alert">
                      {errors.interest}
                    </span>
                  )}
                </fieldset>

                <div className="field--full">
                  <Field id="f-description" label="Project Description" error={errors.description}>
                    <textarea {...aria('description')} rows={5} value={values.description} onChange={set('description')} />
                  </Field>
                </div>

                {/* Honeypot: hidden from people, filled in by spam bots */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hp"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />

                {status === 'error' && (
                  <p className="form__error field--full" role="alert">
                    Sorry, your enquiry couldn't be sent. Please try again in a moment.
                    {import.meta.env.DEV && sendError ? <small> ({sendError})</small> : null}
                  </p>
                )}

                <button type="submit" className="btn btn--primary btn--block field--full" disabled={status === 'sending'}>
                  <span>{status === 'sending' ? 'SENDING…' : 'SEND YOUR ENQUIRY'}</span>
                  <Arrow />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__brand">
          <p className="footer__mega" aria-hidden="true">
            K76 <span className="grad-text">GLOBAL</span>
          </p>
          <p className="footer__tagline">BUILD. MARKET. SCALE.</p>
          <p className="muted">Your Global Digital Growth & Technology Partner.</p>
        </div>
        <div className="footer__cols">
          <div className="footer__logo">
            <Logo />
          </div>
          <nav aria-label="Footer">
            <h4>Explore</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h4>Our Expertise</h4>
            <ul>
              <li><a href="#services">Digital Marketing</a></li>
              <li><a href="#software">Software Development</a></li>
              <li><a href="#software">AI & Automation</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 K76 Global. All Rights Reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
