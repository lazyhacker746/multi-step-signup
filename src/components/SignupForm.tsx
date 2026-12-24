import { useState } from 'react'
import StepIndicator from './StepIndicator'
import FormNavigation from './FormNavigation'
import AccountStep from './steps/AccountStep'
import PersonalStep from './steps/PersonalStep'
import PreferencesStep from './steps/PreferencesStep'
import ReviewStep from './steps/ReviewStep'
import { getFirstInvalidStep, hasErrors, validateAllSteps, validateStep } from '../utils/validation'
import type { FormErrors, SignupFormData, StepMeta, StepNumber } from '../types/signup'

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
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const activeStep = STEPS.find((item) => item.step === currentStep) ?? STEPS[0]

  function handleFieldChange<K extends keyof SignupFormData>(field: K, value: SignupFormData[K]) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))

    setErrors((prev) => {
      const shouldClearConfirm = field === 'password' && Boolean(prev.confirmPassword)

      if (!prev[field] && !shouldClearConfirm) {
        return prev
      }

      const next = { ...prev }
      delete next[field]

      if (shouldClearConfirm) {
        delete next.confirmPassword
      }

      return next
    })
  }

  function handleBack() {
    setErrors({})
    setCurrentStep((prev) => getPrevStep(prev))
  }

  function handleEditStep(step: StepNumber) {
    setErrors({})
    setCurrentStep(step)
  }

  function handleReset() {
    setFormData(INITIAL_FORM_DATA)
    setCurrentStep(1)
    setErrors({})
    setIsSubmitted(false)
  }

  function handleNext() {
    if (currentStep === STEPS.length) {
      const allErrors = validateAllSteps(formData)
      if (hasErrors(allErrors)) {
        setErrors(allErrors)
        const firstInvalidStep = getFirstInvalidStep(allErrors)
        if (firstInvalidStep !== null) {
          setCurrentStep(firstInvalidStep)
        }
        return
      }

      setErrors({})
      setIsSubmitted(true)
      return
    }

    const stepErrors = validateStep(currentStep, formData)
    if (hasErrors(stepErrors)) {
      setErrors(stepErrors)
      return
    }

    setErrors({})
    setCurrentStep((prev) => getNextStep(prev))
  }

  if (isSubmitted) {
    return (
      <section className="signup-card confirmation-card" aria-labelledby="signup-success-heading">
        <div className="confirmation-badge" aria-hidden="true">
          ✓
        </div>
        <h1 id="signup-success-heading">Account created</h1>
        <p className="confirmation-text">
          Your details for <strong>{formData.email.trim()}</strong> are ready. This is a client-side
          demo, so no data was sent to a server.
        </p>
        <button type="button" className="btn btn-primary confirmation-button" onClick={handleReset}>
          Start over
        </button>
      </section>
    )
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
            errors={errors}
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
            errors={errors}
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
            errors={errors}
            onChange={handleFieldChange}
          />
        )}

        {currentStep === 4 && <ReviewStep data={formData} onEditStep={handleEditStep} />}

        <FormNavigation currentStep={currentStep} totalSteps={STEPS.length} onBack={handleBack} />
      </form>
    </section>
  )
}

export default SignupForm
