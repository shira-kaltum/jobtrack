import { Link } from 'react-router-dom'
import AppLayout from '../components/AppLayout/AppLayout.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import PaperPlane from '../components/PaperPlane/PaperPlane.jsx'
import './NotFoundPage.css'

// Where the user probably wanted to go
const PLACES = [
  { to: '/home', title: 'המסלול שלי', text: 'המועמדויות שלך והראיונות הקרובים' },
  { to: '/update', title: 'זיהוי ועדכון', text: 'הדבקת מייל או הודעה שקיבלת' },
  { to: '/applications/new', title: 'הוספת מועמדות', text: 'משרה ששלחת אליה קורות חיים' },
]

/** 404: a plane circling, lost; a short message and links to the main places, instead of an empty screen */
export default function NotFoundPage() {
  return (
    <AppLayout title="העמוד לא נמצא">
      <div className="not-found">
        <div className="not-found-art">
          <PaperPlane pose="circle" className="not-found-plane" />
          <p className="not-found-code" aria-hidden="true">
            404
          </p>
        </div>
        <h2 className="not-found-title">המטוס הזה הלך לאיבוד.</h2>
        <p className="not-found-text">הקישור כנראה ישן. אפשר להמשיך מכאן:</p>
        <ul className="not-found-places">
          {PLACES.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className="not-found-place glass">
                <span className="not-found-place-text">
                  <strong className="not-found-place-title">{p.title}</strong>
                  {p.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <RecentUpdates limit={3} id="not-found-recent-title" className="not-found-recent" />
      </div>
    </AppLayout>
  )
}