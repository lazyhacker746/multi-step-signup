import type {
  FormErrors,
  SignupFormData,
  SignupRole,
  StepNumber,
  ThemePreference,
} from '../types/signup'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/

const VALID_ROLES: SignupRole[] = ['developer', 'designer', 'student', 'other']
const VALID_THEMES: ThemePreference[] = ['light', 'dark', 'system']

const FIELD_ORDER: (keyof SignupFormData)[] = [
  'email',
  'password',
  'confirmPassword',
  'fullName',
  'username',
  'country',
  'role',
  'themePreference',
  'newsletter',
]

export function validateAccountStep(data: SignupFormData): FormErrors {
  const errors: FormErrors = {}
  const trimmedEmail = data.email.trim()

  if (!trimmedEmail) {
    errors.email = 'Email address is required.'
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.'
  }

  if (data.password.length === 0) {
    errors.password = 'Password is required.'
  } else if (data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.'
  }

  if (data.confirmPassword.length === 0) {
    errors.confirmPassword = 'Confirm your password.'
  } else if (data.confirmPassword !== data.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

export function validatePersonalStep(data: SignupFormData): FormErrors {
  const errors: FormErrors = {}
  const trimmedFullName = data.fullName.trim()
  const trimmedUsername = data.username.trim()
  const trimmedCountry = data.country.trim()

  if (!trimmedFullName) {
    errors.fullName = 'Full name is required.'
  } else if (trimmedFullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters long.'
  }

  if (!trimmedUsername) {
    errors.username = 'Username is required.'
  } else if (!USERNAME_PATTERN.test(trimmedUsername)) {
    errors.username = 'Username must be 3–20 characters using letters, numbers, or underscores.'
  }

  if (!trimmedCountry) {
    errors.country = 'Country is required.'
  } else if (trimmedCountry.length < 2) {
    errors.country = 'Country must be at least 2 characters long.'
  }

  return errors
}

export function validatePreferencesStep(data: SignupFormData): FormErrors {
  const errors: FormErrors = {}

  if (!VALID_ROLES.includes(data.role)) {
    errors.role = 'Select a valid role.'
  }

  if (!VALID_THEMES.includes(data.themePreference)) {
    errors.themePreference = 'Select a valid theme preference.'
  }

  return errors
}

export function validateStep(step: StepNumber, data: SignupFormData): FormErrors {
  if (step === 1) return validateAccountStep(data)
  if (step === 2) return validatePersonalStep(data)
  if (step === 3) return validatePreferencesStep(data)
  return {}
}

export function validateAllSteps(data: SignupFormData): FormErrors {
  return {
    ...validateAccountStep(data),
    ...validatePersonalStep(data),
    ...validatePreferencesStep(data),
  }
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0
}

export function getFirstInvalidStep(errors: FormErrors): StepNumber | null {
  if (errors.email || errors.password || errors.confirmPassword) return 1
  if (errors.fullName || errors.username || errors.country) return 2
  if (errors.role || errors.themePreference || errors.newsletter) return 3
  return null
}

export function getFirstInvalidField(errors: FormErrors): keyof SignupFormData | null {
  for (const field of FIELD_ORDER) {
    if (errors[field]) {
      return field
    }
  }
  return null
}
