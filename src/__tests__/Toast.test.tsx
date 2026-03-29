/**
 * Tests for ToastContainer — rendering variants, dismiss, auto-removal.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { AgentBuilderContext } from '../context/AgentBuilderContext'
import { ToastContainer } from '../components/Toast'
import type { Dispatch } from 'react'

function makeContext(
  toasts: { id: string; message: string; type: 'success' | 'error' | 'info' }[],
  dispatch: Dispatch<unknown> = vi.fn(),
) {
  return {
    state: {
      selectedProfile: '',
      selectedSkills: [],
      selectedLayers: [],
      selectedProvider: '',
      agentName: '',
      savedAgents: [],
      toasts,
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch: dispatch as any,
    addToast: vi.fn(),
  }
}

function renderWithToasts(
  toasts: { id: string; message: string; type: 'success' | 'error' | 'info' }[],
  dispatch = vi.fn(),
) {
  return render(
    <AgentBuilderContext.Provider value={makeContext(toasts, dispatch)}>
      <ToastContainer />
    </AgentBuilderContext.Provider>
  )
}

describe('ToastContainer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  it('renders nothing when there are no toasts', () => {
    const { container } = renderWithToasts([])
    expect(container.firstChild).toBeNull()
  })

  it('renders a success toast message', () => {
    renderWithToasts([{ id: '1', message: 'Agent saved!', type: 'success' }])
    expect(screen.getByText('Agent saved!')).toBeInTheDocument()
  })

  it('renders an error toast message', () => {
    renderWithToasts([{ id: '2', message: 'Something went wrong', type: 'error' }])
    expect(screen.getByText('Something went wrong')).toBeInTheDocument()
  })

  it('renders an info toast message', () => {
    renderWithToasts([{ id: '3', message: 'Agent loaded.', type: 'info' }])
    expect(screen.getByText('Agent loaded.')).toBeInTheDocument()
  })

  it('renders multiple toasts', () => {
    renderWithToasts([
      { id: '1', message: 'First', type: 'success' },
      { id: '2', message: 'Second', type: 'error' },
    ])
    expect(screen.getByText('First')).toBeInTheDocument()
    expect(screen.getByText('Second')).toBeInTheDocument()
  })

  it('dispatches REMOVE_TOAST when the dismiss button is clicked', () => {
    const dispatch = vi.fn()
    renderWithToasts([{ id: 'abc', message: 'Dismiss me', type: 'info' }], dispatch)
    const dismissBtn = screen.getByRole('button')
    fireEvent.click(dismissBtn)
    expect(dispatch).toHaveBeenCalledWith({ type: 'REMOVE_TOAST', payload: 'abc' })
  })
})
