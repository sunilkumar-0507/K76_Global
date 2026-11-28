import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Backdrop from './components/Backdrop'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Vision from './components/Vision'
import { ServiceSection } from './components/Services'
import Combination from './components/Combination'
import { Why, Process, Industries } from './components/Approach'
import { GlobalReach, Portfolio, FinalCTA, Contact, Footer } from './components/Closing'
import { Statement } from './components/motion'
import { initSmoothScroll } from './lib/smoothScroll'
import { statements, marketing, software } from './data/content'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <div className="noise" aria-hidden="true" />
      <Nav />
      <main className="page">
        <Hero />
        <Statement index={1} text={statements[0]} />
        <Vision />
        <Statement index={2} text={statements[1]} />
        <ServiceSection data={marketing} tone="gold" />
        <Statement index={3} text={statements[2]} />
        <ServiceSection data={software} tone="cyan" reverse />
        <Statement index={4} text={statements[3]} />
        <Combination />
        <Why />
        <Statement index={5} text={statements[4]} />
        <Process />
        <Industries />
        <GlobalReach />
        <Portfolio />
        <Statement index={6} text={statements[5]} />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
