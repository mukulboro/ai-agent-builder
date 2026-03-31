import type { AgentData } from '../types'
import { SelectField } from './SelectField'

interface ConfigurationPanelProps {
  loading: boolean
  error: string | null
  data: AgentData | null
  selectedProfile: string
  selectedProvider: string
  selectedSkills: string[]
  selectedLayers: string[]
  onProfileChange: (profileId: string) => void
  onSkillSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void
  onLayerSelect: (e: React.ChangeEvent<HTMLSelectElement>) => void
  onProviderChange: (providerId: string) => void
  onSkillRemove: (skillId: string) => void
  onLayerRemove: (layerId: string) => void
}

export function ConfigurationPanel({
  loading,
  error,
  data,
  selectedProfile,
  selectedProvider,
  selectedSkills,
  selectedLayers,
  onProfileChange,
  onSkillSelect,
  onLayerSelect,
  onProviderChange,
  onSkillRemove,
  onLayerRemove,
}: ConfigurationPanelProps) {
  const providers = ['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek']

  return (
    <section className="flex-1 lg:border-r lg:border-gray-200 lg:pr-6">
      <div className="sticky top-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Configuration</h2>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-start gap-3">
            <span className="text-xl">⚠️</span>
            <span className="text-sm">{error}</span>
          </div>
        )}

        {loading && (
          <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
            <p className="text-blue-700 text-sm font-medium">Loading configuration data...</p>
          </div>
        )}

        {!data && !loading && !error && (
          <p className="text-gray-500 text-center py-8">Loading agent configuration...</p>
        )}

        {data && (
          <div className="space-y-5">
            <SelectField
              id="profile-select"
              label="Base Profile"
              value={selectedProfile}
              onChange={(e) => onProfileChange(e.target.value)}
              options={data.agentProfiles.map((p) => ({ id: p.id, name: p.name }))}
              placeholder="Select a Profile"
            />

            <SelectField
              id="skill-select"
              label="Add Skills (Multi-select)"
              value=""
              onChange={onSkillSelect}
              options={data.skills.map((s) => ({ id: s.id, name: s.name, extra: s.category }))}
              placeholder="Select a Skill to Add"
              selectedItems={selectedSkills}
              isMultiSelect={true}
              onRemoveItem={onSkillRemove}
            />

            <SelectField
              id="layer-select"
              label="Add Personality Layers (Multi-select)"
              value=""
              onChange={onLayerSelect}
              options={data.layers.map((l) => ({ id: l.id, name: l.name, extra: l.type }))}
              placeholder="Select a Layer to Add"
              selectedItems={selectedLayers}
              isMultiSelect={true}
              onRemoveItem={onLayerRemove}
            />

            <SelectField
              id="provider-select"
              label="AI Provider"
              value={selectedProvider}
              onChange={(e) => onProviderChange(e.target.value)}
              options={providers.map((p) => ({ id: p, name: p }))}
              placeholder="Select an AI Provider"
            />
          </div>
        )}
      </div>
    </section>
  )
}
