import { useEffect, useState } from 'react'

export function useSessionTimer(): number {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    return () => window.clearInterval(id)
  }, [])

  return seconds
}
