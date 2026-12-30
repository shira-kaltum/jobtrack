import Peep from '../Peep/Peep.jsx'
import './UpdateScene.css'

// Her pose for each way in: pasting into her laptop, reading a page, listening with a hand by her ear
const METHOD_POSES = { paste: 'paste', file: 'sheet', record: 'listen' }
const POSES = ['paste', 'sheet', 'listen', 'read']

/**
 * The update page: she stands big next to the message box, with her speech bubble above her
 * (children: her sentence and its buttons – plain text). She reacts to the way the message comes in:
 * method 'paste' – she pastes into her laptop (its screen shows the start of the message; while the
 * AI reads, she leans forward and a line moves down the screen); 'file' – she holds a page and reads
 * it; 'record' – she listens with a hand by her ear (recording: small sound waves next to her).
 * The drawing and the laptop are decoration (aria-hidden); the bubble is read by screen readers.
 */
export default function UpdateScene({ method, text, loading = false, recording = false, children }) {
  const message = text.trim()
  const pose = loading && method === 'paste' ? 'read' : METHOD_POSES[method]
  return (
    <div className={`update-scene is-${method} ${loading ? 'is-reading' : ''}`}>
      <div className="update-scene-bubble">{children}</div>
      <div className="update-scene-stage" aria-hidden="true">
        <Peep
          className="update-scene-peep"
          pose={pose}
          poses={POSES}
          look={method === 'paste' ? -1 : 0}
          style={{ '--look-y': loading ? 1 : 0 }}
          desk
        />
        {method === 'paste' && (
          <div className="update-scene-laptop">
            <div className="update-scene-screen">
              <span className="update-scene-title">{loading ? 'קוראת…' : 'ההודעה'}</span>
              <span className={`update-scene-text ${message ? '' : 'is-empty'}`}>{message || 'מחכה להודעה'}</span>
              {loading && <span className="update-scene-scan" />}
            </div>
            <span className="update-scene-base" />
          </div>
        )}
        {method === 'record' && (
          <span className={`update-scene-waves ${recording ? 'is-on' : ''}`}>
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} />
            ))}
          </span>
        )}
      </div>
    </div>
  )
}
