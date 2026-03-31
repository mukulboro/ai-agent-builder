import toast from 'react-hot-toast'
import type { SavedAgent, AgentData } from '../types'
import { SavedAgentCard } from './SavedAgentCard'

interface SavedAgentsPanelProps {
  savedAgents: SavedAgent[]
  data: AgentData | null
  onLoad: (agent: SavedAgent) => void
  onDelete: (index: number) => void
  onClearAll: () => void
}

export function SavedAgentsPanel({
  savedAgents,
  data,
  onLoad,
  onDelete,
  onClearAll,
}: SavedAgentsPanelProps) {
  if (savedAgents.length === 0) {
    return null
  }

  return (
    <section className="p-7 bg-blue-50 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="m-0 text-2xl font-bold text-gray-900">Saved Agents</h2>
          <p className="m-0 mt-1 text-sm text-gray-600">{savedAgents.length} agent{savedAgents.length !== 1 ? 's' : ''} saved</p>
        </div>
        <button
          onClick={() => {
            onClearAll()
            toast.success('All agents cleared')
          }}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium shadow-md hover:shadow-lg cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {savedAgents.map((agent, index) => (
          <SavedAgentCard
            key={index}
            agent={agent}
            index={index}
            data={data}
            onLoad={onLoad}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
}
