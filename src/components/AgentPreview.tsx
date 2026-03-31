import { useState } from 'react'
import { useAgentStore } from '../store'

export function AgentPreview() {
  const {
    data,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    selectedProvider,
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
    }
  }

  const canSave = agentName.trim().length > 0

  return (
    <section className="bg-bg-primary border-t lg:border-t-0 lg:border-l border-border-tertiary p-3.5 px-3 lg:h-full lg:overflow-y-auto flex flex-col">
      <h2 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary mb-3.5">
        AGENT PREVIEW
      </h2>

      <div className="flex flex-col gap-3 flex-1">
        {/* Name - no border */}
        <div className="flex items-baseline gap-1.5">
          <span className="text-xs tracking-[0.10em] uppercase text-text-tertiary min-w-[52px]">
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

        {/* Profile + Provider in one bordered card */}
        <div className="border border-border-tertiary rounded-lg p-2.5 px-3">
          {/* Profile section */}
          <div className="flex items-baseline gap-2">
            <span className="text-xs tracking-[0.10em] uppercase text-text-tertiary min-w-[52px]">
              PROFILE
            </span>
            <span className="text-xs text-text-primary">{profile ? profile.name : 'None'}</span>
          </div>

          {/* Provider section */}
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-xs tracking-[0.10em] uppercase text-text-tertiary min-w-[52px]">
              PROVIDER
            </span>
            <span className="text-xs text-text-primary">{selectedProvider || 'None'}</span>
          </div>
        </div>

        {/* Skills - no border */}
        <div>
          <span className="text-xs tracking-[0.10em] uppercase text-text-tertiary">SKILLS</span>
          {skills.filter(Boolean).length > 0 ? (
            <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 mt-1.5">
              {skills.filter(Boolean).map((s) => (
                <span
                  key={s!.id}
                  className="text-[10px] px-1.5 py-0.5 rounded-[10px] bg-bg-secondary text-text-secondary border border-border-tertiary"
                >
                  {s!.name}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs italic text-text-tertiary mt-1.5 block">None</span>
          )}
        </div>

        {/* Layers - no border */}
        <div>
          <span className="text-xs tracking-[0.10em] uppercase text-text-tertiary">LAYERS</span>
          {layers.filter(Boolean).length > 0 ? (
            <div className="flex flex-wrap gap-x-1.5 gap-y-0.5 mt-1.5">
              {layers.filter(Boolean).map((l) => (
                <span
                  key={l!.id}
                  className="text-[10px] px-1.5 py-0.5 rounded-[10px] bg-bg-secondary text-text-secondary border border-border-tertiary"
                >
                  {l!.name}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-xs italic text-text-tertiary mt-1.5 block">None</span>
          )}
        </div>
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={!canSave}
        className={`text-sm tracking-[0.10em] py-2 w-full rounded-lg transition-opacity border border-border-secondary active:scale-[0.98] ${
          canSave
            ? 'cursor-pointer text-text-primary hover:opacity-85'
            : 'cursor-not-allowed text-text-tertiary opacity-50'
        } ${saveSuccess ? 'animate-save-pulse border-[#639922]' : ''}`}
      >
        [ SAVE_AGENT ]
      </button>
    </section>
  )
}
