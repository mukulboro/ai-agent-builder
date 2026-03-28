import type { AgentData, SavedAgent } from '../types'

interface SavedAgentCardProps {
  agent: SavedAgent
  index: number
  data: AgentData | null
  onLoad: (agent: SavedAgent) => void
  onDelete: (index: number) => void
}

export default function SavedAgentCard({
  agent,
  index,
  data,
  onLoad,
  onDelete,
}: SavedAgentCardProps) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5 shadow-sm">
      <h3 className="mb-3 text-lg font-semibold text-white">{agent.name}</h3>

      <div className="space-y-2 text-sm text-slate-400">
        <p>
          <span className="font-medium text-slate-200">Profile:</span>{' '}
          {data?.agentProfiles.find((p) => p.id === agent.profileId)?.name ||
            'None'}
        </p>
        <p>
          <span className="font-medium text-slate-200">Skills:</span>{' '}
          {agent.skillIds.length}
        </p>
        <p>
          <span className="font-medium text-slate-200">Layers:</span>{' '}
          {agent.layerIds.length}
        </p>
        <p>
          <span className="font-medium text-slate-200">Provider:</span>{' '}
          {agent.provider || 'None'}
        </p>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => onLoad(agent)}
          className="flex-1 rounded-2xl bg-indigo-500 px-4 py-3 font-medium text-white transition hover:bg-indigo-400"
        >
          Load
        </button>

        <button
          onClick={() => onDelete(index)}
          className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300 transition hover:bg-red-500/20"
        >
          Delete
        </button>
      </div>
    </div>
  )
}