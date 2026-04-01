import { useDraggable } from '@dnd-kit/core'

interface DraggableChipProps {
  id: string
  name: string
  type: 'profile' | 'skill' | 'layer'
  category?: string
  onMobileClick?: () => void
}

export function DraggableChip({ id, name, type, category, onMobileClick }: DraggableChipProps) {
  // Check if screen is desktop size (drag enabled) or mobile (click enabled)
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 960

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id,
    data: { type, id, name },
    disabled: !isDesktop,
  })

  const colorClasses = {
    profile: 'bg-profile-bg text-profile-text border-profile-border',
    skill: 'bg-skill-bg text-skill-text border-skill-border',
    layer: 'bg-layer-bg text-layer-text border-layer-border',
  }

  return (
    <div
      ref={setNodeRef}
      {...(isDesktop ? listeners : {})}
      {...attributes}
      onClick={() => !isDesktop && onMobileClick?.()}
      className={`inline-flex items-center text-xs px-2.5 py-1 rounded-[20px] border whitespace-nowrap transition-all duration-150 animate-slide-in ${colorClasses[type]} ${isDragging ? 'opacity-50 scale-[0.95]' : 'hover:opacity-75'} ${isDesktop ? 'cursor-grab' : 'cursor-pointer'}`}
      role="button"
      aria-label={`Select ${name}`}
    >
      {name}
      {category && <span className="text-xs opacity-60">({category})</span>}
    </div>
  )
}
