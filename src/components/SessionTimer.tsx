import { useState, useEffect } from 'react'

/**
 * Self-contained session timer component.
 *
 * Isolated in its own component so the 1-second state update
 * only triggers a re-render of this small subtree — not the
 * entire application.
 */
export function SessionTimer() {
  const [sessionTime, setSessionTime] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <span style={{ fontSize: '0.9rem', color: '#666' }}>
      Session Active: {sessionTime}s
    </span>
  )
}
