import { useState, useEffect, useCallback } from 'react'
import type { AgentData } from '../types'

/**
 * Custom hook for fetching and managing agent catalog data.
 *
 * Fetches data once on mount with a simulated network delay (1-3s).
 * Exposes `fetchAPI` for manual reload via the UI.
 */
export function useAgentData() {
  const [data, setData] = useState<AgentData | null>(null)
  // Bug 3 fix: start as true since fetchAPI fires immediately on mount.
  // Avoids a flash of "No data loaded." before the fetch sets loading.
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAPI = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // Simulate network delay and randomness (1 to 3 seconds)
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise((resolve) => setTimeout(resolve, delay))

      const response = await fetch('/data.json')
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const jsonData: AgentData = await response.json()
      setData(jsonData)
    } catch (err: unknown) {
      // Bug 7 fix: use `unknown` instead of `any` and narrow properly.
      const message = err instanceof Error ? err.message : 'Failed to fetch agent data'
      console.error('Error fetching data:', err)
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch data on initial mount
  useEffect(() => {
    fetchAPI()
  }, [fetchAPI])

  return { data, loading, error, fetchAPI }
}
