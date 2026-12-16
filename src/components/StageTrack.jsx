import { TRACK, stageLabel } from '../data/mockData.js'

// "המסלול": 4 תחנות. שעברו = מלאות, נוכחית = טבעת, עתידיות = מקווקוות
export default function StageTrack({ stage, size = 'sm' }) {
  const current = TRACK.indexOf(stage) // -1 עבור "נדחה"
  const rejected = stage === 'rejected'

  return (
    <div className={`track track-${size} ${rejected ? 'track-rejected' : ''}`}>
      {TRACK.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'future'
        return (
          <div key={s} className={`track-step ${state}`}>
            {i > 0 && <span className={`track-line ${i <= current ? 'done' : ''}`} />}
            <span className="track-dot" />
            <span className="track-label">{stageLabel(s)}</span>
          </div>
        )
      })}
    </div>
  )
}
