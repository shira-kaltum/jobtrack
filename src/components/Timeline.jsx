import { CHANNELS } from '../data/mockData.js'
import { formatDate } from '../utils/format.js'
import ChannelIcon from './ChannelIcon.jsx'

export default function Timeline({ events }) {
  // מהחדש לישן
  const sorted = [...events].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <ol className="timeline">
      {sorted.map((e, i) => (
        <li key={i} className="timeline-item">
          <ChannelIcon channel={e.channel} />
          <div className="timeline-body">
            <div className="timeline-meta">
              {formatDate(e.date)} · {CHANNELS[e.channel]?.label}
            </div>
            <div>{e.summary}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}
