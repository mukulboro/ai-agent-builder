import { useState } from 'react'
import { useAgentStore } from '../store'

export function SavedAgentsGallery() {
  const { savedAgents, data, loadAgent, deleteAgent, resetForm, clearAllAgents } = useAgentStore()
  const [isExpanded, setIsExpanded] = useState(true)

  const getProfileName = (profileId: string) =>
    data?.agentProfiles.find((p) => p.id === profileId)?.name || 'None'

  const handleNewAgent = () => {
    resetForm()
  }

  const handleClearAll = () => {
    clearAllAgents()
  }

  return (
    <section className="bg-bg-secondary border-t border-border-tertiary">
      {/* Header - clickable to toggle */}
      <div
        className="flex items-center justify-between p-2.5 px-3.5 cursor-pointer hover:bg-bg-tertiary transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <span
            className={`text-xs transition-transform ${isExpanded ? 'rotate-0' : '-rotate-90'}`}
          >
            ▼
          </span>
          <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary">
            SAVED AGENTS
            {savedAgents.length > 0 && (
              <span className="ml-1 text-text-secondary">({savedAgents.length})</span>
            )}
          </h2>
        </div>

        {savedAgents.length > 0 && isExpanded && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              handleClearAll()
            }}
            className="text-xs text-text-tertiary hover:text-[#E24B4A] transition-colors cursor-pointer"
          >
            clear all
          </button>
        )}
      </div>

      {/* Content - collapsible */}
      <div
        className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-[200px]' : 'max-h-0'}`}
      >
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-2.5 px-3.5">
          {savedAgents.map((agent, index) => (
            <div
              key={index}
              className="w-[160px] shrink-0 border rounded-lg p-2 px-2.5 bg-bg-primary cursor-pointer transition-colors hover:border-border-secondary relative group animate-slide-in"
              onClick={() => loadAgent(agent)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  deleteAgent(index)
                }}
                className="absolute top-1.5 right-1.5 text-sm text-text-tertiary opacity-0 group-hover:opacity-100 hover:text-[#E24B4A] cursor-pointer"
              >
                ×
              </button>

              <div className="flex items-center gap-1 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#639922]" />
                <h3 className="text-sm font-medium text-text-primary">{agent.name}</h3>
              </div>

              <p className="text-xs text-text-tertiary">
                {getProfileName(agent.profileId)} · {agent.provider || 'none'}
              </p>

              <div className="flex flex-wrap gap-x-1 gap-y-0.5 mt-1.5">
                {agent.skillIds.slice(0, 2).map((skillId) => {
                  const skill = data?.skills.find((s) => s.id === skillId)
                  return skill ? (
                    <span
                      key={skillId}
                      className="text-[10px] px-1.5 py-0.5 rounded-[10px] bg-bg-secondary text-text-secondary border border-border-tertiary"
                    >
                      {skill.name}
                    </span>
                  ) : null
                })}
                {agent.skillIds.length > 2 && (
                  <span className="text-xs text-text-tertiary">+{agent.skillIds.length - 2}</span>
                )}
              </div>
            </div>
          ))}

          <div
            className="w-[160px] shrink-0 border border-dashed border-border-tertiary rounded-lg flex items-center justify-center text-xs text-text-tertiary cursor-pointer hover:border-border-secondary bg-bg-primary"
            onClick={handleNewAgent}
          >
            + new agent
          </div>
        </div>
      </div>
    </section>
  )
}
