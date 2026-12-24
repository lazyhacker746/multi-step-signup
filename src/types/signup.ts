export type StepNumber = 1 | 2 | 3 | 4

export type SignupRole = 'developer' | 'designer' | 'student' | 'other'

export type ThemePreference = 'light' | 'dark' | 'system'

export interface SignupFormData {
  email: string
  password: string
  confirmPassword: string

  fullName: string
  username: string
  country: string

  role: SignupRole
  themePreference: ThemePreference
  newsletter: boolean
}

export type AccountField = 'email' | 'password' | 'confirmPassword'

export type PersonalField = 'fullName' | 'username' | 'country'

export type PreferencesField = 'role' | 'themePreference' | 'newsletter'

export type SignupDraft = Omit<SignupFormData, 'password' | 'confirmPassword'>

export type FormErrors = Partial<Record<keyof SignupFormData, string>>

export interface StepMeta {
  step: StepNumber
  label: string
  title: string
}
