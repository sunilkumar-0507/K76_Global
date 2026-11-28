import Lenis from 'lenis'

let lenis = null

export const getLenis = () => lenis

/** Inertial smooth scrolling + smooth in-page anchor navigation. */
export function initSmoothScroll() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const hash = a.getAttribute('href')
    const target = hash.length > 1 ? document.querySelector(hash) : null
    if (!target) return
    e.preventDefault()
    if (lenis) lenis.scrollTo(target, { duration: 1.6 })
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    history.replaceState(null, '', hash)
  }
  document.addEventListener('click', onClick)

  let id = null
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 })
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
  }

  return () => {
    document.removeEventListener('click', onClick)
    if (id) cancelAnimationFrame(id)
    lenis?.destroy()
    lenis = null
  }
}
