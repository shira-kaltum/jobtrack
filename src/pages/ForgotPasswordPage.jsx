import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from '../components/AuthCard/AuthCard.jsx'
import FormField from '../components/FormField/FormField.jsx'
import Button from '../components/Button/Button.jsx'
import Icon from '../components/Icon.jsx'
import { emailCheck, useAuthForm } from '../hooks/useAuthForm.js'
import { useCheer } from '../hooks/useCheer.js'

/** Forgot password. DUMMY: shows a "sent" message, nothing is sent yet; she is happy from then on. */
export default function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState('')
  const [cheering, cheer] = useCheer()
  const { field, submit } = useAuthForm({ email: { validate: emailCheck } })

  return (
    <AuthCard
      title="שכחתי סיסמה"
      subtitle="נשלח למייל שלך קישור לבחירת סיסמה חדשה"
      sideTitle="קורה לכולן."
      sideText="נשלח לך קישור, ותחזרי לעניינים תוך דקה."
      poses={['scratch', 'joy']}
      pose={cheering ? 'joy' : 'scratch'}
      footer={
        <>
          <Link to="/login">חזרה להתחברות</Link>
          <span aria-hidden="true">·</span>
          <Link to="/register">להרשמה</Link>
        </>
      }
    >
      {sentTo ? (
        <p className="auth-success" role="status">
          <Icon name="check" strokeWidth={2} />
          <span>
            אם יש חשבון עם <bdi>{sentTo}</bdi>, נשלח אליו קישור לאיפוס הסיסמה.
          </span>
        </p>
      ) : (
        <form className="auth-form" noValidate onSubmit={submit((values) => {
            setSentTo(values.email.trim())
            cheer()
          })}>
          <FormField label="מייל" type="email" autoComplete="email" dir="ltr" {...field('email')} />
          <Button type="submit" fullWidth>
            שליחת קישור לאיפוס
          </Button>
        </form>
      )}
    </AuthCard>
  )
}
