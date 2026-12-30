import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import { emailCheck, required, useAuthForm } from '../hooks/useAuthForm.js'
import { useTakeoff } from '../hooks/useTakeoff.js'

/** Login. DUMMY: after the checks it goes to /home (no real auth yet). */
export default function LoginPage() {
  const navigate = useNavigate()
  // After the checks the plane takes off, then the home screen opens
  const [leaving, takeoff] = useTakeoff()
  const { field, submit } = useAuthForm({
    email: { validate: emailCheck },
    password: { validate: required('חסרה סיסמה') },
  })

  return (
    <AuthCard
      takeoff={leaving}
      title="התחברות"
      subtitle="טוב לראות אותך שוב"
      footer={
        <>
          <span>אין לך חשבון?</span>
          <Link to="/register">להרשמה</Link>
        </>
      }
    >
      <form className="auth-form" noValidate onSubmit={submit(() => takeoff(() => navigate('/home')))}>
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
