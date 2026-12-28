import { Link } from 'react-router-dom'
import './Button.css'

/**
 * Rounded button, 52px high.
 *
 * Props:
 * - variant: 'primary' (dark, default) | 'accent' (blue) | 'secondary' (white with border)
 * - to: if given, renders a router Link instead of a <button>
 * - fullWidth: stretch to the full width of the container
 * - icon: optional element shown next to the text
 * - iconPosition: 'start' (before the text, default) | 'end' (after the text, e.g. a "forward" arrow)
 * - loading: shows three soft dots instead of the icon and disables the button
 * - any other prop (onClick, type, disabled, …) is passed to the element
 */
export default function Button({
  variant = 'primary',
  to,
  fullWidth = false,
  icon,
  iconPosition = 'start',
  loading = false,
  disabled,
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
      {loading && (
        <span className="button-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      )}
      {!loading && icon && iconPosition === 'start' && <span className="button-icon">{icon}</span>}
      <span>{children}</span>
      {!loading && icon && iconPosition === 'end' && <span className="button-icon">{icon}</span>}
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
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  )
}
