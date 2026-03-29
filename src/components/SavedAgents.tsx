import { memo, useCallback, useMemo, useState } from 'react'
import { ChevronUp, ChevronDown, Trash2, Upload, Archive, Zap, Layers, Cloud } from 'lucide-react'
import type { AgentData } from '../types'
import { AI_PROVIDERS } from '../types'
import { useAgentBuilder } from '../context/AgentBuilderContext'

interface SavedAgentsProps {
  data: AgentData
}

export const SavedAgents = memo(function SavedAgents({ data }: SavedAgentsProps) {
  const { state, dispatch, addToast } = useAgentBuilder()
  const [isExpanded, setIsExpanded] = useState(true)

  const handleLoad = useCallback(
    (index: number) => {
      const agent = state.savedAgents[index]
      dispatch({ type: 'LOAD_AGENT', payload: agent })
      addToast(`Loaded agent "${agent.name}".`, 'info')
    },
    [state.savedAgents, dispatch, addToast],
  )

  const handleDelete = useCallback(
    (index: number) => {
      const name = state.savedAgents[index].name
      dispatch({ type: 'DELETE_AGENT', payload: index })
      addToast(`Deleted "${name}".`, 'info')
    },
    [state.savedAgents, dispatch, addToast],
  )

  const handleClearAll = useCallback(() => {
    dispatch({ type: 'CLEAR_AGENTS' })
    localStorage.removeItem('savedAgents')
    addToast('All saved agents cleared.', 'info')
  }, [dispatch, addToast])

  const agentCards = useMemo(
    () =>
      state.savedAgents.map((agent, index) => ({
        agent,
        index,
        profile: data.agentProfiles.find((p) => p.id === agent.profileId),
        provider: AI_PROVIDERS.find((p) => p.id === agent.provider),
      })),
    [state.savedAgents, data.agentProfiles],
  )

  if (state.savedAgents.length === 0) return null

  return (
    <section
      style={{
        borderTop: '1px solid rgba(100,200,230,0.10)',
        background: 'rgba(5,14,26,0.38)',
        backdropFilter: 'blur(24px)',
      }}
    >
      {/* Toggle header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between px-6 py-3 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2">
          <Archive className="w-4 h-4 text-accent" />
          <span className="text-sm font-semibold text-text-primary">Saved Agents</span>
          <span
            className="px-2 py-0.5 rounded-full text-xs font-bold"
            style={{
              background: 'rgba(6,182,212,0.15)',
              color: '#22d3ee',
              border: '1px solid rgba(6,182,212,0.3)',
            }}
          >
            {state.savedAgents.length}
          </span>
        </div>
        {isExpanded
          ? <ChevronDown className="w-4 h-4 text-text-muted" />
          : <ChevronUp className="w-4 h-4 text-text-muted" />
        }
      </button>

      {isExpanded && (
        <div className="px-6 pb-5 animate-slide-in-down">
          <div className="flex justify-end mb-3">
            <button
              onClick={handleClearAll}
              className="flex items-center gap-1.5 text-xs text-text-muted hover:text-danger transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {agentCards.map(({ agent, index, profile, provider }) => (
              <div
                key={index}
                className="p-4 rounded-xl space-y-3 animate-fade-in-up"
                style={{
                  background: 'rgba(15,38,60,0.32)',
                  border: '1px solid rgba(100,200,230,0.12)',
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-text-primary truncate">{agent.name}</h4>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => handleLoad(index)}
                      className="p-1.5 rounded-lg text-text-muted hover:text-primary-light transition-all"
                      style={{ background: 'rgba(139,92,246,0)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(139,92,246,0.12)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(139,92,246,0)')}
                      title="Load agent"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="p-1.5 rounded-lg text-text-muted hover:text-danger transition-all"
                      style={{ background: 'rgba(239,68,68,0)' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0.10)')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(239,68,68,0)')}
                      title="Delete agent"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-text-muted">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-profile" />
                    <span className="truncate">{profile?.name ?? 'No profile'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-skill shrink-0" />
                    {agent.skillIds?.length ?? 0} skill{(agent.skillIds?.length ?? 0) !== 1 ? 's' : ''}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-layer shrink-0" />
                    {agent.layerIds?.length ?? 0} layer{(agent.layerIds?.length ?? 0) !== 1 ? 's' : ''}
                  </div>
                  {provider && (
                    <div className="flex items-center gap-1.5">
                      <Cloud className="w-3 h-3 text-provider shrink-0" />
                      {provider.name}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
})
