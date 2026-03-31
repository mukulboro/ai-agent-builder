import { useDroppable } from '@dnd-kit/core'
import { useAgentStore } from '../store'
import { DropPlaceholder } from './DropPlaceholder'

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

  const getItemDescription = (id: string) => {
    if (type === 'profile') return data?.agentProfiles.find((p) => p.id === id)?.description
    return ''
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
      className={`relative rounded-lg p-2.5 px-3 transition-all duration-150 min-h-[80px]
        ${
          isProfileSlot
            ? 'bg-bg-secondary border border-solid border-border-secondary'
            : isFilled
              ? 'bg-bg-primary border border-dashed border-border-secondary'
              : 'bg-bg-primary border border-dashed border-border-tertiary'
        }
        ${isHighlighted ? '!border-2 !border-solid !border-[#639922] bg-[rgba(99,153,34,0.05)]' : ''}
        ${isRejected ? 'animate-shake !border-2 !border-solid !border-[#E24B4A] bg-[rgba(226,75,74,0.05)]' : ''}
      `}
      aria-label={`${label} slot`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[9px] font-medium tracking-[0.13em] uppercase text-text-tertiary">
          {label}
        </span>
        {isFilled && <span className="w-1.5 h-1.5 rounded-full bg-[#639922]" />}
      </div>

      {/* Profile with avatar - click to remove */}
      {isProfileSlot && isFilled && items[0] && (
        <div
          className="flex items-center gap-2.5 cursor-pointer transition-opacity hover:opacity-75"
          onClick={() => onRemove(items[0])}
          aria-label={`Remove ${getItemName(items[0])}`}
        >
          <div className="w-7 h-7 rounded-full bg-profile-bg border border-profile-border flex items-center justify-center text-[10px] font-medium text-profile-text">
            {getItemName(items[0])?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-[10px] font-medium text-text-primary">{getItemName(items[0])}</div>
            <div className="text-[9px] text-text-tertiary">{getItemDescription(items[0])}</div>
          </div>
        </div>
      )}

      {/* Profile empty state */}
      {isProfileSlot && !isFilled && <DropPlaceholder isHighlighted={isHighlighted} />}

      {/* Skills/Layers - items + placeholder */}
      {!isProfileSlot && (
        <div className="flex flex-wrap gap-1.5">
          {items.map((itemId) => (
            <div
              key={itemId}
              className={`inline-flex items-center text-[10px] px-[9px] py-[3px] rounded-[20px] border cursor-pointer transition-all duration-150 hover:opacity-75 ${chipColors[type]}`}
              onClick={() => onRemove(itemId)}
              aria-label={`Remove ${getItemName(itemId)}`}
            >
              <span>{getItemName(itemId)}</span>
            </div>
          ))}
          <DropPlaceholder isHighlighted={isHighlighted} />
        </div>
      )}
    </div>
  )
}
