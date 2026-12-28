import type { StepMeta, StepNumber } from '../types/signup'

interface StepIndicatorProps {
  steps: StepMeta[]
  currentStep: StepNumber
}

function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Signup progress">
      <ol className="step-indicator">
        {steps.map((item) => {
          const isActive = item.step === currentStep
          const isCompleted = item.step < currentStep
          const itemClassName = [
            'step-item',
            isActive ? 'is-active' : '',
            isCompleted ? 'is-completed' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <li
              key={item.step}
              className={itemClassName}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="step-number">{item.step}</span>
              <span className="step-number">{item.label}</span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default StepIndicator
