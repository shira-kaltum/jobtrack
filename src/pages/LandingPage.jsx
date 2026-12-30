import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import MessDemo, { MessPiece, StoryCard } from '../components/MessDemo/MessDemo.jsx'
import Logo from '../components/Logo/Logo.jsx'
import { STEP_CARD, STEP_MESSAGE } from '../data/messStories.js'
import { useReveal } from '../hooks/useReveal.js'
import { cssNumber, onScrollFrame, prefersReducedMotion } from '../utils/motion.js'
import './LandingPage.css'

// "איך זה עובד": one small story in three steps – the same WhatsApp from Monday
const STEPS = [
  {
    title: 'מדביקים',
    text: 'מעתיקים את ההודעה, מכל מקום שהיא הגיעה.',
    art: <MessPiece kind="whatsapp" parts={STEP_MESSAGE.map(({ text }) => ({ text }))} />,
  },
  {
    title: 'ג׳ובטרק מזהה',
    text: 'החברה, השלב והתאריך מסומנים בתוך ההודעה.',
    art: (
      <>
        <MessPiece kind="whatsapp" parts={STEP_MESSAGE} clean />
        <span className="landing-step-found">
          <span>חברה: Monday</span>
          <span>שלב: שיחה</span>
          <span>מחר 14:00</span>
        </span>
      </>
    ),
  },
  {
    title: 'את מאשרת',
    text: 'בלחיצה אחת הכל נכנס לכרטיס של המועמדות.',
    art: <StoryCard story={STEP_CARD} checked />,
  },
]

/**
 * The landing page, around one idea: the search is scattered and tiring – emails, WhatsApps, calls
 * and notes everywhere – and JobTrack puts it all in one tidy place. From mess to order.
 * The demo (MessDemo), "איך זה עובד" in three steps (revealed while scrolling), and one closing line.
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
        <Logo to="/" />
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

          {/* A wrapper: useReveal adds its class here, and the demo changes its own classes every phase */}
          <div className="landing-hero" data-reveal>
            <MessDemo />
          </div>

          <div className="landing-actions" data-reveal>
            <Button to="/register" className="landing-cta">
              לסדר את החיפוש שלי
            </Button>
            <p className="landing-login">
              כבר יש לי חשבון · <Link to="/login" className="landing-login-link">כניסה</Link>
            </p>
          </div>
        </section>

        <section className="landing-how" aria-labelledby="landing-how-title">
          <h2 id="landing-how-title" className="landing-how-title" data-reveal>
            איך זה עובד
          </h2>
          <ol className="landing-steps">
            {STEPS.map((step, i) => (
              <li key={step.title} className="landing-step" data-reveal>
                <div className="landing-step-art" aria-hidden="true">
                  {step.art}
                </div>
                <h3 className="landing-step-title">
                  <span className="landing-step-number">{i + 1}.</span> {step.title}
                </h3>
                <p className="landing-step-text">{step.text}</p>
              </li>
            ))}
          </ol>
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
