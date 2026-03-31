import { useState } from 'react'
import { useAgentStore } from '../store'

export function AgentPreview() {
  const {
    data,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    selectedProvider,
    agentName,
    setAgentName,
    saveAgent,
  } = useAgentStore()
  const [saveSuccess, setSaveSuccess] = useState(false)

  const profile = data?.agentProfiles.find((p) => p.id === selectedProfile)
  const skills = selectedSkills.map((id) => data?.skills.find((s) => s.id === id))
  const layers = selectedLayers.map((id) => data?.layers.find((l) => l.id === id))

  const handleSave = () => {
    if (saveAgent()) {
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 1500)
    } else {
      alert('Please enter a name for your agent.')
    }
  }

  return (
    <section className="panel preview-panel p-4 h-full">
      <h2 className="text-lg font-semibold text-text-primary mb-4">Agent Preview</h2>

      <div className="space-y-4">
        {/* Profile */}
        <div>
          <div className="text-xs font-medium text-text-muted mb-1">PROFILE</div>
          {profile ? (
            <div className="chip chip-profile">
              {profile.name}: {profile.description}
            </div>
          ) : (
            <div className="text-sm text-text-muted italic">No profile selected</div>
          )}
        </div>

        {/* Skills */}
        <div>
          <div className="text-xs font-medium text-text-muted mb-1">SKILLS</div>
          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map(
                (skill) =>
                  skill && (
                    <div key={skill.id} className="chip chip-skill">
                      {skill.name}
                    </div>
                  )
              )}
            </div>
          ) : (
            <div className="text-sm text-text-muted italic">No skills added</div>
          )}
        </div>

        {/* Layers */}
        <div>
          <div className="text-xs font-medium text-text-muted mb-1">LAYERS</div>
          {layers.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {layers.map(
                (layer) =>
                  layer && (
                    <div key={layer.id} className="chip chip-layer">
                      {layer.name}
                    </div>
                  )
              )}
            </div>
          ) : (
            <div className="text-sm text-text-muted italic">No layers added</div>
          )}
        </div>

        {/* Provider */}
        <div>
          <div className="text-xs font-medium text-text-muted mb-1">PROVIDER</div>
          {selectedProvider ? (
            <div className="chip chip-provider inline-flex items-center gap-2">
              <span className="status-dot bg-orange" />
              {selectedProvider}
            </div>
          ) : (
            <div className="text-sm text-text-muted italic">No provider selected</div>
          )}
        </div>

        {/* Save section */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="text-xs font-medium text-text-muted mb-2">SAVE AGENT</div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter agent name..."
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="flex-1 px-3 py-2 bg-bg-panel border border-border rounded-lg text-sm"
            />
            <button
              onClick={handleSave}
              className={`button-primary text-sm ${saveSuccess ? 'bg-green-bg border-green' : ''}`}
            >
              [ SAVE_AGENT ]
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
