import { useState, useEffect } from 'react'

/**
 * Self-contained session timer — isolated re-render scope.
 */
export function SessionTimer() {
  const [sessionTime, setSessionTime] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const mins = Math.floor(sessionTime / 60)
  const secs = sessionTime % 60

  return (
    <span className="text-xs tabular-nums text-text-muted">
      {mins > 0 ? `${mins}m ${secs}s` : `${secs}s`}
    </span>
  )
}
