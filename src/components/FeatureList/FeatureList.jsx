import './FeatureList.css'

// What JobTrack does, in three short lines (landing page and the login / register pages on desktop)
const FEATURES = [
  {
    title: 'מדביקים, וג׳ובטרק מזהה',
    text: 'הודעה ממייל, וואטסאפ או שיחה הופכת לעדכון שלב, רק אחרי האישור שלך.',
  },
  {
    title: 'כל המסלול במקום אחד',
    text: 'המועמדויות, השלבים ואנשי הקשר, בלי לחפש במייל ובוואטסאפ.',
  },
  {
    title: 'תזכורות למעקב',
    text: 'חברה לא ענתה שבוע? ג׳ובטרק יזכיר לך לשלוח הודעה.',
  },
]

/** Three features, a bold title and one line each (no decorative icons). Props: className (others go to the list) */
export default function FeatureList({ className = '', ...rest }) {
  return (
    <ul className={`features ${className}`} {...rest}>
      {FEATURES.map((f) => (
        <li key={f.title} className="feature">
          <span className="feature-text">
            <strong className="feature-title">{f.title}</strong>
            {f.text}
          </span>
        </li>
      ))}
    </ul>
  )
}
