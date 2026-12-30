import { useRef, useState } from 'react'

/**
 * Simple form state with "required" checks, shared by the three pages.
 * fields: { name: { initial, validate(value) → error message or '' } }
 * submit(onValid): checks every field, focuses the first one with an error, else calls onValid(values).
 * hasErrors: some field shows a red error message now (each error clears as soon as its field is
 *   changed). Before the first submit there are never errors.
 * values: what is written in the fields now.
 */
export function useAuthForm(fields) {
  const [values, setValues] = useState(() =>
    Object.fromEntries(Object.entries(fields).map(([name, f]) => [name, f.initial ?? ''])),
  )
  const [errors, setErrors] = useState({})
  const refs = useRef({})

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    ref: (el) => (refs.current[name] = el),
    onChange: (e) => {
      setValues((v) => ({ ...v, [name]: e.target.value }))
      if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }))
    },
  })

  const submit = (onValid) => (e) => {
    e.preventDefault()
    const found = {}
    for (const [name, f] of Object.entries(fields)) {
      const message = f.validate(values[name].trim())
      if (message) found[name] = message
    }
    setErrors(found)
    const first = Object.keys(fields).find((name) => found[name])
    if (first) refs.current[first]?.focus()
    else onValid(values)
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return { field, submit, hasErrors, values }
}

// Common checks
export const required = (message) => (value) => (value ? '' : message)
export const emailCheck = (value) => {
  if (!value) return 'חסרה כתובת מייל'
  return /^\S+@\S+\.\S+$/.test(value) ? '' : 'חסר משהו בכתובת, למשל noa@gmail.com'
}
