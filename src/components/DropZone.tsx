import { memo, type ReactNode } from 'react'
import { useDroppable } from '@dnd-kit/core'

interface DropZoneProps {
  id: string
  label: string
  icon: ReactNode
  children: ReactNode
  isEmpty: boolean
}

export const DropZone = memo(function DropZone({ id, label, icon, children, isEmpty }: DropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({ id })

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {icon}
        <h3 className="text-[11px] font-semibold text-text-muted uppercase tracking-widest">
          {label}
        </h3>
      </div>
      <div
        ref={setNodeRef}
        className="p-3 rounded-xl transition-all duration-300"
        style={{
          border: isOver
            ? '2px dashed rgba(139,92,246,0.6)'
            : isEmpty
              ? '2px dashed rgba(100,200,230,0.15)'
              : '1px solid rgba(100,200,230,0.10)',
          background: isOver
            ? 'rgba(139,92,246,0.08)'
            : isEmpty
              ? 'transparent'
              : 'rgba(15,40,62,0.18)',
          minHeight: isEmpty ? '64px' : undefined,
          boxShadow: isOver ? 'inset 0 0 20px rgba(139,92,246,0.06)' : 'none',
        }}
      >
        {isEmpty ? (
          <div
            className="flex items-center justify-center h-full py-2 text-center transition-colors"
            style={{ color: isOver ? '#a78bfa' : '#5a7a90' }}
          >
            <p className="text-xs">
              {isOver
                ? 'Release to add!'
                : `Drag & drop or click to select ${label.toLowerCase()}`}
            </p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">{children}</div>
        )}
      </div>
    </div>
  )
})
