import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'

interface DraggableCardProps {
  id: string
  label: string
  description: string
  badge: string
  badgeColor: string
  isSelected: boolean
  icon: string
}

export function DraggableCard({
  id,
  label,
  description,
  badge,
  badgeColor,
  isSelected,
  icon,
}: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.45 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        group relative bg-white border rounded-xl p-3 select-none transition-all duration-150
        hover:shadow-md hover:border-indigo-200 active:scale-95
        ${isSelected
          ? 'border-indigo-300 bg-indigo-50 ring-1 ring-indigo-200'
          : 'border-slate-200'}
        ${isDragging ? 'shadow-xl scale-105 z-50' : ''}
      `}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0 mt-0.5">{icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-800 truncate">{label}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${badgeColor}`}>
              {badge}
            </span>
            {isSelected && (
              <span className="text-xs px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded-full font-medium flex-shrink-0">
                ✓ Added
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">{description}</p>
        </div>
        {/* Drag handle indicator */}
        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-slate-300">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"/>
          </svg>
        </div>
      </div>
    </div>
  )
}
