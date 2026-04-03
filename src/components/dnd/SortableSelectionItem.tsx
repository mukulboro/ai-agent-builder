import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import styled from 'styled-components'
import { Button } from '../shared/Button'
import type { DragEntityType, DragMeta } from '../../types/agent'

interface SortableSelectionItemProps {
  type: DragEntityType
  itemId: string
  title: string
  subtitle: string
  onRemove: () => void
}

const Wrapper = styled.article<{ $dragging: boolean }>`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.panelSolid};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 0.72rem;
  display: grid;
  gap: 0.45rem;
  box-shadow: ${({ theme, $dragging }) => ($dragging ? theme.shadow.md : 'none')};
`

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.8rem;
  align-items: flex-start;
`

const DragHandle = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.panelSolid};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 0.2rem 0.4rem;
  color: ${({ theme }) => theme.colors.mutedText};
  cursor: grab;
  user-select: none;

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.info};
    outline-offset: 2px;
  }
`

const Title = styled.p`
  margin: 0;
  font-weight: 700;
`

const Subtitle = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.mutedText};
`

export function SortableSelectionItem({
  type,
  itemId,
  title,
  subtitle,
  onRemove,
}: SortableSelectionItemProps) {
  const meta: DragMeta = { origin: 'selected', type, itemId }
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({
      id: `${type}-${itemId}`,
      data: meta,
    })

  return (
    <Wrapper
      ref={setNodeRef}
      $dragging={isDragging}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <Row>
        <div>
          <Title>{title}</Title>
          <Subtitle>{subtitle}</Subtitle>
        </div>
        <DragHandle
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Reorder ${title}`}
        >
          :::
        </DragHandle>
      </Row>
      <div>
        <Button
          type="button"
          $variant="neutral"
          onClick={onRemove}
          aria-label={`Remove ${title}`}
        >
          Remove
        </Button>
      </div>
    </Wrapper>
  )
}
