import { useDroppable } from '@dnd-kit/core'
import styled from 'styled-components'
import type { PropsWithChildren } from 'react'

interface DropZoneProps extends PropsWithChildren {
  id: string
  title: string
  hint: string
}

const Wrapper = styled.section<{ $isOver: boolean }>`
  border: 2px dashed
    ${({ theme, $isOver }) => ($isOver ? theme.colors.accent : theme.colors.border)};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme, $isOver }) =>
    $isOver ? theme.colors.dropHint : theme.colors.panelSolid};
  padding: 0.85rem;
  display: grid;
  gap: 0.7rem;
  min-height: 130px;
`

const Title = styled.h3`
  margin: 0;
  font-size: 1rem;
`

const Hint = styled.p`
  margin: 0;
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.mutedText};
`

export function DropZone({ id, title, hint, children }: DropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({ id })

  return (
    <Wrapper ref={setNodeRef} $isOver={isOver}>
      <div>
        <Title>{title}</Title>
        <Hint>{hint}</Hint>
      </div>
      {children}
    </Wrapper>
  )
}
