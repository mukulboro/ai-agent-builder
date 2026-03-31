import { useDraggable } from '@dnd-kit/core'

interface DraggableChipProps {
  id: string
  name: string
  type: 'profile' | 'skill' | 'layer'
  category?: string
}

export function DraggableChip({ id, name, type, category }: DraggableChipProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { type, id, name },
  })

  const chipClass = `chip chip-${type}`

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={chipClass}
      style={{ opacity: isDragging ? 0.7 : 1, cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      <span>{name}</span>
      {category && <span className="text-xs opacity-70">({category})</span>}
    </div>
  )
}
