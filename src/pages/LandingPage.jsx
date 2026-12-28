import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import FeatureList from '../components/FeatureList/FeatureList.jsx'
import LandingDemo from '../components/LandingDemo/LandingDemo.jsx'
import Logo from '../components/Logo/Logo.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { cssNumber, onScrollFrame, prefersReducedMotion } from '../utils/motion.js'
import './LandingPage.css'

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

  return (
    <div className="landing" ref={pageRef}>
      <header className="landing-header">
        <Logo to="/" />
      </header>

      {/* Title, explanation, a live preview of the app and the actions.
          Phone: the preview is under the title; desktop: it fills the other side. */}
      <main className="landing-body">
        <h1 className="landing-title" data-reveal>
          כל החיפוש.
          <br />
          מקום אחד.
        </h1>
        <p className="landing-text" data-reveal>
          מדביקים הודעה ממייל, וואטסאפ או שיחה, וג'ובטרק מציע לאיזה שלב לעדכן.
        </p>

        <LandingDemo className="landing-hero" data-reveal />

        {/* Desktop only: there is room to explain a little more */}
        <FeatureList className="landing-features" data-reveal />

        <div className="landing-actions" data-reveal>
          <Button to="/register" fullWidth>
            בואי נתחיל
          </Button>
          <p className="landing-login">
            כבר יש לי חשבון · <Link to="/login" className="landing-login-link">כניסה</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
