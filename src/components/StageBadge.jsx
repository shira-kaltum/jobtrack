import { stageLabel } from '../data/mockData.js'

export default function StageBadge({ stage }) {
  return <span className={`badge tone-${stage}`}>{stageLabel(stage)}</span>
}
