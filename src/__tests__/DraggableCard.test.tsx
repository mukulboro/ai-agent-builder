/**
 * Tests for DraggableCard — rendering, visual states, click-to-toggle,
 * and drag attribute presence.
 */

import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { DndContext } from '@dnd-kit/core'
import { DraggableCard } from '../components/DraggableCard'

function Wrapper({ children }: { children: React.ReactNode }) {
  return <DndContext>{children}</DndContext>
}

const defaultProps = {
  id: 'sk_search',
  type: 'skill' as const,
  name: 'Web Search',
  description: 'Search the live internet for up-to-date information.',
  badge: 'information',
  badgeColor: '#f59e0b',
  isSelected: false,
  onToggle: vi.fn(),
}

describe('DraggableCard', () => {
  it('renders the card name', () => {
    render(<Wrapper><DraggableCard {...defaultProps} /></Wrapper>)
    expect(screen.getByText('Web Search')).toBeInTheDocument()
  })

  it('renders the badge label', () => {
    render(<Wrapper><DraggableCard {...defaultProps} /></Wrapper>)
    expect(screen.getByText('information')).toBeInTheDocument()
  })

  it('renders the description', () => {
    render(<Wrapper><DraggableCard {...defaultProps} /></Wrapper>)
    expect(screen.getByText(/Search the live internet/)).toBeInTheDocument()
  })

  it('calls onToggle when the card is clicked', () => {
    const onToggle = vi.fn()
    render(<Wrapper><DraggableCard {...defaultProps} onToggle={onToggle} /></Wrapper>)
    fireEvent.click(screen.getByText('Web Search'))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })

  it('does NOT show a checkmark when isSelected=false', () => {
    render(<Wrapper><DraggableCard {...defaultProps} isSelected={false} /></Wrapper>)
    const checkSvg = screen.queryByLabelText(/selected/i)
    expect(checkSvg).not.toBeInTheDocument()
  })

  it('shows a checkmark when isSelected=true', () => {
    render(<Wrapper><DraggableCard {...defaultProps} isSelected={true} /></Wrapper>)
    // The check SVG path is present inside the tick badge
    const card = screen.getByText('Web Search').closest('div[draggable], div[data-testid]') ?? document.body
    const tick = card.querySelector('svg path[d*="M5 13"]')
    expect(tick).not.toBeNull()
  })

  it('has cursor-grab class for drag affordance', () => {
    const { container } = render(<Wrapper><DraggableCard {...defaultProps} /></Wrapper>)
    const card = container.firstChild as HTMLElement
    expect(card.className).toMatch(/cursor-grab/)
  })

  it('renders a layer variant correctly', () => {
    render(
      <Wrapper>
        <DraggableCard
          {...defaultProps}
          id="ly_cot"
          type="layer"
          name="Chain of Thought"
          badge="reasoning"
          badgeColor="#ec4899"
        />
      </Wrapper>
    )
    expect(screen.getByText('Chain of Thought')).toBeInTheDocument()
    expect(screen.getByText('reasoning')).toBeInTheDocument()
  })
})
