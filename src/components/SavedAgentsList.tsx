import type { AgentData, SavedAgent } from '../types'
import { SavedAgentCard } from './SavedAgentCard'

interface SavedAgentsListProps {
  savedAgents: SavedAgent[]
  data: AgentData | null
  onLoadAgent: (agent: SavedAgent) => void
  onDeleteAgent: (index: number) => void
  onClearAll: () => void
}

/**
 * Bottom panel — grid of all saved agent cards with a "Clear All" action.
 *
 * Renders nothing when the list is empty (conditional rendering).
 */
export function SavedAgentsList({
  savedAgents,
  data,
  onLoadAgent,
  onDeleteAgent,
  onClearAll,
}: SavedAgentsListProps) {
  if (savedAgents.length === 0) return null

  return (
    <section style={{ padding: '1.5rem', background: '#e0f7fa', borderRadius: '8px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
        }}
      >
        <h2 style={{ margin: 0 }}>Saved Agents</h2>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to clear all saved agents?')) {
              onClearAll()
            }
          }}
          style={{
            padding: '0.5rem 1rem',
            background: '#d32f2f',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Clear All
        </button>
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {savedAgents.map((agent, index) => (
          <SavedAgentCard
            key={index}
            agent={agent}
            index={index}
            data={data}
            onLoad={onLoadAgent}
            onDelete={onDeleteAgent}
          />
        ))}
      </div>
    </section>
  )
}
