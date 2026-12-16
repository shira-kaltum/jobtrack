import Modal from '../Modal/Modal.jsx'
import { CompanyLogo } from '../ApplicationCard/ApplicationCard.jsx'
import Icon from '../Icon.jsx'
import './UpdateSheet.css'

/**
 * The glass window for updating one application: a band of soft pastel blobs on top with the
 * company logo, "עדכון ל-<company>", the role and an X, and the content below.
 * Used by the update window on an application page and by the suggestion on the update page.
 *
 * Props: app, titleId (id of the heading, for screen readers), onClose, children
 */
export default function UpdateSheet({ app, titleId, onClose, children }) {
  return (
    <Modal flush labelledBy={titleId} onClose={onClose}>
      <header className="update-sheet-band">
        <span className="update-sheet-logo">
          <CompanyLogo company={app.company} />
        </span>
        <div className="update-sheet-heading">
          <h2 id={titleId} className="update-sheet-title">
            עדכון ל-{app.company}
          </h2>
          <p className="update-sheet-role">{app.role}</p>
        </div>
        <button type="button" className="update-sheet-close" onClick={onClose} aria-label="סגירה">
          <Icon name="close" strokeWidth={2} />
        </button>
      </header>

      <div className="update-sheet-body">{children}</div>
    </Modal>
  )
}
