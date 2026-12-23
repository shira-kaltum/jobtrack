import { Link } from 'react-router-dom'
import AppLayout from '../components/AppLayout/AppLayout.jsx'
import Icon from '../components/Icon.jsx'
import RecentUpdates from '../components/RecentUpdates/RecentUpdates.jsx'
import './NotFoundPage.css'

// Where the user probably wanted to go
const PLACES = [
  { to: '/home', icon: 'home', title: 'המסלול שלי', text: 'כל המועמדויות והאירועים הקרובים' },
  { to: '/update', icon: 'clipboard', title: 'זיהוי ועדכון', text: 'הדבקת הודעה ממעסיק' },
  { to: '/applications/new', icon: 'plus', title: 'הוספת מועמדות', text: 'מועמדות חדשה במסלול' },
]

/** 404: a short message and links to the main places, instead of an empty screen */
export default function NotFoundPage() {
  return (
    <AppLayout title="העמוד לא נמצא">
      <div className="not-found">
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h2 className="not-found-title">העמוד הזה לא קיים</h2>
        <p className="not-found-text">אולי הקישור השתנה. אפשר להמשיך מאחד המקומות האלה:</p>
        <ul className="not-found-places">
          {PLACES.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className="not-found-place glass">
                <span className="not-found-icon" aria-hidden="true">
                  <Icon name={p.icon} strokeWidth={1.8} />
                </span>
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