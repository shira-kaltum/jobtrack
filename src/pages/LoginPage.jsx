import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import { emailCheck, required, useAuthForm } from '../hooks/useAuthForm.js'
import { useLift } from '../hooks/useLift.js'
import SocialLogin from '../components/SocialLogin/SocialLogin.jsx'

/** Login. DUMMY: after the checks it goes to /home (no real auth yet), after her small moment of hope. */
export default function LoginPage() {
  const navigate = useNavigate()
  const [lifted, lift] = useLift()
  const { field, submit, hasErrors } = useAuthForm({
    email: { validate: emailCheck },
    password: { validate: required('חסרה סיסמה') },
  })

  return (
    <AuthCard
      title="התחברות"
      sideTitle="טוב לראות אותך שוב."
      sideText="כל המועמדויות שלך מחכות לך בדיוק איפה שהשארת אותן."
      pose="trust"
      lifted={lifted}
      puzzled={hasErrors}
      footer={
        <>
          <span>אין לך חשבון?</span>
          <Link to="/register">להרשמה</Link>
        </>
      }
    >
      {/* DUMMY: a service acts like a login that worked – her moment of hope, then the home screen */}
      <SocialLogin onPick={() => lift(() => navigate('/home'))} disabled={lifted} />
      <form className="auth-form" noValidate onSubmit={submit(() => lift(() => navigate('/home')))}>
        <FormField label="מייל" type="email" autoComplete="email" dir="ltr" {...field('email')} />
        <FormField label="סיסמה" type="password" autoComplete="current-password" {...field('password')} />
        <Link to="/forgot-password" className="auth-inline-link">
          שכחתי סיסמה
        </Link>
        <Button type="submit" fullWidth>
          התחברות
        </Button>
      </form>
    </AuthCard>
  )
}
