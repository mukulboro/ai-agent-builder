import { useDraggable } from '@dnd-kit/core'
import type { DragItem } from '../types'
import './DraggableCard.css'

interface DraggableCardProps {
  item: DragItem
  accent: string
  icon: string
  isSelected?: boolean
  onClickAdd?: (item: DragItem) => void
}

/**
 * DraggableCard Component
 * 
 * Renders an individual item in the left library panel.
 * It uses `@dnd-kit/core`'s `useDraggable` hook to allow users to drag the item 
 * over to the Agent Canvas drop zones. It also features a click-to-add button.
 *
 * @param {DraggableCardProps} props - Properties mapping to a UI card layout.
 * @returns {JSX.Element} React Component
 */
export default function DraggableCard({ item, accent, icon, isSelected, onClickAdd }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: item.id,
    data: item,
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`draggable-card${isDragging ? ' is-dragging' : ''}${isSelected ? ' is-selected' : ''}`}
      data-accent={accent}
      title={item.description}
    >
      <div className="card-icon" data-accent={accent}>
        {icon}
      </div>
      <div className="card-info">
        <span className="card-name">{item.label}</span>
        {item.description && <span className="card-desc">{item.description}</span>}
      </div>
      {item.category && (
        <span className="card-badge" data-accent={accent}>
          {item.category}
        </span>
      )}
      {onClickAdd && !isSelected && (
        <button
          className="card-add-btn"
          onClick={e => {
            e.stopPropagation()
            onClickAdd(item)
          }}
          title={`Add ${item.label}`}
          aria-label={`Add ${item.label}`}
        >
          +
        </button>
      )}
      {isSelected && (
        <span className="card-check" data-accent={accent}>✓</span>
      )}
    </div>
  )
}
