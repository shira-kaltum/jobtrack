import Button from '../Button/Button.jsx'
import './SocialLogin.css'

/* The three ways to continue with an account she already has. Each logo is the service's own
   small mark, all the same size; their colors are the services' own (variables in globals.css). */

function GoogleLogo() {
  return (
    <svg className="social-logo" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path className="is-google-red" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path className="is-google-blue" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path className="is-google-yellow" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path className="is-google-green" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

function FacebookLogo() {
  return (
    <svg className="social-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle className="is-facebook" cx="12" cy="12" r="12" />
      <path className="is-white" d="M16.67 15.47l.53-3.47h-3.33V9.75c0-.95.47-1.88 1.95-1.88h1.51V4.92s-1.37-.23-2.69-.23c-2.74 0-4.53 1.66-4.53 4.67V12H7.08v3.47h3.05v8.39a12.1 12.1 0 003.75 0v-8.39h2.79z" />
    </svg>
  )
}

function LinkedInLogo() {
  return (
    <svg className="social-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect className="is-linkedin" width="24" height="24" rx="4" />
      <path className="is-white" d="M7.1 9.5H4.6V19h2.5V9.5zM5.85 8.3a1.45 1.45 0 1 0 0-2.9 1.45 1.45 0 0 0 0 2.9zM19.4 13.7c0-2.6-.55-4.4-3.55-4.4-1.45 0-2.4.8-2.8 1.55h-.05V9.5h-2.4V19h2.5v-4.7c0-1.25.25-2.45 1.75-2.45 1.5 0 1.5 1.4 1.5 2.5V19h2.5l.05-5.3z" />
    </svg>
  )
}

const SERVICES = [
  { id: 'google', name: 'Google', logo: <GoogleLogo /> },
  { id: 'facebook', name: 'Facebook', logo: <FacebookLogo /> },
  { id: 'linkedin', name: 'LinkedIn', logo: <LinkedInLogo /> },
]

/**
 * "להמשיך עם Google / Facebook / LinkedIn", then a line with "או" before the regular form.
 * DUMMY: a click acts like a login that worked (onPick) – no real account is opened yet
 * (Supabase Auth in lesson 8, see TASKS.md).
 */
export default function SocialLogin({ onPick, disabled = false }) {
  return (
    <div className="social-login">
      <ul className="social-list">
        {SERVICES.map(({ id, name, logo }) => (
          <li key={id}>
            <Button
              variant="secondary"
              fullWidth
              className="social-button"
              icon={logo}
              onClick={() => onPick(id)}
              disabled={disabled}
            >
              <span>
                להמשיך עם <bdi>{name}</bdi>
              </span>
            </Button>
          </li>
        ))}
      </ul>
      <p className="social-or">
        <span>או</span>
      </p>
    </div>
  )
}
