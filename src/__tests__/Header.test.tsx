/**
 * Tests for the Header component — rendering, session timer isolation,
 * refresh button state, and the "Review My CV" navigation button.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { Header } from '../components/Header'

describe('Header', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the brand title', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    expect(screen.getByText('AI Agent')).toBeInTheDocument()
    expect(screen.getByText('Builder')).toBeInTheDocument()
  })

  it('renders the sub-title tagline', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    expect(screen.getByText(/Design your custom AI/i)).toBeInTheDocument()
  })

  it('shows "Refresh" when not loading', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    expect(screen.getByRole('button', { name: /refresh/i })).toBeInTheDocument()
  })

  it('shows "Loading…" when loading=true', () => {
    render(<Header loading={true} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it('disables the refresh button when loading', () => {
    render(<Header loading={true} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    const btn = screen.getByRole('button', { name: /loading/i })
    expect(btn).toBeDisabled()
  })

  it('calls onRefetch when the refresh button is clicked', () => {
    const onRefetch = vi.fn()
    render(<Header loading={false} onRefetch={onRefetch} onViewCV={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: /refresh/i }))
    expect(onRefetch).toHaveBeenCalledTimes(1)
  })

  it('renders the "Review My CV" button', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    expect(screen.getByRole('button', { name: /review my cv/i })).toBeInTheDocument()
  })

  it('calls onViewCV when the CV button is clicked', () => {
    const onViewCV = vi.fn()
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={onViewCV} />)
    fireEvent.click(screen.getByRole('button', { name: /review my cv/i }))
    expect(onViewCV).toHaveBeenCalledTimes(1)
  })

  it('displays the session timer starting at 00s', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    expect(screen.getByText(/00s/)).toBeInTheDocument()
  })

  it('increments the session timer after 1 second', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    act(() => { vi.advanceTimersByTime(1000) })
    // After 1s: mins=0, secs=1 → "01s"
    const timerEl = document.querySelector('.tabular-nums')
    expect(timerEl?.textContent).toContain('01')
  })

  it('formats minutes correctly after 61 seconds', () => {
    render(<Header loading={false} onRefetch={vi.fn()} onViewCV={vi.fn()} />)
    act(() => { vi.advanceTimersByTime(61000) })
    // After 61s: mins=1, secs=1 → "1m 01s"
    const timerEl = document.querySelector('.tabular-nums')
    expect(timerEl?.textContent).toContain('1m')
  })
})
