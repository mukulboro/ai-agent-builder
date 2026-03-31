import { useAgentStore } from '../store'

export function SavedAgentsGallery() {
  const { savedAgents, data, loadAgent, deleteAgent, clearAllAgents } = useAgentStore()

  if (savedAgents.length === 0) return null

  const getProfileName = (profileId: string) =>
    data?.agentProfiles.find((p) => p.id === profileId)?.name || 'None'

  return (
    <section className="panel p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Saved Agents</h2>
        <button
          onClick={() => {
            if (confirm('Clear all saved agents?')) {
              clearAllAgents()
            }
          }}
          className="px-3 py-1 bg-red-50 text-red-500 border border-red-200 rounded-lg text-sm hover:bg-red-100"
        >
          Clear All
        </button>
      </div>

      <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-2">
        {savedAgents.map((agent, index) => (
          <div key={index} className="card min-w-[220px] flex-shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="status-dot" />
              <h3 className="text-base font-semibold text-blue">{agent.name}</h3>
            </div>
            <div className="space-y-1 text-sm text-text-secondary">
              <p>
                <span className="text-text-muted">Profile:</span> {getProfileName(agent.profileId)}
              </p>
              <p>
                <span className="text-text-muted">Skills:</span> {agent.skillIds.length}
              </p>
              <p>
                <span className="text-text-muted">Layers:</span> {agent.layerIds.length}
              </p>
              <p>
                <span className="text-text-muted">Provider:</span> {agent.provider || 'None'}
              </p>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => loadAgent(agent)}
                className="flex-1 px-3 py-1 bg-blue-bg text-blue border border-blue-border rounded-lg text-sm hover:bg-blue hover:text-white"
              >
                Load
              </button>
              <button
                onClick={() => deleteAgent(index)}
                className="px-3 py-1 bg-red-50 text-red-500 border border-red-200 rounded-lg text-sm hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
