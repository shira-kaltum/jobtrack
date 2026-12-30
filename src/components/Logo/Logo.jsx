import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Logo.css'

// The coral line under the word, from mess to order in one line: it starts on the right as an
// uneven wavy scribble and slowly straightens, ending fully straight on the left. The path starts on
// the right, so drawing it (stroke-dashoffset) goes from right to left. On small sizes: fewer waves.
const LINE = 'M198 9 C195 2 191 15 188 7 C185 1 181 14 177 9 C174 5 171 2 167 9 C164 14 160 4 156 8 C153 11 149 4 145 8 C142 11 138 6 134 8.6 C130 10.6 126 6.4 121 8.4 C116 10 110 7 103 8.3 C95 9.2 86 7.4 76 8.1 C56 8.6 36 8 2 8'
const LINE_SMALL = 'M198 8 C194 2 189 14 184 8 C179 3 174 12 168 8.6 C160 5.6 150 10 138 8.3 C120 7.4 100 8.3 2 8'

/**
 * The ג׳ובטרק logo: the word in Rubik 900, black, and under it the coral line that goes from a
 * scribble to straight. It is a link: to the landing page (landing and login pages) or to the home
 * screen (inside the app). Screen readers hear "ג׳ובטרק, לעמוד הראשי"; the word and the line are
 * hidden from them.
 * animated (the landing page only): the line is drawn from right to left when the page loads, and
 * again when the mouse comes over the logo. Elsewhere, and with reduced motion, it is already drawn.
 *
 * Props: to (where it links), animated, className
 */
export default function Logo({ to, animated = false, className = '' }) {
  const [draw, setDraw] = useState(0) // a new key draws the line again

  return (
    <Link
      to={to}
      className={`logo${animated ? ' is-animated' : ''} ${className}`}
      aria-label="ג׳ובטרק, לעמוד הראשי"
      onPointerEnter={animated ? () => setDraw((n) => n + 1) : undefined}
    >
      <span className="logo-word" aria-hidden="true">
        ג׳ובטרק
      </span>
      <svg
        key={draw}
        className="logo-line"
        viewBox="0 0 200 16"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path className="logo-line-full" d={LINE} pathLength="1" />
        <path className="logo-line-small" d={LINE_SMALL} pathLength="1" />
      </svg>
    </Link>
  )
}
