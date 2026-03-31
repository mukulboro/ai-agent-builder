import { useCallback, useEffect, useRef, useState } from 'react'

import { PROVIDERS } from '../lib/providers'
import type { AgentCatalog, AgentCatalogResponse } from '../types'

interface CatalogState {
  catalog: AgentCatalog | null
  error: string | null
  isLoading: boolean
}

let cachedCatalog: AgentCatalog | null = null

function createCatalog(response: AgentCatalogResponse): AgentCatalog {
  return {
    ...response,
    providers: PROVIDERS,
  }
}

export function useAgentCatalog() {
  const requestIdRef = useRef(0)
  const [state, setState] = useState<CatalogState>({
    catalog: cachedCatalog,
    error: null,
    isLoading: !cachedCatalog,
  })

  const fetchCatalog = useCallback(async (force = false) => {
    if (cachedCatalog && !force) {
      setState({
        catalog: cachedCatalog,
        error: null,
        isLoading: false,
      })
      return
    }

    requestIdRef.current += 1
    const requestId = requestIdRef.current

    setState((current) => ({
      ...current,
      error: null,
      isLoading: true,
    }))

    try {
      const response = await fetch('/data.json', {
        cache: force ? 'no-store' : 'default',
      })
      if (!response.ok) {
        throw new Error(`Failed to load builder catalog (${response.status}).`)
      }

      const payload = (await response.json()) as AgentCatalogResponse
      const nextCatalog = createCatalog(payload)
      cachedCatalog = nextCatalog

      if (requestId !== requestIdRef.current) {
        return
      }

      setState({
        catalog: nextCatalog,
        error: null,
        isLoading: false,
      })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'The builder catalog could not be loaded.'

      if (requestId !== requestIdRef.current) {
        return
      }

      setState((current) => ({
        catalog: current.catalog,
        error: message,
        isLoading: false,
      }))
    }
  }, [])

  useEffect(() => {
    void fetchCatalog()
  }, [fetchCatalog])

  const reloadCatalog = useCallback(() => {
    void fetchCatalog(true)
  }, [fetchCatalog])

  return {
    ...state,
    reloadCatalog,
  }
}
