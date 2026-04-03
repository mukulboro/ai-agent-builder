import { useCallback, useEffect, useState } from 'react'
import type { AgentData } from '../types/agent'

interface UseAgentDataResult {
  data: AgentData | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
}

export function useAgentData(): UseAgentDataResult {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/data.json')
      if (!response.ok) {
        throw new Error(`Failed to load data (${response.status})`)
      }

      const nextData = (await response.json()) as AgentData
      setData(nextData)
    } catch (caughtError: unknown) {
      const message =
        caughtError instanceof Error ? caughtError.message : 'Unable to fetch agent data'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  return { data, loading, error, refresh }
}
