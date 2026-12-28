// Contact person helpers: checks for the optional phone and email, and links for calling and writing

const MIN_PHONE_DIGITS = 9

// Error messages for a contact { name, phone, email }. Every field is optional; a filled one must look right.
export function contactErrors({ phone = '', email = '' }) {
  const errors = {}
  const p = phone.trim()
  if (p && (!/^[\d\s()+-]+$/.test(p) || p.replace(/\D/g, '').length < MIN_PHONE_DIGITS)) {
    errors.phone = 'מספר טלפון הוא לפחות 9 ספרות, למשל 052-1234567'
  }
  const e = email.trim()
  if (e && !/^\S+@\S+\.\S+$/.test(e)) errors.email = 'חסר משהו בכתובת, למשל noa@gmail.com'
  return errors
}

// "tel:" link: only digits and a leading +
export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const mailHref = (email) => `mailto:${email.trim()}`

// Trimmed copy; null when nothing was filled in
export function cleanContact({ name = '', role = '', phone = '', email = '' }) {
  const contact = { name: name.trim(), role: role.trim(), phone: phone.trim(), email: email.trim() }
  return contact.name || contact.phone || contact.email ? contact : null
}
