import { Link } from 'react-router-dom'
import './Button.css'

/**
 * Rounded button, 52px high.
 *
 * Props:
 * - variant: 'primary' (dark, default) | 'accent' (raspberry) | 'secondary' (white with border)
 * - to: if given, renders a router Link instead of a <button>
 * - fullWidth: stretch to the full width of the container
 * - icon: optional element shown before the text
 * - any other prop (onClick, type, disabled, …) is passed to the element
 */
export default function Button({
  variant = 'primary',
  to,
  fullWidth = false,
  icon,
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
      {icon && <span className="button-icon">{icon}</span>}
      <span>{children}</span>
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
