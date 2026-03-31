import { useAgentStore } from '../store'

export function SavedAgentsGallery() {
  const { savedAgents, data, loadAgent, deleteAgent, resetForm } = useAgentStore()

  const getProfileName = (profileId: string) =>
    data?.agentProfiles.find((p) => p.id === profileId)?.name || 'None'

  const handleNewAgent = () => {
    resetForm()
  }

  return (
    <section className="bg-bg-secondary border-t border-border-tertiary p-3">
      <h2 className="text-xs font-medium tracking-widest uppercase text-text-tertiary mb-3">
        SAVED AGENTS
      </h2>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
        {savedAgents.map((agent, index) => (
          <div
            key={index}
            className="w-[140px] shrink-0 border rounded-lg p-3 bg-bg-primary cursor-pointer transition-colors hover:border-border-secondary relative group animate-slide-in"
            onClick={() => loadAgent(agent)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                deleteAgent(index)
              }}
              className="absolute top-2 right-2 text-xs text-text-tertiary opacity-0 group-hover:opacity-100 hover:text-[#E24B4A]"
            >
              ×
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#639922]" />
              <h3 className="text-xs font-medium text-text-primary">{agent.name}</h3>
            </div>

            <p className="text-xs text-text-tertiary">
              {getProfileName(agent.profileId)} · {agent.provider || 'none'}
            </p>

            <div className="flex flex-wrap gap-1 mt-2">
              {agent.skillIds.slice(0, 2).map((skillId) => {
                const skill = data?.skills.find((s) => s.id === skillId)
                return skill ? (
                  <span
                    key={skillId}
                    className="text-xs px-1.5 py-0.5 rounded-full bg-skill-bg text-skill-text border border-skill-border"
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
          className="w-[140px] shrink-0 border border-dashed border-border-tertiary rounded-lg flex items-center justify-center text-xs text-text-tertiary cursor-pointer hover:border-border-secondary"
          onClick={handleNewAgent}
        >
          + new agent
        </div>
      </div>
    </section>
  )
}
