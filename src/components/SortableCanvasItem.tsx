import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface SortableCanvasItemProps {
  id: string
  label: string
  badge: string
  badgeColor: string
  icon: string
  onRemove: () => void
}

export function SortableCanvasItem({
  id,
  label,
  badge,
  badgeColor,
  icon,
  onRemove,
}: SortableCanvasItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : undefined,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-3 py-2.5
        shadow-sm hover:shadow-md transition-all duration-150 group
        ${isDragging ? 'border-indigo-300 shadow-lg' : ''}
      `}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="flex-shrink-0 cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500 transition-colors p-1 -ml-1 rounded"
        aria-label="Drag to reorder"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"/>
        </svg>
      </button>

      <span className="text-base flex-shrink-0">{icon}</span>

      <div className="flex-1 min-w-0">
        <span className="text-sm font-medium text-slate-800 truncate block">{label}</span>
      </div>

      <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${badgeColor}`}>
        {badge}
      </span>

      <button
        onClick={(e) => {
          e.stopPropagation()
          onRemove()
        }}
        className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full
          text-slate-300 hover:text-red-500 hover:bg-red-50 transition-colors ml-1"
        aria-label="Remove"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
