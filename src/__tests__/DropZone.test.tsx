/**
 * Tests for DropZone — empty state, populated state, hint text.
 */

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { DndContext } from '@dnd-kit/core'
import { DropZone } from '../components/DropZone'
import { Zap } from 'lucide-react'

function Wrapper({ children }: { children: React.ReactNode }) {
  return <DndContext>{children}</DndContext>
}

describe('DropZone', () => {
  const baseProps = {
    id: 'skills-zone',
    label: 'Skills',
    icon: <Zap />,
    isEmpty: true,
  }

  it('renders the label', () => {
    render(
      <Wrapper>
        <DropZone {...baseProps} isEmpty={true}>{null}</DropZone>
      </Wrapper>
    )
    expect(screen.getByText('Skills')).toBeInTheDocument()
  })

  it('shows hint text when empty', () => {
    render(
      <Wrapper>
        <DropZone {...baseProps} isEmpty={true}>{null}</DropZone>
      </Wrapper>
    )
    expect(screen.getByText(/drag & drop or click to select skills/i)).toBeInTheDocument()
  })

  it('renders children when not empty', () => {
    render(
      <Wrapper>
        <DropZone {...baseProps} isEmpty={false}>
          <span>Web Search</span>
          <span>Code Execution</span>
        </DropZone>
      </Wrapper>
    )
    expect(screen.getByText('Web Search')).toBeInTheDocument()
    expect(screen.getByText('Code Execution')).toBeInTheDocument()
  })

  it('does NOT show hint text when children are present', () => {
    render(
      <Wrapper>
        <DropZone {...baseProps} isEmpty={false}>
          <span>Web Search</span>
        </DropZone>
      </Wrapper>
    )
    expect(screen.queryByText(/drag & drop/i)).not.toBeInTheDocument()
  })

  it('renders with a different label and id', () => {
    render(
      <Wrapper>
        <DropZone
          id="layers-zone"
          label="Layers"
          icon={<Zap />}
          isEmpty={true}
        >{null}</DropZone>
      </Wrapper>
    )
    expect(screen.getByText('Layers')).toBeInTheDocument()
    expect(screen.getByText(/drag & drop or click to select layers/i)).toBeInTheDocument()
  })
})
