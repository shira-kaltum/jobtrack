import { forwardRef, useId } from 'react'
import './FormField.css'

/**
 * Form field: label above, input, and room for an error message below.
 *
 * Props:
 * - label: text above the field
 * - error: error message; when set, the field gets a red border and the message shows below
 * - multiline: render a <textarea> instead of an <input>
 * - id: optional; generated automatically if not given
 * - any other prop (type, value, onChange, placeholder, required, …) goes to the input
 * - ref: forwarded to the input, e.g. to focus the first field with an error
 */
const FormField = forwardRef(function FormField(
  { label, error, multiline = false, id, className = '', ...inputProps },
  ref,
) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const errorId = `${fieldId}-error`
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className={`form-field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={fieldId} className="form-field-label">
        {label}
      </label>

      <Control
        ref={ref}
        id={fieldId}
        className={`form-field-control ${multiline ? 'is-multiline' : ''}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />

      {error && (
        <p id={errorId} className="form-field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
})

export default FormField
