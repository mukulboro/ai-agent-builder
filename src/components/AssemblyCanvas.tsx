import { useAgentStore } from '../store'
import { DropSlot } from './DropSlot'

export function AssemblyCanvas() {
  const {
    selectedProfile,
    selectedSkills,
    selectedLayers,
    removeSkill,
    removeLayer,
    setSelectedProfile,
  } = useAgentStore()

  return (
    <section className="panel p-md h-full dot-grid">
      <h2 className="text-lg font-semibold text-text-primary mb-md">Assembly Canvas</h2>

      <div className="space-y-md">
        {/* Profile slot - single item */}
        <DropSlot
          type="profile"
          label="Profile"
          items={selectedProfile ? [selectedProfile] : []}
          onRemove={() => setSelectedProfile('')}
        />

        {/* Skills slot - multiple items */}
        <DropSlot type="skill" label="Skills" items={selectedSkills} onRemove={removeSkill} />

        {/* Layers slot - multiple items */}
        <DropSlot
          type="layer"
          label="Personality Layers"
          items={selectedLayers}
          onRemove={removeLayer}
        />
      </div>
    </section>
  )
}
