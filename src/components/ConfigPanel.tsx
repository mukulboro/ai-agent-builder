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

function SkeletonBlock() {
  return (
    <div className="space-y-3">
      <div className="skeleton h-4 w-24" />
      <div className="skeleton h-9 w-full" />
    </div>
  )
}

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
  const [skillSelectValue, setSkillSelectValue] = useState('')
  const [layerSelectValue, setLayerSelectValue] = useState('')

  const handleSkillChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value
    if (skillId) {
      onSkillAdd(skillId)
      setSkillSelectValue('')
    }
  }

  const handleLayerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value
    if (layerId) {
      onLayerAdd(layerId)
      setLayerSelectValue('')
    }
  }

  return (
    <section className="flex-1 rounded-xl border border-border bg-surface p-5 shadow-sm lg:max-w-md">
      <h2 className="font-display text-lg font-semibold tracking-tight text-text">
        Configuration
      </h2>

      {error && (
        <div className="mt-4 rounded-lg border border-red-800 bg-red-900/20 px-4 py-3 text-sm text-error" role="alert">
          {error}
        </div>
      )}

      {loading && (
        <div className="mt-5 space-y-5">
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
        </div>
      )}

      {!data && !loading && !error && (
        <p className="mt-5 text-sm text-text-muted">No data loaded.</p>
      )}

      {data && !loading && (
        <div className="mt-5 space-y-5">
          <div>
            <label htmlFor="profile-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Base Profile
            </label>
            <select id="profile-select" value={selectedProfile} onChange={(e) => onProfileChange(e.target.value)} className="w-full">
              <option value="">Select a profile...</option>
              {data.agentProfiles.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="skill-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Add Skill
            </label>
            <select id="skill-select" value={skillSelectValue} onChange={handleSkillChange} className="w-full">
              <option value="" disabled>Select a skill to add...</option>
              {data.skills.map((s) => (
                <option key={s.id} value={s.id}>{s.name} ({s.category})</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="layer-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Add Personality Layer
            </label>
            <select id="layer-select" value={layerSelectValue} onChange={handleLayerChange} className="w-full">
              <option value="" disabled>Select a layer to add...</option>
              {data.layers.map((l) => (
                <option key={l.id} value={l.id}>{l.name} ({l.type})</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="provider-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-text-secondary">
              AI Provider
            </label>
            <select id="provider-select" value={selectedProvider} onChange={(e) => onProviderChange(e.target.value)} className="w-full">
              <option value="">Select a provider...</option>
              {AI_PROVIDERS.map((provider) => (
                <option key={provider} value={provider}>{provider}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  )
}
