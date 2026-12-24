import { useCountUp } from '../../hooks/useCountUp.js'

/**
 * A big number that counts up from 0 when the page opens (see useCountUp).
 * Screen readers get only the final number; the counting digits are hidden from them.
 * Props: value (number), suffix (optional text after it, e.g. "%").
 */
export default function CountUp({ value, suffix = '' }) {
  const shown = useCountUp(value)
  return (
    <>
      <span aria-hidden="true">
        {shown}
        {suffix}
      </span>
      <span className="visually-hidden">
        {value}
        {suffix}
      </span>
    </>
  )
}
