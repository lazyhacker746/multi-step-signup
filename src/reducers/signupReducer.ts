import { readLocalStorage } from '../hooks/useLocalStorage'
import { getFirstInvalidStep, hasErrors, validateAllSteps, validateStep } from '../utils/validation'
import type {
  AccountField,
  FormErrors,
  PersonalField,
  SignupDraft,
  SignupFormData,
  SignupRole,
  StepNumber,
  ThemePreference,
} from '../types/signup'

export const DRAFT_STORAGE_KEY = 'multi-step-signup:draft'

export interface SignupState {
  formData: SignupFormData
  currentStep: StepNumber
  errors: FormErrors
  isSubmitted: boolean
  hasRestoredDraft: boolean
}

export const INITIAL_FORM_DATA: SignupFormData = {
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

export const INITIAL_SIGNUP_STATE: SignupState = {
  formData: INITIAL_FORM_DATA,
  currentStep: 1,
  errors: {},
  isSubmitted: false,
  hasRestoredDraft: false,
}

export type SignupAction =
  | {
      type: 'SET_TEXT_FIELD'
      field: AccountField | PersonalField
      value: string
    }
  | { type: 'SET_ROLE'; value: SignupRole }
  | { type: 'SET_THEME'; value: ThemePreference }
  | { type: 'SET_NEWSLETTER'; value: boolean }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'GO_TO_STEP'; step: StepNumber }
  | { type: 'SUBMIT_FORM' }
  | { type: 'RESET' }

function isSignupRole(value: unknown): value is SignupRole {
  return value === 'developer' || value === 'designer' || value === 'student' || value === 'other'
}

function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function toSignupDraft(data: SignupFormData): SignupDraft {
  return {
    email: data.email,
    fullName: data.fullName,
    username: data.username,
    country: data.country,
    role: data.role,
    themePreference: data.themePreference,
    newsletter: data.newsletter,
  }
}

export function hasDraftContent(data: SignupFormData): boolean {
  return (
    data.email.trim().length > 0 ||
    data.fullName.trim().length > 0 ||
    data.username.trim().length > 0 ||
    data.country.trim().length > 0 ||
    data.role !== INITIAL_FORM_DATA.role ||
    data.themePreference !== INITIAL_FORM_DATA.themePreference ||
    data.newsletter !== INITIAL_FORM_DATA.newsletter
  )
}

export function parseSignupDraft(raw: unknown): SignupDraft | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    return null
  }

  const fields = new Map<string, unknown>(Object.entries(raw))
  const getString = (key: string): string => {
    const value = fields.get(key)
    return typeof value === 'string' ? value : ''
  }

  const roleValue = fields.get('role')
  const themeValue = fields.get('themePreference')
  const newsletterValue = fields.get('newsletter')

  return {
    email: getString('email'),
    fullName: getString('fullName'),
    username: getString('username'),
    country: getString('country'),
    role: isSignupRole(roleValue) ? roleValue : INITIAL_FORM_DATA.role,
    themePreference: isThemePreference(themeValue) ? themeValue : INITIAL_FORM_DATA.themePreference,
    newsletter: typeof newsletterValue === 'boolean' ? newsletterValue : false,
  }
}

export function createInitialSignupState(storageKey: string): SignupState {
  const savedDraft = readLocalStorage(storageKey, parseSignupDraft)
  if (!savedDraft) {
    return INITIAL_SIGNUP_STATE
  }

  // Never hydrate password fields from storage.
  const formData: SignupFormData = {
    ...INITIAL_FORM_DATA,
    ...savedDraft,
    password: '',
    confirmPassword: '',
  }

  return {
    ...INITIAL_SIGNUP_STATE,
    formData,
    hasRestoredDraft: hasDraftContent(formData),
  }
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

function clearFieldErrors(errors: FormErrors, field: keyof SignupFormData): FormErrors {
  const shouldClearConfirm = field === 'password' && Boolean(errors.confirmPassword)

  if (!errors[field] && !shouldClearConfirm) {
    return errors
  }

  const next = { ...errors }
  delete next[field]

  if (shouldClearConfirm) {
    delete next.confirmPassword
  }

  return next
}

function updateTextField(
  formData: SignupFormData,
  field: AccountField | PersonalField,
  value: string,
): SignupFormData {
  switch (field) {
    case 'email':
      return { ...formData, email: value }
    case 'password':
      return { ...formData, password: value }
    case 'confirmPassword':
      return { ...formData, confirmPassword: value }
    case 'fullName':
      return { ...formData, fullName: value }
    case 'username':
      return { ...formData, username: value }
    case 'country':
      return { ...formData, country: value }
  }
}

export function signupReducer(state: SignupState, action: SignupAction): SignupState {
  switch (action.type) {
    case 'SET_TEXT_FIELD':
      return {
        ...state,
        formData: updateTextField(state.formData, action.field, action.value),
        errors: clearFieldErrors(state.errors, action.field),
      }

    case 'SET_ROLE':
      return {
        ...state,
        formData: { ...state.formData, role: action.value },
        errors: clearFieldErrors(state.errors, 'role'),
      }

    case 'SET_THEME':
      return {
        ...state,
        formData: { ...state.formData, themePreference: action.value },
        errors: clearFieldErrors(state.errors, 'themePreference'),
      }

    case 'SET_NEWSLETTER':
      return {
        ...state,
        formData: { ...state.formData, newsletter: action.value },
        errors: clearFieldErrors(state.errors, 'newsletter'),
      }

    case 'PREV_STEP':
      return {
        ...state,
        currentStep: getPrevStep(state.currentStep),
        errors: {},
      }

    case 'GO_TO_STEP':
      return {
        ...state,
        currentStep: action.step,
        errors: {},
      }

    case 'NEXT_STEP': {
      if (state.currentStep === 4) {
        return state
      }

      const stepErrors = validateStep(state.currentStep, state.formData)
      if (hasErrors(stepErrors)) {
        return {
          ...state,
          errors: stepErrors,
        }
      }

      return {
        ...state,
        currentStep: getNextStep(state.currentStep),
        errors: {},
      }
    }

    case 'SUBMIT_FORM': {
      const allErrors = validateAllSteps(state.formData)
      if (hasErrors(allErrors)) {
        const firstInvalidStep = getFirstInvalidStep(allErrors)
        return {
          ...state,
          currentStep: firstInvalidStep ?? state.currentStep,
          errors: allErrors,
        }
      }

      return {
        ...state,
        errors: {},
        isSubmitted: true,
        hasRestoredDraft: false,
      }
    }

    case 'RESET':
      return INITIAL_SIGNUP_STATE
  }
}
