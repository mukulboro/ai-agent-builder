import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface SortableChipProps {
  id: string
  label: string
  categoryLabel: string
  chipColorClass: string
  onRemove: () => void
}

function GripIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <circle cx="3.5" cy="2" r="1" />
      <circle cx="8.5" cy="2" r="1" />
      <circle cx="3.5" cy="6" r="1" />
      <circle cx="8.5" cy="6" r="1" />
      <circle cx="3.5" cy="10" r="1" />
      <circle cx="8.5" cy="10" r="1" />
    </svg>
  )
}

export function SortableChip({ id, label, categoryLabel, chipColorClass, onRemove }: SortableChipProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`group inline-flex items-center gap-1 rounded-full border border-border bg-surface py-1 pl-1 pr-1 text-sm text-text transition-all hover:border-border-strong ${
        isDragging ? 'opacity-40 ring-2 ring-primary-500 z-10' : ''
      }`}
    >
      {/* Drag handle */}
      <button
        ref={setActivatorNodeRef}
        {...listeners}
        className="drag-handle inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:text-text-secondary hover:bg-surface-hover"
        aria-label={`Drag to reorder ${label}`}
      >
        <GripIcon />
      </button>

      <span className="whitespace-nowrap">{label}</span>

      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase ${chipColorClass}`}>
        {categoryLabel}
      </span>

      <button
        onClick={onRemove}
        className="ml-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-red-900/30 hover:text-error"
        aria-label={`Remove ${label}`}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>
  )
}

/** Non-interactive clone shown in the DragOverlay portal. */
export function ChipOverlay({ label, categoryLabel, chipColorClass }: {
  label: string
  categoryLabel: string
  chipColorClass: string
}) {
  return (
    <div className="chip-overlay inline-flex items-center gap-1.5 rounded-full border border-primary-500/40 bg-surface-elevated py-1 pl-3 pr-2 text-sm text-text">
      {label}
      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase ${chipColorClass}`}>
        {categoryLabel}
      </span>
    </div>
  )
}
