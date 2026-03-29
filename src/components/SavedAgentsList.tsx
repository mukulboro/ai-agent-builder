import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core'
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable'
import type { AgentData, SavedAgent } from '../types'
import { SavedAgentCard, AgentCardOverlay } from './SavedAgentCard'

interface SavedAgentsListProps {
  savedAgents: SavedAgent[]
  data: AgentData | null
  editingAgentId: string | null
  onLoadAgent: (agent: SavedAgent) => void
  onDeleteAgent: (agentId: string) => void
  onReorderAgents: (activeId: string, overId: string) => void
  onClearAll: () => void
}

export function SavedAgentsList({
  savedAgents,
  data,
  editingAgentId,
  onLoadAgent,
  onDeleteAgent,
  onReorderAgents,
  onClearAll,
}: SavedAgentsListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const [activeId, setActiveId] = useState<string | null>(null)
  const activeAgent = activeId ? savedAgents.find((a) => a.id === activeId) : null

  const handleDragStart = (event: DragStartEvent) => setActiveId(event.active.id as string)
  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null)
    const { active, over } = event
    if (over && active.id !== over.id) onReorderAgents(active.id as string, over.id as string)
  }

  const agentIds = savedAgents.map((a) => a.id)

  return (
    <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-semibold tracking-tight text-text">
          Saved Agents
          {savedAgents.length > 0 && (
            <span className="ml-2 text-sm font-normal text-text-muted">({savedAgents.length})</span>
          )}
        </h2>
        {savedAgents.length > 0 && (
          <button
            onClick={onClearAll}
            className="rounded-md border border-red-800 px-3 py-1.5 text-xs font-medium text-error transition-colors hover:bg-red-900/20"
          >
            Clear All
          </button>
        )}
      </div>

      {savedAgents.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center py-8 text-center">
          <div className="text-3xl">📦</div>
          <p className="mt-2 text-sm font-medium text-text-secondary">No saved agents yet</p>
          <p className="mt-1 text-xs text-text-muted">Configure an agent above and save it to see it here.</p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveId(null)}
        >
          <SortableContext items={agentIds} strategy={rectSortingStrategy}>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {savedAgents.map((agent) => (
                <SavedAgentCard
                  key={agent.id}
                  agent={agent}
                  data={data}
                  isEditing={editingAgentId === agent.id}
                  onLoad={onLoadAgent}
                  onDelete={onDeleteAgent}
                />
              ))}
            </div>
          </SortableContext>
          <DragOverlay>
            {activeAgent ? <AgentCardOverlay agent={activeAgent} data={data} /> : null}
          </DragOverlay>
        </DndContext>
      )}
    </section>
  )
}
