import type {
  FormErrors,
  PreferencesField,
  SignupFormData,
  SignupRole,
  ThemePreference,
} from '../../types/signup'

const ROLE_OPTIONS: { value: SignupRole; label: string }[] = [
  { value: 'developer', label: 'Developer' },
  { value: 'designer', label: 'Designer' },
  { value: 'student', label: 'Student' },
  { value: 'other', label: 'Other' },
]

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

interface PreferencesStepProps {
  values: Pick<SignupFormData, PreferencesField>
  errors: FormErrors
  onChange: <K extends PreferencesField>(field: K, value: SignupFormData[K]) => void
}

function PreferencesStep({ values, errors, onChange }: PreferencesStepProps) {
  const roleErrorId = 'role-error'
  const themeErrorId = 'themePreference-error'
  const newsletterErrorId = 'newsletter-error'

  return (
    <div className="step-fields">
      <div className="form-field">
        <label className="form-label" htmlFor="role">
          Role
        </label>
        <select
          id="role"
          className={errors.role ? 'form-input form-select has-error' : 'form-input form-select'}
          value={values.role}
          aria-invalid={Boolean(errors.role)}
          aria-describedby={errors.role ? roleErrorId : undefined}
          onChange={(event) => {
            const selected = ROLE_OPTIONS.find((option) => option.value === event.target.value)
            if (selected) {
              onChange('role', selected.value)
            }
          }}
        >
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.role && (
          <p id={roleErrorId} className="form-error" role="alert">
            {errors.role}
          </p>
        )}
      </div>

      <fieldset
        className="form-fieldset"
        aria-describedby={errors.themePreference ? themeErrorId : undefined}
      >
        <legend className="form-label">Theme preference</legend>
        <div className="radio-group">
          {THEME_OPTIONS.map((option) => {
            const inputId = `theme-${option.value}`
            const isSelected = values.themePreference === option.value

            return (
              <label
                key={option.value}
                htmlFor={inputId}
                className={isSelected ? 'radio-option is-selected' : 'radio-option'}
              >
                <input
                  id={inputId}
                  type="radio"
                  name="themePreference"
                  className="radio-input"
                  value={option.value}
                  checked={isSelected}
                  onChange={() => onChange('themePreference', option.value)}
                />
                <span>{option.label}</span>
              </label>
            )
          })}
        </div>
        {errors.themePreference && (
          <p id={themeErrorId} className="form-error" role="alert">
            {errors.themePreference}
          </p>
        )}
      </fieldset>

      <div className="form-field">
        <label htmlFor="newsletter" className="checkbox-option">
          <input
            id="newsletter"
            type="checkbox"
            className="checkbox-input"
            checked={values.newsletter}
            aria-invalid={Boolean(errors.newsletter)}
            aria-describedby={errors.newsletter ? newsletterErrorId : undefined}
            onChange={(event) => onChange('newsletter', event.target.checked)}
          />
          <span>Signup for updates</span>
        </label>
        {errors.newsletter && (
          <p id={newsletterErrorId} className="form-error" role="alert">
            {errors.newsletter}
          </p>
        )}
      </div>
    </div>
  )
}

export default PreferencesStep
