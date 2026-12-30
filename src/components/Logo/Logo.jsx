import { Link } from 'react-router-dom'
import './Logo.css'

/**
 * The ג'ובטרק logo: the word only, no symbol. Rubik (the site's one font) at its heaviest weight, black,
 * with the geresh in coral and a blue dot at the end of the word.
 * It is a link: to the landing page (landing and login pages) or to the home screen (inside the app).
 * Screen readers hear "ג'ובטרק, לעמוד הראשי"; the colored parts are hidden from them.
 *
 * Props: to (where it links), className
 */
export default function Logo({ to, className = '' }) {
  return (
    <Link to={to} className={`logo ${className}`} aria-label="ג'ובטרק, לעמוד הראשי">
      <span className="logo-word" aria-hidden="true">
        ג<span className="logo-geresh">׳</span>ובטרק<span className="logo-dot">.</span>
      </span>
    </Link>
  )
}
