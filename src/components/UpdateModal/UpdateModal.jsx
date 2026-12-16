import { useUpdateFlow } from '../../hooks/useUpdateFlow.js'
import Modal from '../Modal/Modal.jsx'
import ChannelPicker, { channelPlaceholder } from '../ChannelPicker/ChannelPicker.jsx'
import FormField from '../FormField/FormField.jsx'
import Button from '../Button/Button.jsx'
import UpdateSuggestion from '../UpdateSuggestion/UpdateSuggestion.jsx'
import Icon from '../Icon.jsx'
import './UpdateModal.css'

/**
 * "עדכון ל-<company>": paste a message for one known application, see the suggestion, approve.
 * Used by "עדכון שלב" on the application page. DUMMY: the save is in memory only.
 *
 * Props: app, onClose, onSaved (called after "אישור ושמירה")
 */
export default function UpdateModal({ app, onClose, onSaved }) {
  const flow = useUpdateFlow({ app })

  return (
    <Modal labelledBy="update-modal-title" onClose={onClose}>
      <div className="update-modal-head">
        <h2 id="update-modal-title" className="update-modal-title">
          עדכון ל-{app.company}
        </h2>
        <button type="button" className="update-modal-close" onClick={onClose} aria-label="סגירה">
          <Icon name="close" strokeWidth={2} />
        </button>
      </div>

      {flow.step === 'suggestion' ? (
        <UpdateSuggestion
          result={flow.result}
          showApplication={false}
          titleId="update-modal-suggestion"
          onBack={flow.backToCompose}
          onSave={(approved) => {
            flow.save(approved)
            onSaved()
          }}
        />
      ) : (
        <form
          className="update-modal-form"
          onSubmit={(e) => {
            e.preventDefault()
            flow.detect()
          }}
        >
          <ChannelPicker tone="soft" value={flow.channel} onChange={flow.setChannel} disabled={flow.loading} />
          <FormField
            label="מה נאמר?"
            multiline
            placeholder={channelPlaceholder(flow.channel)}
            value={flow.text}
            onChange={(e) => flow.setText(e.target.value)}
            disabled={flow.loading}
          />
          <p className="update-modal-note">ה-AI רק מציע. שום דבר לא נשמר בלי האישור שלך.</p>
          <Button type="submit" variant="accent" fullWidth loading={flow.loading} disabled={!flow.text.trim()}>
            {flow.loading ? 'מזהה…' : 'זיהוי ועדכון'}
          </Button>
        </form>
      )}
    </Modal>
  )
}
