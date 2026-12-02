import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : JSON.parse(stored)
    } catch (error) {
      console.warn(`Could not read ${key} from localStorage`, error)
      return initialValue
    }
  })

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.warn(`Could not save ${key} to localStorage`, error)
      }
    }, 250)
    return () => window.clearTimeout(timeout)
  }, [key, value])

  return [value, setValue]
}
