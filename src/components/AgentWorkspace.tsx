import { memo, useCallback, useMemo } from 'react'
import {
  User,
  Zap,
  Layers,
  Cloud,
  X,
  Save,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import type { AgentData } from '../types'
import { AI_PROVIDERS } from '../types'
import { useAgentBuilder } from '../context/AgentBuilderContext'
import { DropZone } from './DropZone'

interface AgentWorkspaceProps {
  data: AgentData
}

function SelectedChip({
  label,
  color,
  onRemove,
}: {
  label: string
  color: string
  onRemove: () => void
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-lg text-xs font-medium animate-fade-in-up"
      style={{
        backgroundColor: `${color}16`,
        color,
        border: `1px solid ${color}35`,
      }}
    >
      {label}
      <button
        onClick={onRemove}
        className="p-0.5 rounded-md hover:bg-white/10 transition-colors"
        aria-label={`Remove ${label}`}
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  )
}

function SectionLabel({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <h3 className="text-[11px] font-semibold text-text-muted uppercase tracking-widest">
        {text}
      </h3>
    </div>
  )
}

export const AgentWorkspace = memo(function AgentWorkspace({ data }: AgentWorkspaceProps) {
  const { state, dispatch, addToast } = useAgentBuilder()

  const selectedProfile = useMemo(
    () => data.agentProfiles.find((p) => p.id === state.selectedProfile),
    [data.agentProfiles, state.selectedProfile],
  )

  const selectedSkillItems = useMemo(
    () => state.selectedSkills.map((id) => data.skills.find((s) => s.id === id)).filter(Boolean),
    [data.skills, state.selectedSkills],
  )

  const selectedLayerItems = useMemo(
    () => state.selectedLayers.map((id) => data.layers.find((l) => l.id === id)).filter(Boolean),
    [data.layers, state.selectedLayers],
  )

  const selectedProvider = useMemo(
    () => AI_PROVIDERS.find((p) => p.id === state.selectedProvider),
    [state.selectedProvider],
  )

  const configCount = useMemo(() => {
    let c = 0
    if (state.selectedProfile) c++
    c += state.selectedSkills.length
    c += state.selectedLayers.length
    if (state.selectedProvider) c++
    return c
  }, [state.selectedProfile, state.selectedSkills, state.selectedLayers, state.selectedProvider])

  const handleSave = useCallback(() => {
    if (!state.agentName.trim()) {
      addToast('Please enter a name for your agent.', 'error')
      return
    }
    if (!state.selectedProfile) {
      addToast('Please select a base profile.', 'error')
      return
    }
    const name = state.agentName
    dispatch({ type: 'SAVE_AGENT' })
    addToast(`Agent "${name}" saved successfully!`, 'success')
  }, [state.agentName, state.selectedProfile, dispatch, addToast])

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET_CONFIG' })
    addToast('Configuration reset.', 'info')
  }, [dispatch, addToast])

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Workspace title bar */}
      <div
        className="px-6 pt-4 pb-3 flex items-center justify-between border-b"
        style={{ borderBottomColor: 'rgba(100,200,230,0.10)' }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary-light" />
          <h2 className="text-sm font-bold text-text-primary tracking-wide uppercase">
            Agent Workspace
          </h2>
          {configCount > 0 && (
            <span
              className="px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(139,92,246,0.12)',
                color: '#a78bfa',
                border: '1px solid rgba(139,92,246,0.35)',
              }}
            >
              {configCount}
            </span>
          )}
        </div>
        {configCount > 0 && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-text-muted hover:text-danger transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

        {/* ── PROFILE ── */}
        <div>
          <SectionLabel icon={<User className="w-3.5 h-3.5 text-profile" />} text="Base Profile" />
          {selectedProfile ? (
            <div
              className="p-4 rounded-xl animate-fade-in-up"
              style={{
                background: 'rgba(139,92,246,0.08)',
                border: '1px solid rgba(139,92,246,0.32)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-text-primary">{selectedProfile.name}</p>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    {selectedProfile.description}
                  </p>
                </div>
                <button
                  onClick={() => dispatch({ type: 'SET_PROFILE', payload: '' })}
                  className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-colors shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div
              className="py-5 rounded-xl text-center"
              style={{ border: '2px dashed rgba(100,200,230,0.15)' }}
            >
              <p className="text-xs text-text-muted">Select a base profile from the library</p>
            </div>
          )}
        </div>

        {/* ── SKILLS ── droppable */}
        <DropZone
          id="skills-zone"
          label="Skills"
          icon={<Zap className="w-3.5 h-3.5 text-skill" />}
          isEmpty={selectedSkillItems.length === 0}
        >
          {selectedSkillItems.map((skill) => (
            <SelectedChip
              key={skill!.id}
              label={skill!.name}
              color="#f59e0b"
              onRemove={() => dispatch({ type: 'REMOVE_SKILL', payload: skill!.id })}
            />
          ))}
        </DropZone>

        {/* ── LAYERS ── droppable */}
        <DropZone
          id="layers-zone"
          label="Layers"
          icon={<Layers className="w-3.5 h-3.5 text-layer" />}
          isEmpty={selectedLayerItems.length === 0}
        >
          {selectedLayerItems.map((layer) => (
            <SelectedChip
              key={layer!.id}
              label={layer!.name}
              color="#ec4899"
              onRemove={() => dispatch({ type: 'REMOVE_LAYER', payload: layer!.id })}
            />
          ))}
        </DropZone>

        {/* ── PROVIDER ── */}
        <div>
          <SectionLabel icon={<Cloud className="w-3.5 h-3.5 text-provider" />} text="AI Provider" />
          {selectedProvider ? (
            <div
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl animate-fade-in-up"
              style={{
                background: `${selectedProvider.color}14`,
                border: `1px solid ${selectedProvider.color}38`,
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0 shadow"
                style={{ backgroundColor: selectedProvider.color }}
              >
                {selectedProvider.name.charAt(0)}
              </div>
              <span className="text-sm font-semibold text-text-primary">
                {selectedProvider.name}
              </span>
              <button
                onClick={() => dispatch({ type: 'SET_PROVIDER', payload: '' })}
                className="p-0.5 rounded-md text-text-muted hover:text-danger transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div
              className="py-5 rounded-xl text-center"
              style={{ border: '2px dashed rgba(100,200,230,0.15)' }}
            >
              <p className="text-xs text-text-muted">Select an AI provider from the library</p>
            </div>
          )}
        </div>
      </div>

      {/* ── SAVE BAR ── */}
      <div
        className="px-6 py-4"
        style={{
          borderTop: '1px solid rgba(100,200,230,0.10)',
          background: 'rgba(5, 14, 26, 0.6)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Name your agent…"
            value={state.agentName}
            onChange={(e) => dispatch({ type: 'SET_NAME', payload: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            className="flex-1 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none transition-all rounded-xl"
            style={{
              background: 'rgba(10, 28, 45, 0.38)',
              border: '1px solid rgba(100,200,230,0.14)',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)')}
            onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(100,200,230,0.14)')}
          />
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 text-white font-semibold text-sm rounded-xl active:scale-95 transition-all"
            style={{
              background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
              boxShadow: '0 4px 16px rgba(139,92,246,0.35)',
            }}
          >
            <Save className="w-3.5 h-3.5" />
            Save
          </button>
        </div>
      </div>
    </div>
  )
})
