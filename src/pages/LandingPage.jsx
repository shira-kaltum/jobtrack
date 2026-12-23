import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Icon from '../components/Icon.jsx'
import FeatureList from '../components/FeatureList/FeatureList.jsx'
import './LandingPage.css'

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Top: peach background, pastel shapes and tilted example notes (decorative) */}
      <div className="landing-hero" aria-hidden="true">
        <span className="landing-shape landing-shape-blush" />
        <span className="landing-shape landing-shape-butter" />

        <span className="landing-note landing-note-wix">
          <strong className="landing-note-company">Wix</strong> · זומנת לראיון
        </span>
        <span className="landing-note landing-note-monday">Monday · שיחה</span>
        <span className="landing-note landing-note-fiverr">Fiverr · הוגש</span>
      </div>

      {/* Bottom: title, explanation and actions */}
      <main className="landing-body">
        <h1 className="landing-title">
          כל החיפוש.
          <br />
          מקום אחד.
        </h1>
        <p className="landing-text">
          מדביקים הודעה ממייל, וואטסאפ או שיחה, וג'ובטרק מציע לאיזה שלב לעדכן.
        </p>

        {/* Desktop only: there is room to explain a little more */}
        <FeatureList className="landing-features" />

        <div className="landing-actions">
          <Button to="/register" fullWidth icon={<Icon name="chevronLeft" strokeWidth={2} />} iconPosition="end">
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
