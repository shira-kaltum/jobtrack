import { CHANNELS } from '../data/mockData.js'
import Icon from './Icon.jsx'

export default function ChannelIcon({ channel, size = 'md' }) {
  const c = CHANNELS[channel] ?? CHANNELS.note
  return (
    <span className={`channel-icon channel-${size} tone-${channel}`} title={c.label}>
      <Icon name={c.icon} size={size === 'sm' ? 15 : 18} />
    </span>
  )
}
