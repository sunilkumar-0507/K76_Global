import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * One fixed, continuous scene behind every section. Its light drifts and
 * shifts colour with scroll progress, so the page reads as a single film
 * instead of separate blocks.
 */
export default function Backdrop() {
  const { scrollYProgress } = useScroll()
  const stops = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1]

  const c1 = useTransform(scrollYProgress, stops, [
    'rgba(225, 29, 46,0.14)',
    'rgba(150, 12, 24,0.11)',
    'rgba(214, 217, 224,0.08)',
    'rgba(225, 29, 46,0.14)',
    'rgba(150, 12, 24,0.11)',
    'rgba(214, 217, 224,0.07)',
    'rgba(225, 29, 46,0.13)',
    'rgba(150, 12, 24,0.14)',
  ])
  const c2 = useTransform(scrollYProgress, stops, [
    'rgba(150, 12, 24,0.10)',
    'rgba(225, 29, 46,0.09)',
    'rgba(225, 29, 46,0.08)',
    'rgba(150, 12, 24,0.10)',
    'rgba(225, 29, 46,0.10)',
    'rgba(150, 12, 24,0.09)',
    'rgba(214, 217, 224,0.07)',
    'rgba(225, 29, 46,0.11)',
  ])
  const x1 = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['60%', '-10%', '55%', '0%', '30%'])
  const y1 = useTransform(scrollYProgress, [0, 0.5, 1], ['-20%', '10%', '-10%'])
  const x2 = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], ['-20%', '50%', '-15%', '55%', '10%'])
  const starsY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])

  const g1 = useTransform(c1, (c) => `radial-gradient(circle, ${c}, transparent 62%)`)
  const g2 = useTransform(c2, (c) => `radial-gradient(circle, ${c}, transparent 62%)`)

  return (
    <div className="backdrop" aria-hidden="true">
      <motion.div className="backdrop__stars" style={{ y: starsY }} />
      <motion.div className="backdrop__light backdrop__light--a" style={{ x: x1, y: y1, background: g1 }} />
      <motion.div className="backdrop__light backdrop__light--b" style={{ x: x2, background: g2 }} />
      <div className="backdrop__vignette" />
    </div>
  )
}
