import type { SignupFormData, SignupRole, StepNumber, ThemePreference } from '../../types/signup'

const ROLE_LABELS: Record<SignupRole, string> = {
  developer: 'Developer',
  designer: 'Designer',
  student: 'Student',
  other: 'Other',
}

const THEME_LABELS: Record<ThemePreference, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
}

interface ReviewStepProps {
  data: SignupFormData
  onEditStep: (step: StepNumber) => void
}

function ReviewStep({ data, onEditStep }: ReviewStepProps) {
  return (
    <div className="review-sections">
      <section className="review-section" aria-labelledby="review-account-heading">
        <div className="review-section-header">
          <h2 id="review-account-heading">Account</h2>
          <button
            type="button"
            className="btn-link"
            aria-label="Edit account information"
            onClick={() => onEditStep(1)}
          >
            Edit
          </button>
        </div>
        <dl className="review-list">
          <div className="review-item">
            <dt>Email address</dt>
            <dd>{data.email.trim()}</dd>
          </div>
          <div className="review-item">
            <dt>Password</dt>
            <dd>{data.password ? '••••••••' : 'Not set'}</dd>
          </div>
        </dl>
      </section>

      <section className="review-section" aria-labelledby="review-personal-heading">
        <div className="review-section-header">
          <h2 id="review-personal-heading">Personal</h2>
          <button
            type="button"
            className="btn-link"
            aria-label="Edit personal information"
            onClick={() => onEditStep(2)}
          >
            Edit
          </button>
        </div>
        <dl className="review-list">
          <div className="review-item">
            <dt>Full name</dt>
            <dd>{data.fullName.trim()}</dd>
          </div>
          <div className="review-item">
            <dt>Username</dt>
            <dd>{data.username.trim()}</dd>
          </div>
          <div className="review-item">
            <dt>Country</dt>
            <dd>{data.country.trim()}</dd>
          </div>
        </dl>
      </section>

      <section className="review-section" aria-labelledby="review-preferences-heading">
        <div className="review-section-header">
          <h2 id="review-preferences-heading">Preferences</h2>
          <button
            type="button"
            className="btn-link"
            aria-label="Edit preferences"
            onClick={() => onEditStep(3)}
          >
            Edit
          </button>
        </div>
        <dl className="review-list">
          <div className="review-item">
            <dt>Role</dt>
            <dd>{ROLE_LABELS[data.role]}</dd>
          </div>
          <div className="review-item">
            <dt>Theme preference</dt>
            <dd>{THEME_LABELS[data.themePreference]}</dd>
          </div>
          <div className="review-item">
            <dt>Updates</dt>
            <dd>{data.newsletter ? 'Subscribed' : 'Not subscribed'}</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}

export default ReviewStep
