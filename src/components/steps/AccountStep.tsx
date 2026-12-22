import FormField from '../FormField'
import type { FormErrors, SignupFormData } from '../../types/signup'

type AccountField = 'email' | 'password' | 'confirmPassword'

interface AccountStepProps {
  values: Pick<SignupFormData, AccountField>
  errors: FormErrors
  onChange: (field: AccountField, value: string) => void
}

function AccountStep({ values, errors, onChange }: AccountStepProps) {
  return (
    <div className="step-fields">
      <FormField
        id="email"
        label="Email address"
        type="email"
        value={values.email}
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email}
        onChange={(value) => onChange('email', value)}
      />
      <FormField
        id="password"
        label="Password"
        type="password"
        value={values.password}
        placeholder="Enter password"
        autoComplete="new-password"
        error={errors.password}
        onChange={(value) => onChange('password', value)}
      />
      <FormField
        id="confirmPassword"
        label="Confirm password"
        type="password"
        value={values.confirmPassword}
        placeholder="Confirm password"
        autoComplete="new-password"
        error={errors.confirmPassword}
        onChange={(value) => onChange('confirmPassword', value)}
      />
    </div>
  )
}

export default AccountStep
