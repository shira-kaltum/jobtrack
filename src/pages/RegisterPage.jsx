import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import { emailCheck, required, useAuthForm } from '../hooks/useAuthForm.js'
import { useCheer } from '../hooks/useCheer.js'

const MIN_PASSWORD = 6

/** Register. DUMMY: after the checks it goes to /home (no real auth yet), after her moment of joy. */
export default function RegisterPage() {
  const navigate = useNavigate()
  const [cheering, cheer] = useCheer()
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
      title="הרשמה"
      subtitle="שתי דקות, ואפשר להוסיף את המועמדות הראשונה"
      sideTitle="מעכשיו, הכל במקום אחד."
      sideText="שתי דקות, ולא תצטרכי לזכור שום דבר בראש."
      poses={['hope', 'joy']}
      pose={cheering ? 'joy' : 'hope'}
      scene="collect"
      footer={
        <>
          <span>כבר יש לך חשבון?</span>
          <Link to="/login">להתחברות</Link>
        </>
      }
    >
      <form className="auth-form" noValidate onSubmit={submit(() => cheer(() => navigate('/home')))}>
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
