import FormField from '../FormField'
import type { FormErrors, PersonalField, SignupFormData } from '../../types/signup'

interface PersonalStepProps {
  values: Pick<SignupFormData, PersonalField>
  errors: FormErrors
  onChange: (field: PersonalField, value: string) => void
}

function PersonalStep({ values, errors, onChange }: PersonalStepProps) {
  return (
    <div className="step-fields">
      <FormField
        id="fullName"
        label="Full name"
        type="text"
        value={values.fullName}
        placeholder="Jane Doe"
        autoComplete="name"
        error={errors.fullName}
        onChange={(value) => onChange('fullName', value)}
      />
      <FormField
        id="username"
        label="Username"
        type="text"
        value={values.username}
        placeholder="janedoe"
        autoComplete="username"
        error={errors.username}
        onChange={(value) => onChange('username', value)}
      />
      <FormField
        id="country"
        label="Country"
        type="text"
        value={values.country}
        placeholder="Pakistan"
        autoComplete="country-name"
        error={errors.country}
        onChange={(value) => onChange('country', value)}
      />
    </div>
  )
}

export default PersonalStep
