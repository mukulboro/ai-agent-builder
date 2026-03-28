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
  const [loading, setLoading] = useState(false)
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
    } catch (err: any) {
      console.error('Error fetching data:', err)
      setError(err.message || 'Failed to fetch agent data')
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
