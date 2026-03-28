import { useState } from 'react'
import type { AgentData } from '../types'
import { AI_PROVIDERS } from '../constants'

interface ConfigPanelProps {
  data: AgentData | null
  loading: boolean
  error: string | null
  selectedProfile: string
  selectedProvider: string
  onProfileChange: (profileId: string) => void
  onSkillAdd: (skillId: string) => void
  onLayerAdd: (layerId: string) => void
  onProviderChange: (provider: string) => void
}

/**
 * Left pane — all configuration dropdowns.
 *
 * Skill & Layer selects are controlled locally so React handles
 * the reset back to placeholder after each selection.
 * Parent receives clean IDs via onSkillAdd / onLayerAdd.
 */
export function ConfigPanel({
  data,
  loading,
  error,
  selectedProfile,
  selectedProvider,
  onProfileChange,
  onSkillAdd,
  onLayerAdd,
  onProviderChange,
}: ConfigPanelProps) {
  // Local controlled values — ephemeral UI state for dropdown reset
  const [skillSelectValue, setSkillSelectValue] = useState('')
  const [layerSelectValue, setLayerSelectValue] = useState('')

  const handleSkillChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value
    if (skillId) {
      onSkillAdd(skillId)
      setSkillSelectValue('') // Reset dropdown via React state
    }
  }

  const handleLayerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value
    if (layerId) {
      onLayerAdd(layerId)
      setLayerSelectValue('') // Reset dropdown via React state
    }
  }
  return (
    <section style={{ flex: '1 1 50%', borderRight: '1px solid #ccc', paddingRight: '1rem' }}>
      <h2>Configuration Options</h2>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>Error: {error}</div>}

      {/* Show loading state explicitly */}
      {loading && (
        <div
          style={{
            padding: '2rem',
            background: '#f0f8ff',
            border: '1px dashed #0066cc',
            marginBottom: '1rem',
          }}
        >
          Fetching simulated API... (this takes 1-3 seconds to test loading states)
        </div>
      )}

      {!data && !loading && !error && <p>No data loaded.</p>}

      {data && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Base Profile */}
          <div>
            <label
              htmlFor="profile-select"
              style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}
            >
              Base Profile:
            </label>
            <select
              id="profile-select"
              value={selectedProfile}
              onChange={(e) => onProfileChange(e.target.value)}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="">-- Select a Profile --</option>
              {data.agentProfiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div>
            <label
              htmlFor="skill-select"
              style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}
            >
              Add Skill:
            </label>
            <select
              id="skill-select"
              value={skillSelectValue}
              onChange={handleSkillChange}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="" disabled>
                -- Select a Skill to Add --
              </option>
              {data.skills.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.category})
                </option>
              ))}
            </select>
          </div>

          {/* Personality Layers */}
          <div>
            <label
              htmlFor="layer-select"
              style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}
            >
              Add Personality Layer:
            </label>
            <select
              id="layer-select"
              value={layerSelectValue}
              onChange={handleLayerChange}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="" disabled>
                -- Select a Layer to Add --
              </option>
              {data.layers.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.type})
                </option>
              ))}
            </select>
          </div>

          {/* AI Provider */}
          <div>
            <label
              htmlFor="provider-select"
              style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}
            >
              AI Provider:
            </label>
            <select
              id="provider-select"
              value={selectedProvider}
              onChange={(e) => onProviderChange(e.target.value)}
              style={{ width: '100%', padding: '0.5rem' }}
            >
              <option value="">-- Select an AI Provider --</option>
              {AI_PROVIDERS.map((provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  )
}
