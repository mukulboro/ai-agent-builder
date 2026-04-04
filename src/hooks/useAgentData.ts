import { useState, useEffect, useCallback } from 'react'
import type { AgentData } from '../types'

/**
 * Custom hook for fetching agent configuration data.
 * Encapsulates loading, error, and retry logic.
 * Data is fetched once on mount — no redundant re-fetches.
 */
export function useAgentData() {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // Simulate network delay (1-3s) as per original spec
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise(resolve => setTimeout(resolve, delay))

      const response = await fetch('/data.json')
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const jsonData: AgentData = await response.json()
      setData(jsonData)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch agent data'
      console.error('Error fetching data:', err)
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch once on mount
  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { data, loading, error, refetch: fetchData }
}
