import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import FeatureList from '../components/FeatureList/FeatureList.jsx'
import FlightPath from '../components/FlightPath/FlightPath.jsx'
import LandingDemo from '../components/LandingDemo/LandingDemo.jsx'
import Logo from '../components/Logo/Logo.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { cssNumber, onScrollFrame, prefersReducedMotion } from '../utils/motion.js'
import './LandingPage.css'

const STOP_LABELS = ['הגשה', 'שיחה', 'ראיון', 'הצעה']

// A part's box inside the page, from offsets (so the reveal's motion and the parallax do not count)
function boxOf(el, page) {
  let x = 0
  let y = 0
  for (let node = el; node && node !== page; node = node.offsetParent) {
    x += node.offsetLeft
    y += node.offsetTop
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

/*
 * The flight line of the landing page, built on the page's own layout:
 * - Desktop: it comes down the gap between the text and the preview, with a stop next to the title,
 *   the text, the features and the button.
 * - Phone (shorter and simpler): across between the text and the preview, down its side, and across
 *   again above the button, two stops on each crossing.
 * rest: where the line stops after the take-off; scrolling draws the rest.
 */
function buildWay(page) {
  const part = (selector) => boxOf(page.querySelector(selector), page)
  const title = part('.landing-title')
  const text = part('.landing-text')
  const hero = part('.landing-hero')
  const button = part('.landing-actions .button')
  const width = page.offsetWidth
  const height = page.offsetHeight
  const middle = (b) => b.y + b.h / 2

  if (window.matchMedia('(min-width: 1024px)').matches) {
    const features = part('.landing-features')
    const left = Math.max(title.x + title.w, text.x + text.w)
    const right = hero.x
    const x = (left + right) / 2
    const sway = Math.max(4, Math.min(20, (right - left) / 2 - 32))
    const marks = [middle(title), middle(text), middle(features), middle(button)]
    const points = [[x + sway, Math.max(16, title.y - 64)]]
    const stops = []
    marks.forEach((y, i) => {
      const before = i === 0 ? title.y - 16 : (marks[i - 1] + y) / 2
      points.push([x + (i % 2 ? sway : -sway), before])
      stops.push({ at: points.length, label: STOP_LABELS[i], side: 'left' })
      points.push([x, y])
    })
    points.push([x - sway, button.y + button.h + 40])
    return { width, height, points, stops, rest: stops[0].at }
  }

  const top = (text.y + text.h + hero.y) / 2
  const bottom = (hero.y + hero.h + button.y) / 2
  const edge = hero.x / 2
  const points = [
    [width - edge - 8, top - 4],
    [width * 0.72, top + 2],
    [width * 0.5, top - 3],
    [width * 0.28, top + 2],
    [edge + 24, top + 8],
    [edge + 2, top + 48],
    [edge, middle(hero)],
    [edge + 2, bottom - 48],
    [edge + 24, bottom - 8],
    [width * 0.28, bottom + 2],
    [width * 0.5, bottom - 3],
    [width * 0.72, bottom + 2],
    [width - edge - 24, bottom - 4],
  ]
  const stops = [1, 3, 9, 11].map((at, i) => ({ at, label: STOP_LABELS[i], side: 'above' }))
  return { width, height, points, stops, rest: 3 }
}

export default function LandingPage() {
  const pageRef = useRef(null)
  // The parts are revealed one after another, and while scrolling to them ([data-reveal])
  useReveal(pageRef)

  // Parallax: the preview panel moves a little against the scroll (--parallax-strength)
  useEffect(() => {
    const page = pageRef.current
    if (!page || prefersReducedMotion()) return undefined
    const strength = cssNumber('--parallax-strength')
    return onScrollFrame((y) => page.style.setProperty('--parallax-y', `${(-y * strength).toFixed(1)}px`))
  }, [])

  // The way, measured again when the page changes size
  const [way, setWay] = useState(null)
  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return undefined
    const measure = () => setWay(buildWay(page))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(page)
    return () => observer.disconnect()
  }, [])

  // How much is drawn: on load the plane takes off and draws up to `rest`; scrolling draws the rest.
  // A page that does not scroll (or reduced motion) gets the whole line.
  const [scrolled, setScrolled] = useState(0)
  useEffect(
    () =>
      onScrollFrame((y) => {
        const room = document.documentElement.scrollHeight - window.innerHeight
        setScrolled(room < 80 ? 1 : Math.min(1, y / (room * 0.8)))
      }),
    [],
  )
  const last = way ? way.points.length - 1 : 0
  const reached = prefersReducedMotion() ? last : way ? way.rest + (last - way.rest) * scrolled : 0

  return (
    <div className="landing" ref={pageRef}>
      {way && (
        <FlightPath
          className="landing-flight"
          width={way.width}
          height={way.height}
          points={way.points}
          stops={way.stops}
          startAt={0}
          progressAt={Math.max(reached, way.rest)}
          pace="distance"
          duration="--journey-draw-page"
          delay="--motion-enter"
          wobble={2}
          seed={9}
        />
      )}

      <header className="landing-header">
        <Logo to="/" />
      </header>

      {/* Title, explanation, a live preview of the app and the actions.
          Phone: the preview is under the title; desktop: it fills the other side. */}
      <main className="landing-body">
        <h1 className="landing-title" data-reveal>
          כל הגשה
          <br />
          היא טיסה.
        </h1>
        <p className="landing-text" data-reveal>
          מדביקים הודעה ממייל, וואטסאפ או שיחה, וג'ובטרק מציע לאיזה שלב לעדכן.
        </p>

        <LandingDemo className="landing-hero" data-reveal />

        {/* Desktop only: there is room to explain a little more */}
        <FeatureList className="landing-features" data-reveal />

        <div className="landing-actions" data-reveal>
          <Button to="/register" fullWidth>
            להתחיל את המסע
          </Button>
          <p className="landing-login">
            כבר יש לי חשבון · <Link to="/login" className="landing-login-link">כניסה</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
