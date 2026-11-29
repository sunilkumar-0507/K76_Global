import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Splash from './components/Splash'
import Nav from './components/Nav'
import TireTracks from './components/TireTracks'
import Hero from './components/Hero'
import Banner from './components/Banner'
import About from './components/About'
import { ServiceSector } from './components/Services'
import Combination from './components/Combination'
import { Why, Process, Industries } from './components/Approach'
import { GlobalReach, Portfolio, FinalCTA, Contact } from './components/Closing'
import { initSmoothScroll } from './lib/smoothScroll'
import { statements, marketing, software } from './data/content'

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <Splash />
      <div className="asphalt" aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <Nav />
      <main className="page">
        <TireTracks />
        <Hero />
        <Banner text={statements[0]} i={0} />
        <About />
        <Banner text={statements[1]} i={1} />
        <ServiceSector data={marketing} shape="a" />
        <Banner text={statements[2]} i={2} />
        <ServiceSector data={software} shape="b" reverse />
        <Banner text={statements[3]} i={3} />
        <Combination />
        <Why />
        <Banner text={statements[4]} i={4} />
        <Process />
        <Industries />
        <GlobalReach />
        <Portfolio />
        <Banner text={statements[5]} i={5} />
        <FinalCTA />
        <Contact />
      </main>
    </MotionConfig>
  )
}
