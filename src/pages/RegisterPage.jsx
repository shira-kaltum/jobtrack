import { Link, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import { emailCheck, required, useAuthForm } from '../hooks/useAuthForm.js'
import { useLift } from '../hooks/useLift.js'
import SocialLogin from '../components/SocialLogin/SocialLogin.jsx'

const MIN_PASSWORD = 6

/** Register. DUMMY: after the checks it goes to /home (no real auth yet), after her small moment of hope. */
export default function RegisterPage() {
  const navigate = useNavigate()
  const [lifted, lift] = useLift()
  const { field, submit, hasErrors, values } = useAuthForm({
    name: { validate: required('איך קוראים לך?') },
    email: { validate: emailCheck },
    password: {
      validate: (value) => {
        if (!value) return 'צריך לבחור סיסמה'
        return value.length < MIN_PASSWORD ? `הסיסמה צריכה לפחות ${MIN_PASSWORD} תווים` : ''
      },
    },
  })

  // Each filled field sends a piece into her folder: the name a note, the e-mail an envelope, the
  // password a WhatsApp bubble; with each one she smiles a little more
  const collect = {
    note: values.name.trim() !== '',
    mail: emailCheck(values.email.trim()) === '',
    chat: values.password.trim().length >= MIN_PASSWORD,
  }
  const inside = Object.values(collect).filter(Boolean).length
  const face = inside === 3 ? 'bright' : inside > 0 ? 'warm' : null

  return (
    <AuthCard
      title="הרשמה"
      subtitle="שתי דקות, ואפשר להוסיף את המועמדות הראשונה"
      sideTitle="מעכשיו, הכל במקום אחד."
      sideText="שתי דקות, ולא תצטרכי לזכור שום דבר בראש."
      pose="collect"
      face={face}
      collect={collect}
      lifted={lifted}
      puzzled={hasErrors}
      footer={
        <>
          <span>כבר יש לך חשבון?</span>
          <Link to="/login">להתחברות</Link>
        </>
      }
    >
      {/* DUMMY: a service acts like a login that worked – her moment of hope, then the home screen */}
      <SocialLogin onPick={() => lift(() => navigate('/home'))} disabled={lifted} />
      <form className="auth-form" noValidate onSubmit={submit(() => lift(() => navigate('/home')))}>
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
