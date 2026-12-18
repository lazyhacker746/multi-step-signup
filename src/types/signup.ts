export type StepNumber = 1 | 2 | 3 | 4

export type SignupRole = 'developer' | 'designer' | 'student' | 'other'

export type ThemePreference = 'light' | 'Dark' | 'system'

export interface SignUpFormData {
  email: string
  password: string
  confirmPassword: string

  fullName: string
  username: string
  country: string

  role: SignupRole
  themePreference: ThemePreference
  newsLetter: boolean
}

export type SignUpDraft = Omit<SignUpFormData, 'password' | 'confirmPassword'>
export type FormErrors = Partial<Record<keyof SignUpFormData, string>>

export interface StepMeta {
  step: StepNumber
  label: string
  title: string
}
