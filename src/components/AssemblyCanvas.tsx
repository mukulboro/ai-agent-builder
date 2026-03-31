import { useAgentStore } from '../store'
import { DropSlot } from './DropSlot'

export function AssemblyCanvas() {
  const {
    selectedProfile,
    selectedSkills,
    selectedLayers,
    selectedProvider,
    removeSkill,
    removeLayer,
    setSelectedProfile,
  } = useAgentStore()

  return (
    <section className="h-full bg-bg-tertiary dot-grid p-4 overflow-y-auto relative">
      <div className="relative z-10 flex flex-col gap-3">
        <DropSlot
          type="profile"
          label="PROFILE"
          items={selectedProfile ? [selectedProfile] : []}
          onRemove={() => setSelectedProfile('')}
        />
        <DropSlot type="skill" label="SKILLS" items={selectedSkills} onRemove={removeSkill} />
        <DropSlot type="layer" label="LAYERS" items={selectedLayers} onRemove={removeLayer} />

        {/* Provider display - mirrors what shows in preview */}
        <div
          className={`rounded-lg p-4 bg-bg-primary transition-all min-h-[80px] ${selectedProvider ? 'border border-dashed border-border-secondary' : 'border border-dashed border-border-tertiary'}`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-medium tracking-widest uppercase text-text-tertiary">
              PROVIDER
            </span>
            {selectedProvider && <span className="w-2 h-2 rounded-full bg-[#639922]" />}
          </div>
          {selectedProvider ? (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-sm bg-[#EF9F27]" />
              <span className="text-xs text-text-primary">{selectedProvider}</span>
            </div>
          ) : (
            <span className="text-xs italic text-text-tertiary">select from left panel</span>
          )}
        </div>
      </div>
    </section>
  )
}
