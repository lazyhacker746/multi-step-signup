interface FormFieldProps {
  id: string
  label: string
  type: 'text' | 'email' | 'password'
  value: string
  placeholder?: string
  autoComplete?: string
  error?: string
  onChange: (value: string) => string
}

function formField({
  id,
  label,
  type,
  value,
  placeholder,
  autoComplete,
  error,
  onChange,
}: FormFieldProps) {
  const errorId = `${id}-error`
  const inputClassName = error ? 'form-input has-error' : 'form-input'

  return (
    <div className="form-field">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>

      <input
        id={id}
        type={type}
        className={inputClassName}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <p id={errorId} className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default formField
