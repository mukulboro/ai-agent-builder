import { memo } from 'react'
import { useDraggable } from '@dnd-kit/core'

interface DraggableCardProps {
  id: string
  type: 'skill' | 'layer'
  name: string
  description: string
  badge: string
  badgeColor: string
  isSelected: boolean
  onToggle: () => void
}

export const DraggableCard = memo(function DraggableCard({
  id,
  type,
  name,
  description,
  badge,
  badgeColor,
  isSelected,
  onToggle,
}: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
    data: { type, itemId: id },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onClick={onToggle}
      style={{
        transform: transform
          ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
          : undefined,
        background: isDragging
          ? 'rgba(139,92,246,0.14)'
          : isSelected
            ? `${badgeColor}12`
            : 'rgba(15,40,62,0.28)',
        border: `1px solid ${
          isDragging
            ? 'rgba(139,92,246,0.55)'
            : isSelected
              ? `${badgeColor}45`
              : 'rgba(100,200,230,0.12)'
        }`,
        opacity: isDragging ? 0.45 : 1,
        boxShadow: isDragging
          ? `0 16px 40px rgba(139,92,246,0.25)`
          : isSelected
            ? `0 0 12px ${badgeColor}18`
            : 'none',
      }}
      className="relative group p-3 rounded-xl transition-all duration-200 cursor-grab active:cursor-grabbing select-none touch-none"
    >
      {/* Name + badge row */}
      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
        <span className="text-sm font-semibold text-text-primary truncate">
          {name}
        </span>
        <span
          className="category-badge shrink-0"
          style={{
            backgroundColor: `${badgeColor}18`,
            color: badgeColor,
            border: `1px solid ${badgeColor}32`,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
        {description}
      </p>

      {/* Selected check */}
      {isSelected && (
        <div
          className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center animate-fade-in pointer-events-none"
          style={{ backgroundColor: badgeColor }}
        >
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  )
})
