import { useEffect, useState } from 'react'
import { useCountUp } from '../../hooks/useCountUp.js'
import './SearchCharts.css'

/* The profile's charts, in the palette. Each bar is a button: under the mouse, on focus or on a
   tap a small label shows its exact number (and its aria-label says the same). The bars grow from
   the baseline (transform only); under prefers-reduced-motion they are there at once. */

/* ---------- Donut: how many applications got a reply ---------- */

// answered / total. The blue arc fills in while the number in the middle counts up.
export function ReplyDonut({ answered, total }) {
  const percent = total ? Math.round((answered / total) * 100) : 0
  const shown = useCountUp(percent)
  const [tip, setTip] = useState(null) // 'answered' | 'waiting'
  const parts = [
    { id: 'answered', label: 'ענו', value: answered, className: 'is-answered' },
    { id: 'waiting', label: 'עוד לא ענו', value: total - answered, className: 'is-waiting' },
  ]
  // The arcs on a circle of length 100: the answered part starts at the top and grows clockwise
  const gap = answered && answered < total ? 1.5 : 0

  return (
    <figure className="chart chart-donut">
      <figcaption className="chart-title">קיבלו תשובה</figcaption>
      <div className="donut-box">
        <svg className="donut" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle
            className={`donut-part is-waiting ${tip === 'waiting' ? 'is-on' : ''}`}
            cx="60"
            cy="60"
            r="46"
            pathLength="100"
            strokeDasharray={`${Math.max(0, 100 - shown - gap * 2)} 100`}
            strokeDashoffset={-(shown + gap)}
            onPointerEnter={() => setTip('waiting')}
            onPointerLeave={() => setTip(null)}
          />
          <circle
            className={`donut-part is-answered ${tip === 'answered' ? 'is-on' : ''}`}
            cx="60"
            cy="60"
            r="46"
            pathLength="100"
            strokeDasharray={`${shown} 100`}
            onPointerEnter={() => setTip('answered')}
            onPointerLeave={() => setTip(null)}
          />
        </svg>
        <p className="donut-center" aria-hidden="true">
          {shown}%
        </p>
        {tip && (
          <p className="chart-tip donut-tip" aria-hidden="true">
            {tip === 'answered' ? `${answered} מתוך ${total} חזרו אלייך` : `${total - answered} מתוך ${total} עוד לא חזרו`}
          </p>
        )}
      </div>
      <p className="visually-hidden">
        {percent}% קיבלו תשובה: {answered} מתוך {total} מועמדויות
      </p>
      {/* The legend: two parts, each with its number */}
      <ul className="chart-legend">
        {parts.map((p) => (
          <li
            key={p.id}
            className="chart-legend-item"
            onPointerEnter={() => setTip(p.id)}
            onPointerLeave={() => setTip(null)}
          >
            <span className={`chart-swatch ${p.className}`} aria-hidden="true" />
            {p.label} <strong>{p.value}</strong>
          </li>
        ))}
      </ul>
    </figure>
  )
}

/* ---------- Bars ---------- */

// items: [{ key, label, value, className, fullLabel? }] – className gives the bar its color; fullLabel:
// what screen readers hear instead of the short label (e.g. "השבוע של 7.12").
// unit(n): the words after the number, e.g. n => n === 1 ? 'מועמדות אחת' : `${n} מועמדויות`.
export function BarChart({ title, items, unit, className = '' }) {
  const max = Math.max(1, ...items.map((i) => i.value))
  const ticks = Array.from({ length: max + 1 }, (_, i) => i) // one light line for each whole number
  const [grown, setGrown] = useState(false)
  const [tip, setTip] = useState(null)

  // The bars grow from the baseline right after they appear
  useEffect(() => {
    const frame = requestAnimationFrame(() => setGrown(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <figure className={`chart chart-bars ${grown ? 'is-grown' : ''} ${className}`}>
      <figcaption className="chart-title">{title}</figcaption>
      <div className="bars-plot" style={{ '--bars-max': max }}>
        <ol className="bars-ticks" aria-hidden="true">
          {ticks.map((t) => (
            <li key={t} className="bars-tick" style={{ '--tick': t }}>
              <span>{t}</span>
            </li>
          ))}
        </ol>
        <ul className="bars" style={{ '--bars-count': items.length }}>
          {items.map((item) => (
            <li key={item.key} className="bars-item">
              <button
                type="button"
                className="bars-column"
                data-item={item.key}
                style={{ '--value': item.value }}
                aria-label={`${item.fullLabel ?? item.label}: ${unit(item.value)}`}
                onPointerEnter={() => setTip(item.key)}
                onPointerLeave={() => setTip(null)}
                onFocus={() => setTip(item.key)}
                onBlur={() => setTip(null)}
                onClick={() => setTip(item.key)}
              >
                <span
                  className={`bars-bar ${item.className ?? ''} ${item.value ? '' : 'is-zero'}`}
                  aria-hidden="true"
                />
                {tip === item.key && (
                  <span className="chart-tip bars-tip" aria-hidden="true">
                    {unit(item.value)}
                  </span>
                )}
              </button>
              <span className="bars-label" aria-hidden="true">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  )
}
