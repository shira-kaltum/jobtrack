import Icon from '../Icon.jsx'
import './FeatureList.css'

// What JobTrack does, in three short lines (landing page and the login / register pages on desktop)
const FEATURES = [
  {
    icon: 'clipboard',
    title: 'מדביקים, וג׳ובטרק מזהה',
    text: 'הודעה ממייל, וואטסאפ או שיחה הופכת לעדכון שלב, רק אחרי האישור שלך.',
  },
  {
    icon: 'route',
    title: 'כל המסלול במקום אחד',
    text: 'כל המועמדויות, השלבים ואנשי הקשר, בלי לחפש בין אפליקציות.',
  },
  {
    icon: 'bell',
    title: 'תזכורות למעקב',
    text: 'כשאין עדכון כמה ימים, ג׳ובטרק מזכיר לך לברר מה קורה.',
  },
]

/** Three features with an icon each. Props: className */
export default function FeatureList({ className = '' }) {
  return (
    <ul className={`features ${className}`}>
      {FEATURES.map((f) => (
        <li key={f.title} className="feature">
          <span className="feature-icon" aria-hidden="true">
            <Icon name={f.icon} strokeWidth={1.8} />
          </span>
          <span className="feature-text">
            <strong className="feature-title">{f.title}</strong>
            {f.text}
          </span>
        </li>
      ))}
    </ul>
  )
}