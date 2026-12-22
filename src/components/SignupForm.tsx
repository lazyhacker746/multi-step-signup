import StepIndicator from './StepIndicator'
import FormNavigation from './FormNavigation'
import AccountStep from './steps/AccountStep'
import type { StepMeta, StepNumber, SignupFormData } from '../types/signup'

const STEPS: StepMeta[] = [
  { step: 1, label: 'Account', title: 'Account information' },
  { step: 2, label: 'Personal', title: 'Personal information' },
  { step: 3, label: 'Preferences', title: 'Preferences' },
  { step: 4, label: 'Review', title: 'Review and submit' },
]

const INITIAL_FORM_DATA: SignupFormData = {
  email: '',
  password: '',
  confirmPassword: '',
  fullName: '',
  username: '',
  country: '',
  role: 'developer',
  themePreference: 'system',
  newsletter: false,
}

function SignupForm() {
  const currentStep: StepNumber = 1
  const activeStep = STEPS.find((item) => item.step === currentStep) ?? STEPS[0]

  const handleFieldChange = () => {}
  const handleBack = () => {}

  return (
    <section className="signup-card" aria-labelledby="signup-heading">
      <StepIndicator steps={STEPS} currentStep={currentStep} />

      <header className="signup-header">
        <h1 id="signup-heading">Create your account</h1>
        <p className="signup-subtitle">
          Step {currentStep} of {STEPS.length} — {activeStep.title}
        </p>
      </header>

      <form onSubmit={(event) => event.preventDefault()} noValidate>
        <AccountStep
          values={{
            email: INITIAL_FORM_DATA.email,
            password: INITIAL_FORM_DATA.password,
            confirmPassword: INITIAL_FORM_DATA.confirmPassword,
          }}
          errors={{}}
          onChange={handleFieldChange}
        />

        <FormNavigation currentStep={currentStep} totalSteps={STEPS.length} onBack={handleBack} />
      </form>
    </section>
  )
}

export default SignupForm
