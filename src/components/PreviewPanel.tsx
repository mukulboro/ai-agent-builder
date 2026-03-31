import { useMemo } from 'react'
import type { AgentData } from '../types'

interface PreviewPanelProps {
  data: AgentData | null
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string
  agentName: string
  onAgentNameChange: (name: string) => void
  onSkillRemove: (skillId: string) => void
  onLayerRemove: (layerId: string) => void
  onSave: () => void
}

export function PreviewPanel({
  data,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  selectedProvider,
  agentName,
  onAgentNameChange,
  onSkillRemove,
  onLayerRemove,
  onSave,
}: PreviewPanelProps) {
  const profile = useMemo(() => 
    data?.agentProfiles.find((p) => p.id === selectedProfile),
    [data?.agentProfiles, selectedProfile]
  )

  // Create lookup maps for O(1) access instead of repeated .find()
  const skillsMap = useMemo(() => {
    const map = new Map()
    data?.skills.forEach((skill) => map.set(skill.id, skill))
    return map
  }, [data?.skills])

  const layersMap = useMemo(() => {
    const map = new Map()
    data?.layers.forEach((layer) => map.set(layer.id, layer))
    return map
  }, [data?.layers])

  return (
    <section className="flex-1 lg:pl-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Configuration Preview</h2>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Profile Section */}
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">👤</span> Profile
          </h3>
          {profile ? (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="font-semibold text-blue-900">{profile.name}</p>
              <p className="text-sm text-blue-800 mt-1">{profile.description}</p>
            </div>
          ) : (
            <p className="text-gray-500 italic">No profile selected</p>
          )}
        </div>

        {/* Skills Section */}
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">⚙️</span> Skills ({selectedSkills.length})
          </h3>
          {selectedSkills.length > 0 ? (
            <div className="space-y-2">
              {selectedSkills.map((skillId) => {
                const skill = skillsMap.get(skillId)
                return (
                  <div key={skillId} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{skill?.name}</p>
                      <p className="text-xs text-gray-500">{skill?.category}</p>
                    </div>
                    <button
                      onClick={() => onSkillRemove(skillId)}
                      className="ml-3 px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors font-medium"
                    >
                      Remove
                    </button>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-gray-500 italic">No skills added yet</p>
          )}
        </div>

        {/* Layers Section */}
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">🎭</span> Personality Layers ({selectedLayers.length})
          </h3>
          {selectedLayers.length > 0 ? (
            <div className="space-y-2">
              {selectedLayers.map((layerId) => {
                const layer = layersMap.get(layerId)
                return (
                  <div key={layerId} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{layer?.name}</p>
                      <p className="text-xs text-gray-500">{layer?.type}</p>
                    </div>
                    <button
                      onClick={() => onLayerRemove(layerId)}
                      className="ml-3 px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors font-medium"
                    >
                      Remove
                    </button>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-gray-500 italic">No layers added yet</p>
          )}
        </div>

        {/* Provider Section */}
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-2xl">🤖</span> AI Provider
          </h3>
          {selectedProvider ? (
            <div className="inline-flex gap-2 items-center px-4 py-2 bg-purple-50 border border-purple-200 rounded-lg">
              <span className="font-semibold text-purple-900">{selectedProvider}</span>
            </div>
          ) : (
            <p className="text-gray-500 italic">No provider selected</p>
          )}
        </div>

        {/* Save Section */}
        <div className="p-6 bg-gray-50">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">💾</span> Save Agent
          </h3>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Enter agent name..."
              value={agentName}
              onChange={(e) => onAgentNameChange(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <button
              onClick={onSave}
              className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium shadow-md hover:shadow-lg disabled:bg-gray-400 cursor-pointer"
              disabled={!agentName.trim()}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
