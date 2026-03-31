import toast from 'react-hot-toast'
import type { SavedAgent, AgentData } from '../types'

interface SavedAgentCardProps {
  agent: SavedAgent
  index: number
  data: AgentData | null
  onLoad: (agent: SavedAgent) => void
  onDelete: (index: number) => void
}

export function SavedAgentCard({ agent, index, data, onLoad, onDelete }: SavedAgentCardProps) {
  const profile = data?.agentProfiles.find((p) => p.id === agent.profileId)

  return (
    <div className="p-5 bg-white rounded-lg border border-blue-100 min-w-64 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
      <h3 className="mt-0 text-lg font-bold text-teal-700 mb-3 truncate">{agent.name}</h3>
      
      <div className="space-y-2 mb-5 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Profile:</span>
          <span className="font-medium text-gray-800">{profile?.name || 'None'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Skills:</span>
          <span className="font-medium bg-blue-100 text-blue-700 px-2 py-1 rounded">{agent.skillIds?.length || 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Layers:</span>
          <span className="font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded">{agent.layerIds?.length || 0}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Provider:</span>
          <span className="font-medium text-gray-800">{agent.provider || 'None'}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onLoad(agent)}
          className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium shadow-sm hover:shadow-md cursor-pointer"
        >
          Load
        </button>
        <button
          onClick={() => {
            onDelete(index)
            toast.success(`Agent "${agent.name}" deleted`)
          }}
          className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium shadow-sm hover:shadow-md cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
