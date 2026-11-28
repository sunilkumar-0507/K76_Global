import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { nav } from '../data/content'
import { getLenis } from '../lib/smoothScroll'

export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="K76 Global — home">
      <img src="/k76-logo.png" alt="" width="40" height="40" className="logo__mark" />
      <span className="logo__text">
        <strong>K76</strong> GLOBAL
      </span>
    </a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  const [active, setActive] = useState(nav[0].href)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // Active link = last section whose top has passed 40% of the viewport
      const line = window.innerHeight * 0.4
      let current = nav[0].href
      for (const n of nav) {
        const el = document.querySelector(n.href)
        if (el && el.getBoundingClientRect().top <= line) current = n.href
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = nav[nav.length - 1].href
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const lenis = getLenis()
    if (lenis) open ? lenis.stop() : lenis.start()
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <motion.div className="nav__progress" style={{ scaleX: progress }} />
      <div className="container nav__bar">
        <Logo />
        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={active === n.href ? 'is-active' : undefined}
              aria-current={active === n.href ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {active === n.href && (
                <motion.span
                  className="nav__pill"
                  layoutId="nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              <span className="nav__label">{n.label}</span>
            </a>
          ))}
          <a href="#contact" className="btn btn--small nav__mobile-cta" onClick={() => setOpen(false)}>
            Start a project
          </a>
        </nav>
        <a href="#contact" className="btn btn--small btn--ghost nav__cta">
          Start a project
        </a>
        <button
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
