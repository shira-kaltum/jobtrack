import './StageTag.css'

// Stage id (as in the data) → Hebrew label
const STAGES = {
  applied: 'הוגש',
  screening: 'שיחה',
  interview: 'ראיון',
  offer: 'הצעה',
  rejected: 'נדחה',
}

// Accepts the English id ('interview') or the Hebrew name ('ראיון')
function toStageId(stage) {
  if (STAGES[stage]) return stage
  return Object.keys(STAGES).find((id) => STAGES[id] === stage) ?? 'applied'
}

/**
 * Colored stage tag (colors per stage from DESIGN.md).
 *
 * Props:
 * - stage: 'applied' | 'screening' | 'interview' | 'offer' | 'rejected', or the Hebrew name
 * - children: optional text instead of the stage name, e.g. "ראיון · היום 10:00"
 */
export default function StageTag({ stage, children, className = '' }) {
  const id = toStageId(stage)
  return (
    <span className={`stage-tag stage-tag-${id} ${className}`}>
      {children ?? STAGES[id]}
    </span>
  )
}
