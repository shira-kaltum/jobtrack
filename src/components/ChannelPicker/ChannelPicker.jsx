import { CHANNEL_OPTIONS } from '../../data/channels.js'
import Icon from '../Icon.jsx'
import './ChannelPicker.css'

/**
 * Three round buttons for where the update came from: מייל, וואטסאפ, שיחה. The chosen one is dark.
 *
 * Props:
 * - value, onChange: the chosen channel id
 * - tone: 'light' (white buttons, for a colored background) | 'soft' (grey buttons, for a white background)
 */
export default function ChannelPicker({ value, onChange, disabled = false, tone = 'light' }) {
  return (
    <div className={`channel-picker is-${tone}`} role="radiogroup" aria-label="ערוץ">
      {CHANNEL_OPTIONS.map((c) => (
        <button
          key={c.id}
          type="button"
          role="radio"
          aria-checked={value === c.id}
          className={`channel-option ${value === c.id ? 'is-active' : ''}`}
          onClick={() => onChange(c.id)}
          disabled={disabled}
        >
          <Icon name={c.icon} strokeWidth={1.8} />
          {c.label}
        </button>
      ))}
    </div>
  )
}
