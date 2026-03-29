import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { AgentData, SavedAgent } from '../types'

interface SavedAgentCardProps {
  agent: SavedAgent
  data: AgentData | null
  isEditing: boolean
  onLoad: (agent: SavedAgent) => void
  onDelete: (agentId: string) => void
}

function GripIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true" className="opacity-40 transition-opacity group-hover:opacity-100">
      <circle cx="4" cy="2.5" r="1.2" />
      <circle cx="10" cy="2.5" r="1.2" />
      <circle cx="4" cy="7" r="1.2" />
      <circle cx="10" cy="7" r="1.2" />
      <circle cx="4" cy="11.5" r="1.2" />
      <circle cx="10" cy="11.5" r="1.2" />
    </svg>
  )
}

export function SavedAgentCard({ agent, data, isEditing, onLoad, onDelete }: SavedAgentCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: agent.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const profileName = data?.agentProfiles.find((p) => p.id === agent.profileId)?.name
  const skillCount = agent.skillIds?.length || 0
  const layerCount = agent.layerIds?.length || 0

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`group relative flex flex-col overflow-hidden rounded-xl border p-0 shadow-sm transition-all duration-200 ${
        isDragging
          ? 'z-10 opacity-50 ring-2 ring-primary-500 scale-[1.02]'
          : 'hover:shadow-[0_0_24px_rgba(99,102,241,0.10)] hover:border-border-strong'
      } ${
        isEditing
          ? 'border-primary-500 bg-surface-elevated'
          : 'border-border bg-surface'
      }`}
    >
      {/* Top bar — drag handle + editing badge */}
      <div className="flex items-center justify-between border-b border-border/60 bg-surface-alt/50 px-4 py-2">
        <button
          ref={setActivatorNodeRef}
          {...listeners}
          className="drag-handle -ml-1 inline-flex items-center rounded p-1 text-text-muted transition-colors hover:bg-surface-hover hover:text-text-secondary"
          aria-label={`Drag to reorder ${agent.name}`}
        >
          <GripIcon />
        </button>
        {isEditing && (
          <span className="rounded-full bg-primary-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary-500">
            Editing
          </span>
        )}
        {agent.provider && !isEditing && (
          <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-500">
            {agent.provider}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <h3 className="font-display text-sm font-bold text-text truncate">{agent.name}</h3>

        <p className="mt-1.5 text-xs text-text-secondary truncate">
          {profileName || <span className="italic text-text-muted">No profile</span>}
        </p>

        {/* Stat pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-chip-action/60 px-2 py-0.5 text-[10px] font-semibold text-chip-action-text">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm9-3a1 1 0 11-2 0 1 1 0 012 0zM7 7.5a.75.75 0 011.5 0v3.25a.75.75 0 01-1.5 0V7.5z"/></svg>
            {skillCount} skill{skillCount !== 1 ? 's' : ''}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-chip-reasoning/60 px-2 py-0.5 text-[10px] font-semibold text-chip-reasoning-text">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 100 16A8 8 0 008 0zm0 14.5a6.5 6.5 0 110-13 6.5 6.5 0 010 13zM4.5 7a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm4 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z"/></svg>
            {layerCount} layer{layerCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <button
            onClick={() => onLoad(agent)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-primary-500 hover:shadow-[0_0_12px_rgba(99,102,241,0.3)] active:scale-[0.97]"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 14h10M8 2v9m0 0L4.5 7.5M8 11l3.5-3.5" />
            </svg>
            Load
          </button>
          <button
            onClick={() => onDelete(agent.id)}
            className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-text-muted transition-all hover:border-red-700 hover:bg-red-900/20 hover:text-error active:scale-[0.97]"
            aria-label={`Delete ${agent.name}`}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 4h12M5.333 4V2.667a1.333 1.333 0 011.334-1.334h2.666a1.333 1.333 0 011.334 1.334V4m2 0v9.333a1.333 1.333 0 01-1.334 1.334H4.667a1.333 1.333 0 01-1.334-1.334V4h9.334z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

/** Non-interactive drag overlay clone */
export function AgentCardOverlay({ agent, data }: { agent: SavedAgent; data: AgentData | null }) {
  const profileName = data?.agentProfiles.find((p) => p.id === agent.profileId)?.name

  return (
    <div className="w-64 rounded-xl border border-primary-500/50 bg-surface-elevated p-4 shadow-2xl">
      <h3 className="font-display text-sm font-bold text-text truncate">{agent.name}</h3>
      <p className="mt-1 text-xs text-text-secondary truncate">{profileName || 'No profile'}</p>
    </div>
  )
}
