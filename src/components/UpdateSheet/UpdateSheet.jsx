import Modal from '../Modal/Modal.jsx'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import './UpdateSheet.css'

/**
 * The glass window for updating an application: a band of soft pastel blobs on top with the
 * company logo, "עדכון ל-<company>", the role and an X, and the content below.
 * Used by the update window on an application page and by the update page.
 *
 * Props:
 * - app: the application. Without it the band shows `title`/`subtitle` with `icon` (default: alert, for "no company found").
 * - titleId: id of the heading (for screen readers)
 * - onClose, children
 */
export default function UpdateSheet({ app, title, subtitle, icon = 'alert', titleId, onClose, children }) {
  return (
    <Modal flush labelledBy={titleId} onClose={onClose}>
      <header className="update-sheet-band">
        <span className="update-sheet-logo">
          {app ? (
            <CompanyLogo company={app.company} />
          ) : (
            <span className={`update-sheet-alert ${icon === 'alert' ? '' : 'is-neutral'}`} aria-hidden="true">
              <Icon name={icon} strokeWidth={1.8} />
            </span>
          )}
        </span>
        <div className="update-sheet-heading">
          <h2 id={titleId} className="update-sheet-title">
            {app ? `עדכון ל-${app.company}` : title}
          </h2>
          <p className="update-sheet-role">{app ? app.role : subtitle}</p>
        </div>
        <button type="button" className="update-sheet-close" onClick={onClose} aria-label="סגירה">
          <Icon name="close" strokeWidth={2} />
        </button>
      </header>

      <div className="update-sheet-body">{children}</div>
    </Modal>
  )
}
