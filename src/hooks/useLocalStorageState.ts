import { useCallback, useState } from 'react'

function readStoredValue<T>(key: string, initialValue: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) {
      return initialValue
    }

    return JSON.parse(raw) as T
  } catch {
    return initialValue
  }
}

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readStoredValue(key, initialValue))

  const setStoredValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const computed = next instanceof Function ? next(prev) : next
        window.localStorage.setItem(key, JSON.stringify(computed))
        return computed
      })
    },
    [key],
  )

  return [value, setStoredValue] as const
}
