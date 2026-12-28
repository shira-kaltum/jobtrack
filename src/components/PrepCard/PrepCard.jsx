import { useState } from 'react'
import { PREP_TIPS } from '../../data/prep.js'
import Icon from '../Icon.jsx'
import CountUp from '../CountUp/CountUp.jsx'
import './PrepCard.css'

/**
 * Tips for the application's current stage (fixed sample content, no AI), as a checklist.
 * DUMMY: the checks live only in this card's state, so they reset when the page reloads.
 * Give it key={stage} so the checks start over when the stage changes.
 *
 * Props:
 * - stage: applied | screening | interview | offer | rejected
 * - id: id for the section (the home screen links to it with "איך להתכונן")
 */
export default function PrepCard({ stage, id }) {
  const tips = PREP_TIPS[stage]
  const [done, setDone] = useState([])
  if (!tips) return null

  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
  const titleId = `${id}-title`

  return (
    <section id={id} className="prep-card glass" aria-labelledby={titleId}>
      <header className="prep-card-head">
        <h2 id={titleId} className="prep-card-title">
          {tips.title}
        </h2>
        <span className="prep-card-count">
          {/* The number slides to the new one when an item is ticked */}
          <CountUp value={done.length} /> מתוך {tips.items.length}
        </span>
      </header>

      <span className="prep-card-bar" aria-hidden="true">
        <span className="prep-card-fill" style={{ '--prep-done': done.length / tips.items.length }} />
      </span>

      <ul className="prep-card-list">
        {tips.items.map((item, i) => (
          <li key={item}>
            <label className={`prep-item ${done.includes(i) ? 'is-done' : ''}`}>
              <input type="checkbox" className="prep-item-input" checked={done.includes(i)} onChange={() => toggle(i)} />
              <span className="prep-item-box" aria-hidden="true">
                <Icon name="check" strokeWidth={2.4} />
              </span>
              <span className="prep-item-text">{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}