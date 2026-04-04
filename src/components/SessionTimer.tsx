/**
 * Bug 6 Fix: SessionTimer extracted to its own component.
 *
 * Previously, the `sessionTime` state lived in the root App component,
 * causing the ENTIRE component tree to re-render every single second.
 * By isolating the timer here, only this small component re-renders.
 */
import { useState, useEffect } from 'react'

export function SessionTimer() {
  const [sessionTime, setSessionTime] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0')
    const s = (secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  return (
    <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
      <span className="font-mono font-medium">{formatTime(sessionTime)}</span>
    </div>
  )
}
