import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import MessDemo from '../components/MessDemo/MessDemo.jsx'
import HowItWorks from '../components/HowItWorks/HowItWorks.jsx'
import Logo from '../components/Logo/Logo.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { cssNumber, onScrollFrame, prefersReducedMotion } from '../utils/motion.js'
import './LandingPage.css'

/**
 * The landing page, around one idea: the search is scattered and tiring – emails, WhatsApps, calls
 * and notes everywhere – and JobTrack puts it all in one tidy place. From mess to order.
 * At the top, next to the title: "איך זה עובד" (HowItWorks: choose a step and the window shows it, or
 * the steps change by themselves); under it the demo from mess to order (MessDemo); one closing line.
 */
export default function LandingPage() {
  const pageRef = useRef(null)
  // The parts are revealed one after another, and while scrolling to them ([data-reveal])
  useReveal(pageRef)

  // Parallax: the demo moves a little against the scroll (--parallax-strength)
  useEffect(() => {
    const page = pageRef.current
    if (!page || prefersReducedMotion()) return undefined
    const strength = cssNumber('--parallax-strength')
    return onScrollFrame((y) => page.style.setProperty('--parallax-y', `${(-y * strength).toFixed(1)}px`))
  }, [])

  return (
    <div className="landing" ref={pageRef}>
      <header className="landing-header">
        <Logo to="/" animated />
      </header>

      <main className="landing-body">
        {/* Title, sentence, the demo and the actions.
            Phone: the demo is under the title; desktop: it fills the other side. */}
        <section className="landing-top">
          <h1 className="landing-title" data-reveal>
            כל החיפוש.
            <br />
            במקום אחד.
          </h1>
          <p className="landing-text" data-reveal>
            מיילים, וואטסאפים, שיחות ופתקים. מדביקים, וג׳ובטרק מסדרת.
          </p>

          {/* "איך זה עובד" right at the top: seen at once, without scrolling */}
          <section className="landing-hero" aria-labelledby="landing-how-title" data-reveal>
            <h2 id="landing-how-title" className="visually-hidden">
              איך זה עובד
            </h2>
            <HowItWorks hero />
          </section>

          <div className="landing-actions" data-reveal>
            <Button to="/register" className="landing-cta">
              לסדר את החיפוש שלי
            </Button>
            <p className="landing-login">
              כבר יש לי חשבון · <Link to="/login" className="landing-login-link">כניסה</Link>
            </p>
          </div>
        </section>

        {/* From mess to order, under the top */}
        <section className="landing-how landing-mess" aria-labelledby="landing-mess-title">
          <h2 id="landing-mess-title" className="landing-how-title" data-reveal>
            ככה נראה חיפוש עבודה. ככה נראה ג׳ובטרק.
          </h2>
          {/* A wrapper: useReveal adds its class here, and the demo changes its own classes every phase */}
          <div className="landing-mess-demo" data-reveal>
            <MessDemo />
          </div>
        </section>

        <section className="landing-end" data-reveal>
          <p className="landing-end-text">אין יותר מה לזכור בראש.</p>
          <Button to="/register" className="landing-cta">
            לסדר את החיפוש שלי
          </Button>
        </section>
      </main>
    </div>
  )
}
