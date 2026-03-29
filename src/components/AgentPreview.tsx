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
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import type { AgentData } from '../types'
import { SortableChip, ChipOverlay } from './SortableChip'

interface AgentPreviewProps {
  data: AgentData | null
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string
  agentName: string
  isEditing: boolean
  onAgentNameChange: (name: string) => void
  onRemoveSkill: (skillId: string) => void
  onRemoveLayer: (layerId: string) => void
  onReorderSkills: (activeId: string, overId: string) => void
  onReorderLayers: (activeId: string, overId: string) => void
  onSaveAgent: () => void
  onCancelEdit: () => void
}

const CATEGORY_CHIP: Record<string, string> = {
  action: 'bg-chip-action text-chip-action-text',
  information: 'bg-chip-info text-chip-info-text',
}

const TYPE_CHIP: Record<string, string> = {
  reasoning: 'bg-chip-reasoning text-chip-reasoning-text',
  personality: 'bg-chip-personality text-chip-personality-text',
  context: 'bg-chip-context text-chip-context-text',
  formatting: 'bg-chip-formatting text-chip-formatting-text',
}

export function AgentPreview({
  data,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  selectedProvider,
  agentName,
  onAgentNameChange,
  onRemoveSkill,
  onRemoveLayer,
  isEditing,
  onReorderSkills,
  onReorderLayers,
  onSaveAgent,
  onCancelEdit,
}: AgentPreviewProps) {
  const profile = selectedProfile && data
    ? data.agentProfiles.find((p) => p.id === selectedProfile)
    : null

  // DnD sensors — distance: 5 prevents accidental drag when clicking remove
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const [activeSkillId, setActiveSkillId] = useState<string | null>(null)
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null)

  const handleSkillDragStart = (event: DragStartEvent) => setActiveSkillId(event.active.id as string)
  const handleSkillDragEnd = (event: DragEndEvent) => {
    setActiveSkillId(null)
    const { active, over } = event
    if (over && active.id !== over.id) onReorderSkills(active.id as string, over.id as string)
  }

  const handleLayerDragStart = (event: DragStartEvent) => setActiveLayerId(event.active.id as string)
  const handleLayerDragEnd = (event: DragEndEvent) => {
    setActiveLayerId(null)
    const { active, over } = event
    if (over && active.id !== over.id) onReorderLayers(active.id as string, over.id as string)
  }

  // Resolve active drag item for overlay
  const activeSkill = activeSkillId && data ? data.skills.find((s) => s.id === activeSkillId) : null
  const activeLayer = activeLayerId && data ? data.layers.find((l) => l.id === activeLayerId) : null

  return (
    <section className="flex flex-1 flex-col rounded-xl border border-border bg-surface p-5 shadow-sm transition-shadow hover:shadow-[0_0_30px_rgba(99,102,241,0.06)]">
      <h2 className="font-display text-lg font-semibold tracking-tight text-text">
        Agent Preview
      </h2>

      <div className="mt-5 flex flex-1 flex-col gap-5">
        {/* Profile identity card */}
        <div className="rounded-lg border border-border bg-surface-alt p-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-muted">Profile</h3>
          {profile ? (
            <div className="mt-2">
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-semibold text-text">{profile.name}</span>
                {selectedProvider && (
                  <span className="inline-flex items-center rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-500">
                    {selectedProvider}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">{profile.description}</p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-text-muted">No profile selected.</p>
          )}
        </div>

        {/* Skills — sortable */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Skills
            {selectedSkills.length > 0 && (
              <span className="ml-1.5 text-text-secondary">({selectedSkills.length})</span>
            )}
          </h3>
          {selectedSkills.length > 0 && data ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragStart={handleSkillDragStart}
              onDragEnd={handleSkillDragEnd}
              onDragCancel={() => setActiveSkillId(null)}
            >
              <SortableContext items={selectedSkills} strategy={horizontalListSortingStrategy}>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedSkills.map((skillId) => {
                    const skill = data.skills.find((s) => s.id === skillId)
                    if (!skill) return null
                    return (
                      <SortableChip
                        key={skillId}
                        id={skillId}
                        label={skill.name}
                        categoryLabel={skill.category}
                        chipColorClass={CATEGORY_CHIP[skill.category] ?? ''}
                        onRemove={() => onRemoveSkill(skillId)}
                      />
                    )
                  })}
                </div>
              </SortableContext>
              <DragOverlay>
                {activeSkill ? (
                  <ChipOverlay
                    label={activeSkill.name}
                    categoryLabel={activeSkill.category}
                    chipColorClass={CATEGORY_CHIP[activeSkill.category] ?? ''}
                  />
                ) : null}
              </DragOverlay>
            </DndContext>
          ) : (
            <p className="mt-2 text-sm text-text-muted">No skills added yet.</p>
          )}
        </div>

        {/* Layers — sortable */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            Personality Layers
            {selectedLayers.length > 0 && (
              <span className="ml-1.5 text-text-secondary">({selectedLayers.length})</span>
            )}
          </h3>
          {selectedLayers.length > 0 && data ? (
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragStart={handleLayerDragStart}
              onDragEnd={handleLayerDragEnd}
              onDragCancel={() => setActiveLayerId(null)}
            >
              <SortableContext items={selectedLayers} strategy={horizontalListSortingStrategy}>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedLayers.map((layerId) => {
                    const layer = data.layers.find((l) => l.id === layerId)
                    if (!layer) return null
                    return (
                      <SortableChip
                        key={layerId}
                        id={layerId}
                        label={layer.name}
                        categoryLabel={layer.type}
                        chipColorClass={TYPE_CHIP[layer.type] ?? ''}
                        onRemove={() => onRemoveLayer(layerId)}
                      />
                    )
                  })}
                </div>
              </SortableContext>
              <DragOverlay>
                {activeLayer ? (
                  <ChipOverlay
                    label={activeLayer.name}
                    categoryLabel={activeLayer.type}
                    chipColorClass={TYPE_CHIP[activeLayer.type] ?? ''}
                  />
                ) : null}
              </DragOverlay>
            </DndContext>
          ) : (
            <p className="mt-2 text-sm text-text-muted">No layers added yet.</p>
          )}
        </div>

        {/* Provider (standalone if no profile) */}
        {!profile && selectedProvider && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-text-muted">Provider</h3>
            <span className="mt-2 inline-flex items-center rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-500">
              {selectedProvider}
            </span>
          </div>
        )}

        {/* Save / Update form */}
        <div className="mt-auto border-t border-border pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            {isEditing ? 'Update Agent' : 'Save Agent'}
          </h3>
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              placeholder="Agent name (3–20 chars)"
              value={agentName}
              maxLength={20}
              onChange={(e) => onAgentNameChange(e.target.value)}
              aria-label="Agent name"
              className="min-w-0 flex-1"
            />
            {isEditing && (
              <button
                onClick={onCancelEdit}
                className="inline-flex items-center rounded-md border border-border px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover"
              >
                Cancel
              </button>
            )}
            <button
              onClick={onSaveAgent}
              className="inline-flex items-center rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-700 active:bg-primary-700"
            >
              {isEditing ? 'Update' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
