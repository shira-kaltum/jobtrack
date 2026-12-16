import { useState } from 'react'
import { useUpdateFlow } from '../../hooks/useUpdateFlow.js'
import UpdateSheet from '../UpdateSheet/UpdateSheet.jsx'
import ChannelPicker from '../ChannelPicker/ChannelPicker.jsx'
import { channelPlaceholder } from '../../data/channels.js'
import FormField from '../FormField/FormField.jsx'
import Button from '../Button/Button.jsx'
import UpdateSuggestion from '../UpdateSuggestion/UpdateSuggestion.jsx'
import './UpdateModal.css'

/**
 * "עדכון ל-<company>": paste a message for one known application, see the suggestion, approve.
 * Used by "עדכון שלב" on the application page. DUMMY: the save is in memory only.
 *
 * Props: app, onClose, onSaved (called after "אישור ושמירה" and the short "נשמר")
 */
export default function UpdateModal({ app, onClose, onSaved }) {
  const flow = useUpdateFlow({ app })
  const [saved, setSaved] = useState(false)

  return (
    // Closed during "נשמר": the update is already saved, so the page still refreshes
    <UpdateSheet app={app} titleId="update-modal-title" onClose={saved ? onSaved : onClose}>
      {flow.step === 'suggestion' ? (
        <UpdateSuggestion
          result={flow.result}
          text={flow.sent}
          channel={flow.channel}
          onBack={flow.backToCompose}
          onSave={(approved) => {
            flow.save(approved)
            setSaved(true)
          }}
          onDone={onSaved}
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
          <Button type="submit" variant="accent" fullWidth loading={flow.loading}>
            {flow.loading ? 'מזהה…' : 'זיהוי ועדכון'}
          </Button>
        </form>
      )}
    </UpdateSheet>
  )
}
