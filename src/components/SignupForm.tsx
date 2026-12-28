import { useEffect, useReducer, useRef } from 'react'
import StepIndicator from './StepIndicator'
import FormNavigation from './FormNavigation'
import AccountStep from './steps/AccountStep'
import PersonalStep from './steps/PersonalStep'
import PreferencesStep from './steps/PreferencesStep'
import ReviewStep from './steps/ReviewStep'
import { useLocalStorage } from '../hooks/useLocalStorage'
import {
  DRAFT_STORAGE_KEY,
  createInitialSignupState,
  hasDraftContent,
  signupReducer,
  toSignupDraft,
} from '../reducers/signupReducer'
import {
  getFirstInvalidField,
  hasErrors,
  validateAllSteps,
  validateStep,
} from '../utils/validation'
import type {
  AccountField,
  PersonalField,
  SignupFormData,
  SignupRole,
  StepMeta,
  StepNumber,
  ThemePreference,
} from '../types/signup'

const STEPS: StepMeta[] = [
  { step: 1, label: 'Account', title: 'Account information' },
  { step: 2, label: 'Personal', title: 'Personal information' },
  { step: 3, label: 'Preferences', title: 'Preferences' },
  { step: 4, label: 'Review', title: 'Review and submit' },
]

function getFieldSelector(field: keyof SignupFormData): string {
  if (field === 'themePreference') {
    return 'input[name="themePreference"]'
  }
  return `#${field}`
}

function SignupForm() {
  const [state, dispatch] = useReducer(signupReducer, DRAFT_STORAGE_KEY, createInitialSignupState)
  const formRef = useRef<HTMLFormElement>(null)
  const pendingFocusFieldRef = useRef<keyof SignupFormData | null>(null)

  const { formData, currentStep, errors, isSubmitted, hasRestoredDraft } = state

  // Derived values stay in render — no effect needed.
  const activeStep = STEPS.find((item) => item.step === currentStep) ?? STEPS[0]
  const draft = toSignupDraft(formData)
  const shouldPersistDraft = !isSubmitted && hasDraftContent(formData)

  // Debounced sync to localStorage with clearTimeout cleanup.
  useLocalStorage(DRAFT_STORAGE_KEY, draft, {
    enabled: shouldPersistDraft,
    debounceMs: 300,
  })

  // Focus first invalid field after React commits the updated step/DOM.
  useEffect(() => {
    const fieldToFocus = pendingFocusFieldRef.current
    if (fieldToFocus === null) {
      return
    }

    pendingFocusFieldRef.current = null
    const selector = getFieldSelector(fieldToFocus)
    formRef.current?.querySelector<HTMLElement>(selector)?.focus()
  }, [currentStep, errors])

  function handleTextFieldChange(field: AccountField | PersonalField, value: string) {
    dispatch({ type: 'SET_TEXT_FIELD', field, value })
  }

  function handleRoleChange(value: SignupRole) {
    dispatch({ type: 'SET_ROLE', value })
  }

  function handleThemeChange(value: ThemePreference) {
    dispatch({ type: 'SET_THEME', value })
  }

  function handleNewsletterChange(value: boolean) {
    dispatch({ type: 'SET_NEWSLETTER', value })
  }

  function handleBack() {
    dispatch({ type: 'PREV_STEP' })
  }

  function handleEditStep(step: StepNumber) {
    dispatch({ type: 'GO_TO_STEP', step })
  }

  function handleReset() {
    dispatch({ type: 'RESET' })
  }

  function handleNext() {
    if (currentStep === STEPS.length) {
      const allErrors = validateAllSteps(formData)
      if (hasErrors(allErrors)) {
        pendingFocusFieldRef.current = getFirstInvalidField(allErrors)
      }
      dispatch({ type: 'SUBMIT_FORM' })
      return
    }

    const stepErrors = validateStep(currentStep, formData)
    if (hasErrors(stepErrors)) {
      pendingFocusFieldRef.current = getFirstInvalidField(stepErrors)
    }
    dispatch({ type: 'NEXT_STEP' })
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

      {hasRestoredDraft && currentStep === 1 && (
        <div className="draft-notice" role="status">
          <p className="draft-notice-text">Draft restored. Re-enter your password to continue.</p>
          <button type="button" className="btn-link" onClick={handleReset}>
            Discard draft
          </button>
        </div>
      )}

      <form
        ref={formRef}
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
            onChange={handleTextFieldChange}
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
            onChange={handleTextFieldChange}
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
            onRoleChange={handleRoleChange}
            onThemeChange={handleThemeChange}
            onNewsletterChange={handleNewsletterChange}
          />
        )}

        {currentStep === 4 && <ReviewStep data={formData} onEditStep={handleEditStep} />}

        <FormNavigation currentStep={currentStep} totalSteps={STEPS.length} onBack={handleBack} />
      </form>
    </section>
  )
}

export default SignupForm
