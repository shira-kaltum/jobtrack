import { Link } from 'react-router-dom'
import Button from '../components/Button/Button.jsx'
import Icon from '../components/Icon.jsx'
import FeatureList from '../components/FeatureList/FeatureList.jsx'
import LandingDemo from '../components/LandingDemo/LandingDemo.jsx'
import './LandingPage.css'

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Title, explanation, a live preview of the app and the actions.
          Phone: the preview is under the title; desktop: it fills the other side. */}
      <main className="landing-body">
        <h1 className="landing-title">
          כל החיפוש.
          <br />
          מקום אחד.
        </h1>
        <p className="landing-text">
          מדביקים הודעה ממייל, וואטסאפ או שיחה, וג'ובטרק מציע לאיזה שלב לעדכן.
        </p>

        <LandingDemo className="landing-hero" />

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
