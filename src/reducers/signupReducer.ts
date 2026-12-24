import { getFirstInvalidStep, hasErrors, validateAllSteps, validateStep } from '../utils/validation'
import type {
  AccountField,
  FormErrors,
  PersonalField,
  SignupFormData,
  SignupRole,
  StepNumber,
  ThemePreference,
} from '../types/signup'

export interface SignupState {
  formData: SignupFormData
  currentStep: StepNumber
  errors: FormErrors
  isSubmitted: boolean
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
      }
    }

    case 'RESET':
      return INITIAL_SIGNUP_STATE
  }
}
