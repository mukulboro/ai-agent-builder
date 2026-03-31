import { useAgentStore } from '../store'

export function SavedAgentsGallery() {
  const { savedAgents, data, loadAgent, deleteAgent, resetForm } = useAgentStore()

  const getProfileName = (profileId: string) =>
    data?.agentProfiles.find((p) => p.id === profileId)?.name || 'None'

  const handleNewAgent = () => {
    resetForm()
  }

  return (
    <section className="bg-bg-secondary border-t border-border-tertiary p-2.5 px-3.5">
      <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary mb-2">
        SAVED AGENTS
      </h2>

      <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-0.5">
        {savedAgents.map((agent, index) => (
          <div
            key={index}
            className="w-[130px] shrink-0 border rounded-lg p-2 px-2.5 bg-bg-primary cursor-pointer transition-colors hover:border-border-secondary relative group animate-slide-in"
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

            <div className="flex items-center gap-1 mb-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#639922]" />
              <h3 className="text-[10px] font-medium text-text-primary">{agent.name}</h3>
            </div>

            <p className="text-[9px] text-text-tertiary">
              {getProfileName(agent.profileId)} · {agent.provider || 'none'}
            </p>

            <div className="flex flex-wrap gap-x-1 gap-y-0.5 mt-1.5">
              {agent.skillIds.slice(0, 2).map((skillId) => {
                const skill = data?.skills.find((s) => s.id === skillId)
                return skill ? (
                  <span
                    key={skillId}
                    className="text-[9px] px-1.5 py-0.5 rounded-[10px] bg-bg-secondary text-text-secondary border border-border-tertiary"
                  >
                    {skill.name}
                  </span>
                ) : null
              })}
              {agent.skillIds.length > 2 && (
                <span className="text-[10px] text-text-tertiary">+{agent.skillIds.length - 2}</span>
              )}
            </div>
          </div>
        ))}

        <div
          className="w-[130px] shrink-0 border border-dashed border-border-tertiary rounded-lg flex items-center justify-center text-[10px] text-text-tertiary cursor-pointer hover:border-border-secondary"
          onClick={handleNewAgent}
        >
          + new agent
        </div>
      </div>
    </section>
  )
}
