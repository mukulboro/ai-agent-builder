import { memo } from 'react'
import { useDraggable } from '@dnd-kit/core'
import { GripVertical } from 'lucide-react'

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

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={{
        ...style,
        background: isDragging
          ? 'rgba(139,92,246,0.12)'
          : isSelected
            ? `${badgeColor}10`
            : 'rgba(15,40,62,0.28)',
        border: `1px solid ${
          isDragging
            ? 'rgba(139,92,246,0.5)'
            : isSelected
              ? `${badgeColor}40`
              : 'rgba(100,200,230,0.10)'
        }`,
        opacity: isDragging ? 0.45 : 1,
      }}
      className="relative group flex items-start gap-2 p-3 rounded-xl transition-all duration-200"
    >
      {/* Drag handle */}
      <button
        {...listeners}
        {...attributes}
        className="mt-0.5 p-0.5 rounded text-text-muted hover:text-accent cursor-grab active:cursor-grabbing shrink-0 touch-none"
        aria-label="Drag to add"
      >
        <GripVertical className="w-3.5 h-3.5" />
      </button>

      {/* Content */}
      <button className="flex-1 text-left min-w-0" onClick={onToggle}>
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="text-sm font-medium text-text-primary truncate">
            {name}
          </span>
          <span
            className="category-badge shrink-0"
            style={{
              backgroundColor: `${badgeColor}18`,
              color: badgeColor,
              border: `1px solid ${badgeColor}30`,
            }}
          >
            {badge}
          </span>
        </div>
        <p className="text-xs text-text-muted leading-relaxed line-clamp-2">
          {description}
        </p>
      </button>

      {/* Selected check */}
      {isSelected && (
        <div
          className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center animate-fade-in"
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
