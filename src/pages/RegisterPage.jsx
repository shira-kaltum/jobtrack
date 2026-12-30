import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import { emailCheck, required, useAuthForm } from '../hooks/useAuthForm.js'
import { useTakeoff } from '../hooks/useTakeoff.js'

const MIN_PASSWORD = 6

/** Register. DUMMY: after the checks it goes to /home (no real auth yet). */
export default function RegisterPage() {
  const navigate = useNavigate()
  // After the checks the plane takes off, then the home screen opens
  const [leaving, takeoff] = useTakeoff()
  const { field, submit } = useAuthForm({
    name: { validate: required('איך קוראים לך?') },
    email: { validate: emailCheck },
    password: {
      validate: (value) => {
        if (!value) return 'צריך לבחור סיסמה'
        return value.length < MIN_PASSWORD ? `הסיסמה צריכה לפחות ${MIN_PASSWORD} תווים` : ''
      },
    },
  })

  return (
    <AuthCard
      takeoff={leaving}
      title="הרשמה"
      subtitle="שתי דקות, ואפשר להוסיף את המועמדות הראשונה"
      footer={
        <>
          <span>כבר יש לך חשבון?</span>
          <Link to="/login">להתחברות</Link>
        </>
      }
    >
      <form className="auth-form" noValidate onSubmit={submit(() => takeoff(() => navigate('/home')))}>
        <FormField label="שם" autoComplete="name" {...field('name')} />
        <FormField label="מייל" type="email" autoComplete="email" dir="ltr" {...field('email')} />
        <FormField label="סיסמה" type="password" autoComplete="new-password" {...field('password')} />
        <Button type="submit" fullWidth>
          הרשמה
        </Button>
      </form>
    </AuthCard>
  )
}
