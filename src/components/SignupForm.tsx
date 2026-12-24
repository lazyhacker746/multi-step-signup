import { useState } from 'react'
import StepIndicator from './StepIndicator'
import FormNavigation from './FormNavigation'
import AccountStep from './steps/AccountStep'
import PersonalStep from './steps/PersonalStep'
import PreferencesStep from './steps/PreferencesStep'
import type { SignupFormData, StepMeta, StepNumber } from '../types/signup'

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

function getNextStep(step: StepNumber): StepNumber {
  if (step === 1) return 2
  if (step === 2) return 3
  return 4
}

function getPrevStep(step: StepNumber): StepNumber {
  if (step === 4) return 3
  if (step === 3) return 2
  return 1
}

function SignupForm() {
  const [formData, setFormData] = useState<SignupFormData>(INITIAL_FORM_DATA)
  const [currentStep, setCurrentStep] = useState<StepNumber>(1)

  const activeStep = STEPS.find((item) => item.step === currentStep) ?? STEPS[0]

  function handleFieldChange<K extends keyof SignupFormData>(field: K, value: SignupFormData[K]) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  function handleBack() {
    setCurrentStep((prev) => getPrevStep(prev))
  }

  function handleNext() {
    if (currentStep === STEPS.length) {
      console.log('Form submitted')
      return
    }

    setCurrentStep((prev) => getNextStep(prev))
  }

  return (
    <section className="signup-card" aria-labelledby="signup-heading">
      <StepIndicator steps={STEPS} currentStep={currentStep} />

      <header className="signup-header">
        <h1 id="signup-heading">Create your account</h1>
        <p className="signup-subtitle">
          Step {currentStep} of {STEPS.length} — {activeStep.title}
        </p>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          handleNext()
        }}
        noValidate
      >
        {currentStep === 1 && (
          <AccountStep
            values={{
              email: formData.email,
              password: formData.password,
              confirmPassword: formData.confirmPassword,
            }}
            errors={{}}
            onChange={handleFieldChange}
          />
        )}

        {currentStep === 2 && (
          <PersonalStep
            values={{
              fullName: formData.fullName,
              username: formData.username,
              country: formData.country,
            }}
            errors={{}}
            onChange={handleFieldChange}
          />
        )}

        {currentStep === 3 && (
          <PreferencesStep
            values={{
              role: formData.role,
              themePreference: formData.themePreference,
              newsletter: formData.newsletter,
            }}
            errors={{}}
            onChange={handleFieldChange}
          />
        )}

        {currentStep === 4 && <p className="step-placeholder">Review summary.</p>}

        <FormNavigation currentStep={currentStep} totalSteps={STEPS.length} onBack={handleBack} />
      </form>
    </section>
  )
}

export default SignupForm
