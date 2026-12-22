import type { StepNumber } from '../types/signup'

interface FormNavigationProps {
  currentStep: StepNumber
  totalSteps: number
  onBack: () => void
}

function FormNavigation({ currentStep, totalSteps, onBack }: FormNavigationProps) {
  const isFirstStep = currentStep === 1
  const isLastStep = currentStep === totalSteps

  return (
    <div className="form-navigation">
      {!isFirstStep && (
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
      )}
      <button type="submit" className="btn btn-primary">
        {isLastStep ? 'Create account' : 'Continue'}
      </button>
    </div>
  )
}

export default FormNavigation
