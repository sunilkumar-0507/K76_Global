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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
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
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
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
