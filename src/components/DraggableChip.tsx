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

  const colorClasses = {
    profile: 'bg-profile-bg text-profile-text border-profile-border',
    skill: 'bg-skill-bg text-skill-text border-skill-border',
    layer: 'bg-layer-bg text-layer-text border-layer-border',
  }

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`inline-flex items-center text-[10px] px-[9px] py-[3px] rounded-[20px] border cursor-grab whitespace-nowrap transition-all duration-150 animate-slide-in ${colorClasses[type]} ${isDragging ? 'opacity-50 cursor-grabbing scale-[0.95]' : 'hover:opacity-75'}`}
      role="button"
      aria-label={`Drag ${name}`}
    >
      {name}
      {category && <span className="text-[9px] opacity-60">({category})</span>}
    </div>
  )
}
