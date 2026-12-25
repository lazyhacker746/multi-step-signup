import { useEffect } from 'react'

interface UseLocalStorageOptions {
  enabled?: boolean
  debounceMs?: number
}

function safeSerialize(value: unknown): string | null {
  try {
    return JSON.stringify(value)
  } catch {
    return null
  }
}

export function readLocalStorage<T>(key: string, parse: (raw: unknown) => T | null): T | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) {
      return null
    }

    const parsed: unknown = JSON.parse(raw)
    return parse(parsed)
  } catch {
    return null
  }
}

function writeLocalStorage(key: string, serializedValue: string): void {
  try {
    window.localStorage.setItem(key, serializedValue)
  } catch (error) {
    console.warn('Could not save signup draft to localStorage:', error)
  }
}

export function removeLocalStorage(key: string): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.removeItem(key)
  } catch (error) {
    console.warn('Could not remove signup draft from localStorage:', error)
  }
}

export function useLocalStorage<T>(
  key: string,
  value: T,
  options: UseLocalStorageOptions = {},
): void {
  const { enabled = true, debounceMs = 300 } = options
  const serializedValue = enabled ? safeSerialize(value) : null

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    if (!enabled || serializedValue === null) {
      removeLocalStorage(key)
      return
    }

    if (debounceMs <= 0) {
      writeLocalStorage(key, serializedValue)
      return
    }

    const timeoutId = window.setTimeout(() => {
      writeLocalStorage(key, serializedValue)
    }, debounceMs)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [key, serializedValue, enabled, debounceMs])
}
