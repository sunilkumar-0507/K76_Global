import React from 'react'
import ReactDOM from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import Car from '../../../src/components/Car'

/*
 * K76 Global social covers — "race car + number" art direction.
 * One page, three layouts (?v=pole | finish | board). The viewport is the
 * canvas, so units are vw/vh and every layout adapts from 2.6:1 to 6:1.
 * All covers keep the bottom-left ~24% clear for the platform's profile photo.
 */

const variant = new URLSearchParams(location.search).get('v') || 'pole'
document.documentElement.dataset.v = variant
const ratio = innerWidth / innerHeight
document.documentElement.dataset.shape = ratio > 5 ? 'ultrawide' : ratio < 2.9 ? 'narrow' : 'wide'

function Wordmark() {
  return (
    <div className="mark">
      <img src="/k76-wordmark.png" alt="K76" />
      <span>GLOBAL</span>
    </div>
  )
}

function Tagline() {
  return (
    <h1 className="tag">
      <span>WE BUILD.</span> <span className="outline">WE MARKET.</span> <span>WE SCALE.</span>
    </h1>
  )
}

const Sub = () => <p className="sub">DIGITAL GROWTH × SOFTWARE INNOVATION</p>

const Streaks = () => (
  <div className="streaks">
    {[14, 26, 38, 55, 68, 80].map((t, i) => (
      <span key={t} style={{ top: `${t}%`, left: `${(i * 17) % 60}%`, width: `${22 + ((i * 11) % 18)}%` }} />
    ))}
  </div>
)

function Pole() {
  return (
    <>
      <Streaks />
      <div className="num">76</div>
      <div className="copy">
        <Wordmark />
        <Tagline />
        <Sub />
      </div>
      <div className="car">
        <Car />
      </div>
      <div className="startline" />
    </>
  )
}

function Finish() {
  return (
    <>
      <Streaks />
      <div className="num">76</div>
      <div className="finishline" />
      <div className="car">
        <Car />
      </div>
      <div className="copy">
        <Wordmark />
        <Tagline />
        <Sub />
      </div>
    </>
  )
}

function Board() {
  return (
    <>
      <Streaks />
      <div className="board">
        <span className="kerb" />
        <div className="board__text">
          WE BUILD. <i>WE MARKET.</i> WE SCALE.
        </div>
        <span className="kerb" />
      </div>
      <div className="num">76</div>
      <div className="car">
        <Car />
      </div>
      <div className="copy">
        <Wordmark />
        <Sub />
      </div>
    </>
  )
}

const views = { pole: Pole, finish: Finish, board: Board }
const View = views[variant] || Pole

ReactDOM.createRoot(document.getElementById('root')).render(
  <MotionConfig reducedMotion="always">
    <main className={`banner banner--${variant}`}>
      <View />
    </main>
  </MotionConfig>,
)
