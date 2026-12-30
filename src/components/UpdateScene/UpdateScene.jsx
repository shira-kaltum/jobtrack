import Peep from '../Peep/Peep.jsx'
import './UpdateScene.css'

/**
 * The update page: she sits at her desk next to a laptop. While the message is pasted she reaches
 * to the laptop (its screen shows the start of the message); while the AI reads it she leans
 * forward and reads with it, a line moving down the screen.
 * channel: the chosen channel's label (וואטסאפ, מייל, שיחה). text: the message so far.
 * The drawing is decoration (aria-hidden); the screen's text repeats the text box, so it is hidden too.
 */
export default function UpdateScene({ channel, text, loading = false }) {
  const message = text.trim()
  return (
    <div className={`update-scene ${loading ? 'is-reading' : ''}`} aria-hidden="true">
      <Peep
        className="update-scene-peep"
        pose={loading ? 'read' : 'paste'}
        poses={['paste', 'read']}
        look={-1}
        style={{ '--look-y': loading ? 1 : 0 }}
        desk
      />
      <div className="update-scene-laptop">
        <div className="update-scene-screen">
          <span className="update-scene-title">{loading ? 'קוראת…' : channel}</span>
          <span className={`update-scene-text ${message ? '' : 'is-empty'}`}>{message || 'מחכה להודעה'}</span>
          {loading && <span className="update-scene-scan" />}
        </div>
        <span className="update-scene-base" />
      </div>
    </div>
  )
}
