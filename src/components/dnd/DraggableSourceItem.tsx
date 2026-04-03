import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import styled from 'styled-components'
import type { DragEntityType, DragMeta } from '../../types/agent'

interface DraggableSourceItemProps {
  type: DragEntityType
  itemId: string
  title: string
  subtitle: string
  selected?: boolean
  onClick: () => void
}

const CardButton = styled.button<{ $selected: boolean; $dragging: boolean }>`
  width: 100%;
  border: 1px solid
    ${({ theme, $selected }) =>
      $selected ? theme.colors.info : theme.colors.border};
  background: ${({ theme, $selected }) =>
    $selected ? 'rgba(57, 86, 207, 0.12)' : theme.colors.panelSolid};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 0.75rem;
  text-align: left;
  cursor: grab;
  transition: transform 120ms ease, box-shadow 120ms ease;
  box-shadow: ${({ theme, $dragging }) => ($dragging ? theme.shadow.md : 'none')};

  &:hover {
    transform: translateY(-1px);
  }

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
  margin: 0.3rem 0 0;
  font-size: 0.86rem;
  color: ${({ theme }) => theme.colors.mutedText};
`

export function DraggableSourceItem({
  type,
  itemId,
  title,
  subtitle,
  selected = false,
  onClick,
}: DraggableSourceItemProps) {
  const meta: DragMeta = { origin: 'source', type, itemId }
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `source-${type}-${itemId}`,
    data: meta,
  })

  const actionLabel =
    type === 'profile'
      ? 'Select profile'
      : type === 'provider'
        ? 'Select provider'
        : type === 'skill'
          ? 'Add skill'
          : 'Add personality layer'

  return (
    <CardButton
      ref={setNodeRef}
      type="button"
      onClick={onClick}
      $selected={selected}
      $dragging={isDragging}
      aria-label={`${actionLabel}: ${title}`}
      style={{ transform: CSS.Translate.toString(transform) }}
      {...listeners}
      {...attributes}
    >
      <Title>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
    </CardButton>
  )
}
