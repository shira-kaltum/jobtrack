import FormField from '../FormField/FormField.jsx'
import './ContactFields.css'

/**
 * The fields of a contact person: name, phone and email (all optional).
 * Used when adding an application (last step) and when editing a contact on the application page.
 *
 * Props:
 * - values: { name, phone, email }; errors: { phone?, email? }
 * - onChange(name, value)
 * - refs: optional { name, phone, email } – ref callbacks/objects, e.g. to focus the first field or an error
 */
export default function ContactFields({ values, errors = {}, onChange, refs = {} }) {
  const field = (name) => ({
    name,
    value: values[name] ?? '',
    error: errors[name],
    ref: refs[name],
    onChange: (e) => onChange(name, e.target.value),
  })

  return (
    <div className="contact-fields">
      <FormField label="שם" autoComplete="off" {...field('name')} />
      <div className="contact-fields-row">
        <FormField
          label="טלפון"
          type="tel"
          inputMode="tel"
          dir="ltr"
          autoComplete="off"
          placeholder="050-0000000"
          {...field('phone')}
        />
        <FormField label="מייל" type="email" dir="ltr" autoComplete="off" placeholder="name@company.com" {...field('email')} />
      </div>
    </div>
  )
}
