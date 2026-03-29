/**
 * Tests for the useAgentData custom hook — verifying fetch lifecycle,
 * loading state, error handling, and refetch behaviour.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useAgentData } from '../hooks/useAgentData'

const MOCK_DATA = {
  agentProfiles: [{ id: 'p1', name: 'Support', description: 'Helpful agent' }],
  skills: [{ id: 'sk1', name: 'Web Search', category: 'information', description: 'Search the web' }],
  layers: [{ id: 'ly1', name: 'Chain of Thought', type: 'reasoning', description: 'Step by step' }],
}

describe('useAgentData', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('starts with loading=true and data=null', () => {
    vi.mocked(fetch).mockReturnValue(new Promise(() => {})) // never resolves
    const { result } = renderHook(() => useAgentData())
    expect(result.current.loading).toBe(true)
    expect(result.current.data).toBeNull()
    expect(result.current.error).toBeNull()
  })

  it('sets data and loading=false after a successful fetch', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => MOCK_DATA,
    } as Response)

    const { result } = renderHook(() => useAgentData())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual(MOCK_DATA)
    expect(result.current.error).toBeNull()
  })

  it('sets error when fetch returns a non-ok response', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 404,
    } as Response)

    const { result } = renderHook(() => useAgentData())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toMatch(/404/)
    expect(result.current.data).toBeNull()
  })

  it('sets error when fetch throws a network error', async () => {
    vi.mocked(fetch).mockRejectedValue(new Error('Network failure'))

    const { result } = renderHook(() => useAgentData())

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBe('Network failure')
    expect(result.current.data).toBeNull()
  })

  it('refetch re-triggers loading and re-fetches data', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => MOCK_DATA,
    } as Response)

    const { result } = renderHook(() => useAgentData())
    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(fetch).toHaveBeenCalledTimes(1)

    result.current.refetch()

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(fetch).toHaveBeenCalledTimes(2)
  })

  it('data contains expected structure keys', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => MOCK_DATA,
    } as Response)

    const { result } = renderHook(() => useAgentData())
    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toHaveProperty('agentProfiles')
    expect(result.current.data).toHaveProperty('skills')
    expect(result.current.data).toHaveProperty('layers')
    expect(result.current.data!.agentProfiles[0].id).toBe('p1')
  })
})
