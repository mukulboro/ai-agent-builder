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
    <section className="bg-bg-tertiary dot-grid p-4.5 px-3.5 lg:h-full lg:overflow-y-auto relative border-b lg:border-b-0 border-border-tertiary">
      <div className="relative z-10 flex flex-col gap-2.5">
        <DropSlot
          type="profile"
          label="PROFILE"
          items={selectedProfile ? [selectedProfile] : []}
          onRemove={() => setSelectedProfile('')}
        />
        <DropSlot type="skill" label="SKILLS" items={selectedSkills} onRemove={removeSkill} />
        <DropSlot type="layer" label="LAYERS" items={selectedLayers} onRemove={removeLayer} />

        {/* Provider display - simple row with amber dot */}
        <div className="rounded-lg p-2.5 px-3 bg-bg-primary border border-dashed border-border-tertiary min-h-[60px]">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium tracking-[0.13em] uppercase text-text-tertiary">
              PROVIDER
            </span>
            {selectedProvider && <span className="w-1.5 h-1.5 rounded-full bg-[#639922]" />}
          </div>
          {selectedProvider ? (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-[1px] bg-[#EF9F27] shrink-0" />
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
