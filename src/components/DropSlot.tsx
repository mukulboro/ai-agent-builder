import { useDroppable } from '@dnd-kit/core'
import { useAgentStore } from '../store'

interface DropSlotProps {
  type: 'profile' | 'skill' | 'layer'
  label: string
  items: string[]
  onRemove: (id: string) => void
}

export function DropSlot({ type, label, items, onRemove }: DropSlotProps) {
  const { setNodeRef, isOver, active } = useDroppable({
    id: `${type}-slot`,
    data: { type },
  })

  const { data } = useAgentStore()
  const isValidType = active?.data?.current?.type === type
  const isHighlighted = isOver && isValidType
  const isRejected = isOver && !isValidType

  const getItemName = (id: string) => {
    if (type === 'profile') return data?.agentProfiles.find((p) => p.id === id)?.name
    if (type === 'skill') return data?.skills.find((s) => s.id === id)?.name
    if (type === 'layer') return data?.layers.find((l) => l.id === id)?.name
    return id
  }

  // Slot states
  const slotClass = items.length > 0 ? 'slot-filled' : 'slot-empty'
  const activeClass = isHighlighted ? 'slot-active' : ''
  const rejectClass = isRejected ? 'animate-shake border-red-400' : ''

  return (
    <div ref={setNodeRef} className={`p-3 rounded-lg ${slotClass} ${activeClass} ${rejectClass}`}>
      <div className="text-xs font-medium text-text-muted mb-2">{label}</div>

      {items.length === 0 && !isHighlighted && (
        <div className="text-sm italic">Drag {type} here</div>
      )}

      <div className="flex flex-wrap gap-2">
        {items.map((itemId) => (
          <div key={itemId} className={`chip chip-${type} group`}>
            <span>{getItemName(itemId)}</span>
            <button
              onClick={() => onRemove(itemId)}
              className="opacity-0 group-hover:opacity-100 hover:text-red-500 transition-opacity ml-1"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
