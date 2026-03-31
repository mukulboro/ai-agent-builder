import { useState } from 'react'
import { useAgentStore } from '../store'

export function AgentPreview() {
  const {
    data,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    saveAgent,
    agentName,
    setAgentName,
  } = useAgentStore()
  const [saveSuccess, setSaveSuccess] = useState(false)

  const profile = data?.agentProfiles.find((p) => p.id === selectedProfile)
  const skills = selectedSkills.map((id) => data?.skills.find((s) => s.id === id))
  const layers = selectedLayers.map((id) => data?.layers.find((l) => l.id === id))

  const handleSave = () => {
    if (saveAgent()) {
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 600)
    } else {
      alert('Please enter a name for your agent.')
    }
  }

  return (
    <section className="h-full bg-bg-primary border-l border-border-tertiary p-4 overflow-y-auto flex flex-col">
      <h2 className="text-xs font-medium tracking-widest uppercase text-text-tertiary mb-4">
        AGENT PREVIEW
      </h2>

      <div className="flex flex-col gap-3 flex-1">
        {/* Name input */}
        <div className="border border-border-tertiary rounded-lg p-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xs tracking-wider uppercase text-text-tertiary min-w-[60px]">
              NAME
            </span>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              placeholder="enter name..."
              className="text-xs text-text-primary bg-transparent outline-none flex-1 placeholder:italic placeholder:text-text-tertiary"
            />
          </div>
        </div>

        {/* Profile */}
        <div className="border border-border-tertiary rounded-lg p-3">
          <span className="text-xs tracking-wider uppercase text-text-tertiary">PROFILE</span>
          {profile ? (
            <div className="flex items-center gap-3 mt-2">
              <div className="w-7 h-7 rounded-full bg-profile-bg border border-profile-border flex items-center justify-center text-xs font-medium text-profile-text">
                {profile.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="text-xs font-medium text-text-primary">{profile.name}</div>
                <div className="text-xs text-text-tertiary">{profile.description}</div>
              </div>
            </div>
          ) : (
            <span className="text-xs italic text-text-tertiary mt-1 block">None</span>
          )}
        </div>

        {/* Skills */}
        <div className="border border-border-tertiary rounded-lg p-3">
          <span className="text-xs tracking-wider uppercase text-text-tertiary">SKILLS</span>
          {skills.filter(Boolean).length > 0 ? (
            <div className="flex flex-wrap gap-1 mt-2">
              {skills.filter(Boolean).map((s) => (
                <span
                  key={s!.id}
                  className="text-xs px-2 py-0.5 rounded-full bg-skill-bg text-skill-text border border-skill-border"
                >
                  {s!.name}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs italic text-text-tertiary mt-1 block">None</span>
          )}
        </div>

        {/* Layers */}
        <div className="border border-border-tertiary rounded-lg p-3">
          <span className="text-xs tracking-wider uppercase text-text-tertiary">LAYERS</span>
          {layers.filter(Boolean).length > 0 ? (
            <div className="flex flex-wrap gap-1 mt-2">
              {layers.filter(Boolean).map((l) => (
                <span
                  key={l!.id}
                  className="text-xs px-2 py-0.5 rounded-full bg-layer-bg text-layer-text border border-layer-border"
                >
                  {l!.name}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs italic text-text-tertiary mt-1 block">None</span>
          )}
        </div>
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        className={`text-xs tracking-wider py-2.5 w-full border rounded-lg cursor-pointer transition-opacity bg-save-bg text-save-text border-save-border hover:opacity-85 active:scale-[0.98] ${saveSuccess ? 'animate-save-pulse' : ''}`}
      >
        [ SAVE_AGENT ]
      </button>
    </section>
  )
}
