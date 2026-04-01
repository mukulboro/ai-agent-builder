import { useAgentStore } from '../store'
import { DraggableChip } from './DraggableChip'

export function ComponentLibrary() {
  const {
    data,
    selectedProvider,
    setSelectedProvider,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    setSelectedProfile,
    addSkill,
    addLayer,
  } = useAgentStore()

  if (!data) return null

  // Filter out items already in canvas
  const availableProfiles = data.agentProfiles.filter((p) => p.id !== selectedProfile)
  const availableSkills = data.skills.filter((s) => !selectedSkills.includes(s.id))
  const availableLayers = data.layers.filter((l) => !selectedLayers.includes(l.id))

  return (
    <section className="bg-bg-primary border-b lg:border-b-0 lg:border-r border-border-tertiary p-3.5 px-3 lg:h-full lg:overflow-y-auto">
      {/* Profiles */}
      <div className="mb-4.5">
        <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary mb-1.5">
          PROFILES
        </h3>
        <div className="flex flex-wrap gap-1.25">
          {availableProfiles.map((profile) => (
            <DraggableChip
              key={profile.id}
              id={profile.id}
              name={profile.name}
              type="profile"
              onMobileClick={() => setSelectedProfile(profile.id)}
            />
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mb-4.5">
        <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary mb-1.5">
          SKILLS
        </h3>
        <div className="flex flex-wrap gap-1.25">
          {availableSkills.map((skill) => (
            <DraggableChip
              key={skill.id}
              id={skill.id}
              name={skill.name}
              type="skill"
              category={skill.category}
              onMobileClick={() => addSkill(skill.id)}
            />
          ))}
        </div>
      </div>

      {/* Layers */}
      <div className="mb-4.5">
        <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary mb-1.5">
          LAYERS
        </h3>
        <div className="flex flex-wrap gap-1.25">
          {availableLayers.map((layer) => (
            <DraggableChip
              key={layer.id}
              id={layer.id}
              name={layer.name}
              type="layer"
              category={layer.type}
              onMobileClick={() => addLayer(layer.id)}
            />
          ))}
        </div>
      </div>

      {/* Provider dropdown */}
      <div>
        <h3 className="text-xs font-medium tracking-[0.14em] uppercase text-text-tertiary mb-1.5">
          PROVIDER
        </h3>
        <select
          value={selectedProvider}
          onChange={(e) => setSelectedProvider(e.target.value)}
          className="w-full text-xs px-2 py-1.5 border border-border-secondary rounded-lg bg-bg-secondary text-text-primary focus:outline-none focus:border-border-primary transition-colors"
        >
          <option value="">Select Provider</option>
          {['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'].map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}
