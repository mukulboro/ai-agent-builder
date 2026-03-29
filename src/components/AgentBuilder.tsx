import { useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useDroppable,
  useDraggable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { AgentData, AgentProfile, Layer, Skill } from '../types'
import { AI_PROVIDERS } from '../constants'

const PALETTE_PROFILE = (id: string) => `palette-profile-${id}` as const
const PALETTE_SKILL = (id: string) => `palette-skill-${id}` as const
const PALETTE_LAYER = (id: string) => `palette-layer-${id}` as const

const DROP_PROFILE = 'droppable-profile'
const DROP_SKILLS = 'droppable-skills'
const DROP_LAYERS = 'droppable-layers'

function cn(...parts: (string | boolean | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

function GripIcon({ className = 'text-violet-400' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden
    >
      <circle cx="5" cy="4" r="1.5" />
      <circle cx="11" cy="4" r="1.5" />
      <circle cx="5" cy="8" r="1.5" />
      <circle cx="11" cy="8" r="1.5" />
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="11" cy="12" r="1.5" />
    </svg>
  )
}

function useIdMaps(data: AgentData) {
  return useMemo(() => {
    return {
      profileById: new Map(data.agentProfiles.map((p) => [p.id, p])),
      skillById: new Map(data.skills.map((s) => [s.id, s])),
      layerById: new Map(data.layers.map((l) => [l.id, l])),
    }
  }, [data])
}

function ProfileDropSlot({
  profile,
  isOver,
  setNodeRef,
}: {
  profile: AgentProfile | null
  isOver: boolean
  setNodeRef: (node: HTMLElement | null) => void
}) {
  return (
    <div
      ref={setNodeRef}
      className={cn(
        'relative min-h-[152px] rounded-2xl border-2 border-dashed p-5 transition-all duration-200',
        isOver
          ? 'scale-[1.01] border-amber-500 bg-amber-100/90 shadow-lg shadow-amber-500/20'
          : 'border-amber-300/90 bg-gradient-to-br from-amber-50 to-orange-50',
      )}
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-sm font-bold text-white shadow-md">
          1
        </span>
        <p className="text-xs font-bold uppercase tracking-wider text-amber-900/80">Base profile</p>
      </div>
      {profile ? (
        <div>
          <h3 className="text-lg font-bold text-slate-900">{profile.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{profile.description}</p>
        </div>
      ) : (
        <div className="rounded-xl border border-amber-200/80 bg-white/80 px-4 py-5 text-center shadow-sm">
          <p className="text-sm font-semibold text-slate-800">Choose your agent&apos;s role</p>
          <p className="mt-2 text-sm text-slate-600">
            Drag a profile from the <span className="font-semibold text-violet-700">library</span> or tap a card
            there.
          </p>
        </div>
      )}
    </div>
  )
}

function DraggableProfileCard({
  profile,
  selected,
  onSelect,
}: {
  profile: AgentProfile
  selected: boolean
  onSelect: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: PALETTE_PROFILE(profile.id),
  })
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
      onClick={onSelect}
      className={cn(
        'cursor-pointer rounded-xl border-2 bg-white p-3 text-left shadow-md transition hover:shadow-lg',
        selected
          ? 'border-violet-500 ring-2 ring-violet-400/60'
          : 'border-white/40 hover:border-violet-300',
        isDragging && 'opacity-40',
      )}
    >
      <div className="flex gap-3">
        <button
          type="button"
          className="mt-0.5 shrink-0 cursor-grab touch-none rounded-lg border border-violet-200 bg-violet-50 p-2 text-violet-600 active:cursor-grabbing"
          {...listeners}
          {...attributes}
          onClick={(e) => e.stopPropagation()}
          aria-label={`Drag ${profile.name} to the profile slot`}
        >
          <GripIcon className="text-violet-500" />
        </button>
        <div className="min-w-0">
          <p className="font-semibold text-slate-900">{profile.name}</p>
          <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600">{profile.description}</p>
        </div>
      </div>
    </div>
  )
}

function PaletteSkillRow({
  skill,
  disabled,
  onQuickAdd,
}: {
  skill: Skill
  disabled: boolean
  onQuickAdd: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: PALETTE_SKILL(skill.id),
    disabled,
  })
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-xl border-2 border-emerald-200/80 bg-white/95 px-2 py-2 text-sm shadow-sm transition',
        disabled ? 'opacity-45' : 'hover:border-emerald-400 hover:shadow-md',
        isDragging && 'opacity-50',
      )}
    >
      <button
        type="button"
        className="shrink-0 cursor-grab touch-none rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 active:cursor-grabbing"
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        aria-label={`Drag ${skill.name} into your agent`}
      >
        <GripIcon className="text-emerald-600" />
      </button>
      <div className="min-w-0 flex-1">
        <span className="font-semibold text-slate-900">{skill.name}</span>
        <span className="ml-2 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
          {skill.category}
        </span>
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onQuickAdd}
        className="shrink-0 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-1.5 text-xs font-bold text-white shadow-md hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
      >
        Add
      </button>
    </div>
  )
}

function PaletteLayerRow({
  layer,
  disabled,
  onQuickAdd,
}: {
  layer: Layer
  disabled: boolean
  onQuickAdd: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: PALETTE_LAYER(layer.id),
    disabled,
  })
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined

  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-xl border-2 border-fuchsia-200/90 bg-white/95 px-2 py-2 text-sm shadow-sm transition',
        disabled ? 'opacity-45' : 'hover:border-fuchsia-400 hover:shadow-md',
        isDragging && 'opacity-50',
      )}
    >
      <button
        type="button"
        className="shrink-0 cursor-grab touch-none rounded-lg border border-fuchsia-200 bg-fuchsia-50 p-2 text-fuchsia-700 active:cursor-grabbing"
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        aria-label={`Drag ${layer.name} into layers`}
      >
        <GripIcon className="text-fuchsia-600" />
      </button>
      <div className="min-w-0 flex-1">
        <span className="font-semibold text-slate-900">{layer.name}</span>
        <span className="ml-2 rounded-md bg-fuchsia-100 px-2 py-0.5 text-xs font-medium capitalize text-fuchsia-900">
          {layer.type}
        </span>
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onQuickAdd}
        className="shrink-0 rounded-lg bg-gradient-to-r from-fuchsia-600 to-pink-600 px-3 py-1.5 text-xs font-bold text-white shadow-md hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
      >
        Add
      </button>
    </div>
  )
}

function SortableSkillItem({
  id,
  skill,
  onRemove,
}: {
  id: string
  skill: Skill
  onRemove: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-start gap-2 rounded-xl border-2 border-emerald-200 bg-white p-3 shadow-sm',
        isDragging && 'z-10 opacity-95 shadow-xl ring-2 ring-emerald-400/50',
      )}
    >
      <button
        type="button"
        className="mt-0.5 shrink-0 cursor-grab touch-none rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Reorder skill"
      >
        <GripIcon className="text-emerald-600" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-slate-900">{skill.name}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{skill.description}</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
      >
        Remove
      </button>
    </li>
  )
}

function SortableLayerItem({
  id,
  layer,
  onRemove,
}: {
  id: string
  layer: Layer
  onRemove: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-start gap-2 rounded-xl border-2 border-fuchsia-200 bg-white p-3 shadow-sm',
        isDragging && 'z-10 opacity-95 shadow-xl ring-2 ring-fuchsia-400/50',
      )}
    >
      <button
        type="button"
        className="mt-0.5 shrink-0 cursor-grab touch-none rounded-lg border border-fuchsia-200 bg-fuchsia-50 p-2 text-fuchsia-700 active:cursor-grabbing"
        {...attributes}
        {...listeners}
        aria-label="Reorder layer"
      >
        <GripIcon className="text-fuchsia-600" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-slate-900">{layer.name}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{layer.description}</p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
      >
        Remove
      </button>
    </li>
  )
}

function SkillsCanvas({
  selectedIds,
  skillById,
  onRemove,
}: {
  selectedIds: string[]
  skillById: Map<string, Skill>
  onRemove: (id: string) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: DROP_SKILLS })

  const empty = selectedIds.length === 0

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'min-h-[172px] rounded-2xl border-2 border-dashed p-4 transition-colors duration-200',
        empty
          ? isOver
            ? 'border-emerald-500 bg-emerald-100/80 shadow-inner shadow-emerald-500/20'
            : 'border-emerald-300/90 bg-gradient-to-br from-emerald-50/90 to-teal-50/50'
          : isOver
            ? 'border-emerald-500 bg-emerald-50/70'
            : 'border-emerald-300/70 bg-white/60',
      )}
    >
      {empty ? (
        <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
          <p className="text-sm font-bold text-emerald-900">No skills yet</p>
          <p className="max-w-xs text-sm text-emerald-900/70">
            Drag from the <strong className="text-emerald-800">library</strong> or tap{' '}
            <strong className="text-emerald-800">Add</strong>.
          </p>
        </div>
      ) : (
        <SortableContext items={selectedIds} strategy={verticalListSortingStrategy}>
          <ul className="flex flex-col gap-2">
            {selectedIds.map((sid) => {
              const skill = skillById.get(sid)
              if (!skill) return null
              return (
                <SortableSkillItem
                  key={sid}
                  id={sid}
                  skill={skill}
                  onRemove={() => onRemove(sid)}
                />
              )
            })}
          </ul>
        </SortableContext>
      )}
    </div>
  )
}

function LayersCanvas({
  selectedIds,
  layerById,
  onRemove,
}: {
  selectedIds: string[]
  layerById: Map<string, Layer>
  onRemove: (id: string) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: DROP_LAYERS })

  const empty = selectedIds.length === 0

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'min-h-[172px] rounded-2xl border-2 border-dashed p-4 transition-colors duration-200',
        empty
          ? isOver
            ? 'border-fuchsia-500 bg-fuchsia-100/80 shadow-inner shadow-fuchsia-500/20'
            : 'border-fuchsia-300/90 bg-gradient-to-br from-fuchsia-50/90 to-pink-50/50'
          : isOver
            ? 'border-fuchsia-500 bg-fuchsia-50/70'
            : 'border-fuchsia-300/70 bg-white/60',
      )}
    >
      {empty ? (
        <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
          <p className="text-sm font-bold text-fuchsia-900">No layers yet</p>
          <p className="max-w-sm text-sm text-fuchsia-900/75">
            Stack tone & reasoning—<strong className="text-fuchsia-950">top runs first</strong>.
          </p>
        </div>
      ) : (
        <SortableContext items={selectedIds} strategy={verticalListSortingStrategy}>
          <ul className="flex flex-col gap-2">
            {selectedIds.map((lid) => {
              const layer = layerById.get(lid)
              if (!layer) return null
              return (
                <SortableLayerItem
                  key={lid}
                  id={lid}
                  layer={layer}
                  onRemove={() => onRemove(lid)}
                />
              )
            })}
          </ul>
        </SortableContext>
      )}
    </div>
  )
}

function DragOverlayCard({ label, sub }: { label: string; sub?: string }) {
  return (
    <div className="max-w-xs rounded-xl border-2 border-violet-500 bg-white p-4 shadow-2xl ring-4 ring-violet-500/25">
      <p className="font-bold text-slate-900">{label}</p>
      {sub ? <p className="mt-1 text-xs text-slate-600">{sub}</p> : null}
    </div>
  )
}

export interface AgentBuilderProps {
  data: AgentData
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string
  agentName: string
  onProfileChange: (id: string) => void
  onSkillsChange: (ids: string[]) => void
  onLayersChange: (ids: string[]) => void
  onProviderChange: (value: string) => void
  onAgentNameChange: (value: string) => void
  onSave: () => void
}

export function AgentBuilder({
  data,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  selectedProvider,
  agentName,
  onProfileChange,
  onSkillsChange,
  onLayersChange,
  onProviderChange,
  onAgentNameChange,
  onSave,
}: AgentBuilderProps) {
  const { profileById, skillById, layerById } = useIdMaps(data)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [mobileTab, setMobileTab] = useState<'library' | 'canvas'>('library')
  const [skillFilter, setSkillFilter] = useState('')
  const [layerFilter, setLayerFilter] = useState('')

  const selectedProfileData = selectedProfile ? profileById.get(selectedProfile) ?? null : null

  const { setNodeRef: setProfileDropRef, isOver: isOverProfile } = useDroppable({ id: DROP_PROFILE })

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const filteredSkills = useMemo(() => {
    const q = skillFilter.trim().toLowerCase()
    if (!q) return data.skills
    return data.skills.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q),
    )
  }, [data.skills, skillFilter])

  const filteredLayers = useMemo(() => {
    const q = layerFilter.trim().toLowerCase()
    if (!q) return data.layers
    return data.layers.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.type.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q),
    )
  }, [data.layers, layerFilter])

  const overlayContent = useMemo(() => {
    if (!activeId) return null
    if (activeId.startsWith('palette-profile-')) {
      const id = activeId.replace('palette-profile-', '')
      const p = profileById.get(id)
      return p ? <DragOverlayCard label={p.name} sub={p.description.slice(0, 72)} /> : null
    }
    if (activeId.startsWith('palette-skill-')) {
      const id = activeId.replace('palette-skill-', '')
      const s = skillById.get(id)
      return s ? <DragOverlayCard label={s.name} sub={s.category} /> : null
    }
    if (activeId.startsWith('palette-layer-')) {
      const id = activeId.replace('palette-layer-', '')
      const l = layerById.get(id)
      return l ? <DragOverlayCard label={l.name} sub={l.type} /> : null
    }
    if (skillById.has(activeId)) {
      const s = skillById.get(activeId)
      return s ? <DragOverlayCard label={s.name} sub="Skill" /> : null
    }
    if (layerById.has(activeId)) {
      const l = layerById.get(activeId)
      return l ? <DragOverlayCard label={l.name} sub="Layer" /> : null
    }
    return null
  }, [activeId, profileById, skillById, layerById])

  function handleDragStart({ active }: DragStartEvent) {
    setActiveId(String(active.id))
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    setActiveId(null)
    if (!over) return

    const aid = String(active.id)
    const oid = String(over.id)

    if (aid.startsWith('palette-profile-')) {
      const pid = aid.replace('palette-profile-', '')
      if (oid === DROP_PROFILE) {
        onProfileChange(pid)
      }
      return
    }

    if (aid.startsWith('palette-skill-')) {
      const skillId = aid.replace('palette-skill-', '')
      if (selectedSkills.includes(skillId)) return
      if (oid === DROP_SKILLS) {
        onSkillsChange([...selectedSkills, skillId])
        return
      }
      if (selectedSkills.includes(oid)) {
        const overIndex = selectedSkills.indexOf(oid)
        const next = [...selectedSkills]
        next.splice(overIndex, 0, skillId)
        onSkillsChange(next)
      }
      return
    }

    if (aid.startsWith('palette-layer-')) {
      const layerId = aid.replace('palette-layer-', '')
      if (selectedLayers.includes(layerId)) return
      if (oid === DROP_LAYERS) {
        onLayersChange([...selectedLayers, layerId])
        return
      }
      if (selectedLayers.includes(oid)) {
        const overIndex = selectedLayers.indexOf(oid)
        const next = [...selectedLayers]
        next.splice(overIndex, 0, layerId)
        onLayersChange(next)
      }
      return
    }

    if (selectedSkills.includes(aid) && selectedSkills.includes(oid) && aid !== oid) {
      const oldIndex = selectedSkills.indexOf(aid)
      const newIndex = selectedSkills.indexOf(oid)
      onSkillsChange(arrayMove(selectedSkills, oldIndex, newIndex))
      return
    }

    if (selectedLayers.includes(aid) && selectedLayers.includes(oid) && aid !== oid) {
      const oldIndex = selectedLayers.indexOf(aid)
      const newIndex = selectedLayers.indexOf(oid)
      onLayersChange(arrayMove(selectedLayers, oldIndex, newIndex))
    }
  }

  function handleDragCancel() {
    setActiveId(null)
  }

  const librarySection = (
    <div
      className={cn(
        'flex flex-col gap-6',
        mobileTab !== 'library' && 'hidden',
        'lg:flex',
      )}
    >
      <div className="rounded-2xl border border-white/20 bg-white/10 p-4 shadow-lg backdrop-blur-md">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-100">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          Library
        </div>
        <h2 className="mt-2 text-xl font-bold text-white">Pick your building blocks</h2>
        <p className="mt-2 text-sm leading-relaxed text-violet-100/90">
          Drag the grip icon into the <strong className="text-amber-200">orange workspace</strong> → or use{' '}
          <strong className="text-emerald-200">Add</strong> on skills & layers.
        </p>
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-violet-200">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/20 text-xs font-black text-white">
            A
          </span>
          Profiles
        </h3>
        <div className="grid max-h-[min(280px,40vh)] gap-2 overflow-y-auto pr-1 sm:grid-cols-1">
          {data.agentProfiles.map((p) => (
            <DraggableProfileCard
              key={p.id}
              profile={p}
              selected={selectedProfile === p.id}
              onSelect={() => onProfileChange(p.id)}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-200">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/30 text-xs font-black text-white ring-1 ring-emerald-400/50">
              B
            </span>
            Skills
          </h3>
          <label className="sr-only" htmlFor="skill-filter">
            Filter skills
          </label>
          <input
            id="skill-filter"
            type="search"
            placeholder="Search…"
            value={skillFilter}
            onChange={(e) => setSkillFilter(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-white/95 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 sm:max-w-[200px]"
          />
        </div>
        <div className="flex max-h-[min(240px,38vh)] flex-col gap-2 overflow-y-auto pr-1">
          {filteredSkills.length === 0 ? (
            <p className="py-4 text-center text-sm text-violet-200/80">No matches.</p>
          ) : (
            filteredSkills.map((s) => (
              <PaletteSkillRow
                key={s.id}
                skill={s}
                disabled={selectedSkills.includes(s.id)}
                onQuickAdd={() => {
                  if (!selectedSkills.includes(s.id)) {
                    onSkillsChange([...selectedSkills, s.id])
                  }
                }}
              />
            ))
          )}
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-fuchsia-200">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-fuchsia-600/40 text-xs font-black text-white ring-1 ring-fuchsia-400/50">
              C
            </span>
            Layers
          </h3>
          <label className="sr-only" htmlFor="layer-filter">
            Filter layers
          </label>
          <input
            id="layer-filter"
            type="search"
            placeholder="Search…"
            value={layerFilter}
            onChange={(e) => setLayerFilter(e.target.value)}
            className="w-full rounded-lg border border-white/20 bg-white/95 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/40 sm:max-w-[200px]"
          />
        </div>
        <div className="flex max-h-[min(240px,38vh)] flex-col gap-2 overflow-y-auto pr-1">
          {filteredLayers.length === 0 ? (
            <p className="py-4 text-center text-sm text-violet-200/80">No matches.</p>
          ) : (
            filteredLayers.map((l) => (
              <PaletteLayerRow
                key={l.id}
                layer={l}
                disabled={selectedLayers.includes(l.id)}
                onQuickAdd={() => {
                  if (!selectedLayers.includes(l.id)) {
                    onLayersChange([...selectedLayers, l.id])
                  }
                }}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )

  const canvasSection = (
    <div
      className={cn(
        'flex min-h-0 flex-col',
        mobileTab !== 'canvas' && 'hidden',
        'lg:flex',
      )}
    >
      <div className="flex flex-col gap-6 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100 px-5 py-6 sm:px-7 sm:py-8 lg:min-h-full lg:flex-1 lg:rounded-none">
        <div className="rounded-2xl border border-orange-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
            Workspace
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900">Assemble your agent</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Steps: <span className="font-semibold text-amber-800">profile</span> →{' '}
            <span className="font-semibold text-emerald-800">skills</span> →{' '}
            <span className="font-semibold text-fuchsia-800">layers</span> → provider → save.
          </p>
        </div>

        <ProfileDropSlot
          setNodeRef={setProfileDropRef}
          profile={selectedProfileData}
          isOver={isOverProfile}
        />

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white shadow-md">
                2
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wide text-emerald-900/80">Skills pipeline</h3>
            </div>
            <span className="rounded-full bg-emerald-200/80 px-3 py-1 text-xs font-bold text-emerald-900">
              {selectedSkills.length} added
            </span>
          </div>
          <SkillsCanvas
            selectedIds={selectedSkills}
            skillById={skillById}
            onRemove={(id) => onSkillsChange(selectedSkills.filter((x) => x !== id))}
          />
        </div>

        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-600 to-pink-600 text-sm font-bold text-white shadow-md">
                3
              </span>
              <h3 className="text-xs font-bold uppercase tracking-wide text-fuchsia-900/80">
                Personality layers
              </h3>
            </div>
            <span className="rounded-full bg-fuchsia-200/80 px-3 py-1 text-xs font-bold text-fuchsia-900">
              {selectedLayers.length} added
            </span>
          </div>
          <LayersCanvas
            selectedIds={selectedLayers}
            layerById={layerById}
            onRemove={(id) => onLayersChange(selectedLayers.filter((x) => x !== id))}
          />
        </div>

        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 text-sm font-bold text-white shadow-md">
              4
            </span>
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">Model provider</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onProviderChange('')}
              className={cn(
                'rounded-full border-2 px-4 py-2.5 text-sm font-bold transition',
                selectedProvider === ''
                  ? 'border-violet-500 bg-violet-100 text-violet-900 shadow-md'
                  : 'border-white/80 bg-white/80 text-slate-600 hover:border-violet-300',
              )}
            >
              Not set
            </button>
            {AI_PROVIDERS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => onProviderChange(p)}
                className={cn(
                  'rounded-full border-2 px-4 py-2.5 text-sm font-bold transition',
                  selectedProvider === p
                    ? 'border-violet-500 bg-violet-100 text-violet-900 shadow-md'
                    : 'border-white/80 bg-white/80 text-slate-600 hover:border-violet-300',
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-orange-200/60 bg-white/80 p-5 shadow-inner backdrop-blur-sm">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-sm font-bold text-white shadow-md">
              5
            </span>
            <label htmlFor="agent-name" className="text-sm font-bold text-slate-900">
              Name & save
            </label>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="agent-name"
              type="text"
              placeholder="e.g. Support bot — tier 2"
              value={agentName}
              onChange={(e) => onAgentNameChange(e.target.value)}
              className="min-h-12 flex-1 rounded-xl border-2 border-orange-200 bg-white px-4 py-3 text-slate-900 shadow-inner outline-none placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-300/50"
            />
            <button
              type="button"
              onClick={onSave}
              className="min-h-12 shrink-0 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-orange-500 px-8 font-bold text-white shadow-lg shadow-fuchsia-900/30 transition hover:brightness-110 active:scale-[0.99]"
            >
              Save agent
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="mb-4 lg:hidden">
        <div className="flex rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-700 p-1.5 shadow-lg shadow-violet-900/40">
          <button
            type="button"
            onClick={() => setMobileTab('library')}
            className={cn(
              'flex-1 rounded-xl py-3 text-sm font-bold transition',
              mobileTab === 'library'
                ? 'bg-white text-violet-800 shadow-md'
                : 'text-violet-100/90 hover:text-white',
            )}
          >
            Library
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('canvas')}
            className={cn(
              'flex-1 rounded-xl py-3 text-sm font-bold transition',
              mobileTab === 'canvas'
                ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-orange-950 shadow-md'
                : 'text-violet-100/90 hover:text-white',
            )}
          >
            Workspace
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/25 ring-2 ring-white/20 lg:flex lg:min-h-[620px] lg:items-stretch">
        <aside
          className={cn(
            'flex min-h-0 flex-col bg-gradient-to-b from-violet-600 via-violet-700 to-indigo-950 lg:w-[min(100%,400px)] lg:shrink-0 lg:self-stretch',
            mobileTab !== 'library' && 'hidden',
            'lg:flex',
          )}
        >
          {/* Inner scroll: sidebar column always matches workspace height; long lists scroll inside */}
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6 [scrollbar-color:rgba(255,255,255,0.35)_transparent] [scrollbar-width:thin]">
            {librarySection}
          </div>
        </aside>

        <div
          className={cn(
            'flex min-h-0 min-w-0 flex-1 flex-col lg:self-stretch',
            mobileTab !== 'canvas' && 'hidden',
            'lg:flex',
          )}
        >
          {canvasSection}
        </div>
      </div>

      <DragOverlay dropAnimation={{ duration: 180, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }}>
        {activeId ? overlayContent : null}
      </DragOverlay>
    </DndContext>
  )
}
