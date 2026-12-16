import { Link } from 'react-router-dom'
import './Button.css'

/**
 * Rounded button, 52px high.
 *
 * Props:
 * - variant: 'primary' (dark, default) | 'accent' (raspberry) | 'secondary' (white with border)
 * - to: if given, renders a router Link instead of a <button>
 * - fullWidth: stretch to the full width of the container
 * - icon: optional element shown next to the text
 * - iconPosition: 'start' (before the text, default) | 'end' (after the text, e.g. a "forward" arrow)
 * - any other prop (onClick, type, disabled, …) is passed to the element
 */
export default function Button({
  variant = 'primary',
  to,
  fullWidth = false,
  icon,
  iconPosition = 'start',
  className = '',
  type = 'button',
  children,
  ...rest
}) {
  const classes = ['button', `button-${variant}`, fullWidth ? 'button-full' : '', className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {icon && iconPosition === 'start' && <span className="button-icon">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'end' && <span className="button-icon">{icon}</span>}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  )
}
