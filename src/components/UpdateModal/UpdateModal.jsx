import { useUpdateFlow } from '../../hooks/useUpdateFlow.js'
import UpdateSheet from '../UpdateSheet/UpdateSheet.jsx'
import ChannelPicker from '../ChannelPicker/ChannelPicker.jsx'
import { channelPlaceholder } from '../../data/channels.js'
import FormField from '../FormField/FormField.jsx'
import Button from '../Button/Button.jsx'
import UpdateSuggestion from '../UpdateSuggestion/UpdateSuggestion.jsx'
import PickApplication from '../PickApplication/PickApplication.jsx'
import ReadingLine from '../ReadingLine/ReadingLine.jsx'
import './UpdateModal.css'

/**
 * "עדכון ל-<company>": paste a message for one known application → "זיהוי ועדכון" → the confirm view
 * "מה ה-AI הבין" with "כן, לעדכן" / "תיקון" / "ביטול". "תיקון" can also switch to another application.
 * Used by "עדכון שלב" on the application page. DUMMY: the save is in memory only.
 *
 * Props: app, onClose, onSaved(appId, fromStage) (called right after "כן, לעדכן"; the page closes the window,
 *   shows "עודכן" and fills the path from fromStage to the new stage)
 */
export default function UpdateModal({ app, onClose, onSaved }) {
  const flow = useUpdateFlow({ app })

  if (flow.step === 'pick') {
    return (
      <UpdateSheet
        title="לאיזו מועמדות זה שייך?"
        subtitle="בחרי מועמדות אחרת להודעה"
        titleId="update-modal-title"
        icon="briefcase"
        onClose={flow.backToSuggestion}
      >
        <PickApplication
          text={flow.sent}
          current={flow.result.app.id}
          onPick={flow.pick}
          onBack={flow.backToSuggestion}
          backLabel="חזרה להצעה"
        />
      </UpdateSheet>
    )
  }

  const suggestion = flow.step === 'suggestion'

  return (
    <UpdateSheet app={suggestion ? flow.result.app : app} titleId="update-modal-title" onClose={onClose}>
      {suggestion ? (
        <UpdateSuggestion
          key={flow.result.app.id}
          result={flow.result}
          text={flow.sent}
          channel={flow.channel}
          onCancel={flow.backToCompose}
          onChangeApp={flow.changeApp}
          onSave={(approved) => {
            const fromStage = flow.result.fromStage
            flow.save(approved)
            onSaved(approved.app.id, fromStage)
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
            overlay={flow.loading && <ReadingLine />}
          />
          <p className="update-modal-note">ה-AI רק מציע. שום דבר לא נשמר בלי האישור שלך.</p>
          <Button type="submit" variant="accent" fullWidth loading={flow.loading}>
            {flow.loading ? 'מזהה' : 'זיהוי ועדכון'}
          </Button>
        </form>
      )}
    </UpdateSheet>
  )
}