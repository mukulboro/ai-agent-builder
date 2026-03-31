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
  const isFilled = items.length > 0

  const getItemName = (id: string) => {
    if (type === 'profile') return data?.agentProfiles.find((p) => p.id === id)?.name
    if (type === 'skill') return data?.skills.find((s) => s.id === id)?.name
    if (type === 'layer') return data?.layers.find((l) => l.id === id)?.name
    return id
  }

  const chipColors = {
    profile: 'bg-profile-bg text-profile-text border-profile-border',
    skill: 'bg-skill-bg text-skill-text border-skill-border',
    layer: 'bg-layer-bg text-layer-text border-layer-border',
  }

  const isProfileSlot = type === 'profile'

  return (
    <div
      ref={setNodeRef}
      className={`relative rounded-lg p-4 bg-bg-primary transition-all duration-150 min-h-[80px]
        ${isFilled && !isProfileSlot ? 'border border-dashed border-border-secondary' : ''}
        ${!isFilled && !isProfileSlot ? 'border border-dashed border-border-tertiary' : ''}
        ${isProfileSlot ? 'border border-solid border-border-secondary bg-bg-secondary' : ''}
        ${isHighlighted ? 'border-2 border-[#639922] bg-[rgba(99,153,34,0.05)]' : ''}
        ${isRejected ? 'animate-shake border-2 border-[#E24B4A] bg-[rgba(226,75,74,0.05)]' : ''}
      `}
      aria-label={`${label} slot`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium tracking-widest uppercase text-text-tertiary">
          {label}
        </span>
        {isFilled && <span className="w-2 h-2 rounded-full bg-[#639922]" />}
      </div>

      {/* Empty state */}
      {!isFilled && !isHighlighted && (
        <span className="text-xs italic text-text-tertiary">+ drop here</span>
      )}

      {/* Filled items */}
      <div className="flex flex-wrap gap-2">
        {items.map((itemId) => (
          <div
            key={itemId}
            className={`relative group inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border ${chipColors[type]}`}
          >
            <span>{getItemName(itemId)}</span>
            <button
              onClick={() => onRemove(itemId)}
              className="absolute -top-1 -right-1 w-4 h-4 text-xs text-text-tertiary opacity-0 group-hover:opacity-100 hover:text-[#E24B4A] transition-opacity flex items-center justify-center"
              aria-label={`Remove ${getItemName(itemId)}`}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
