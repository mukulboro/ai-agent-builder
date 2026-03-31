import { useAgentStore } from '../store'
import { DraggableChip } from './DraggableChip'

export function ComponentLibrary() {
  const { data, selectedProvider, setSelectedProvider } = useAgentStore()

  if (!data) return null

  return (
    <section className="h-full bg-bg-primary border-r border-border-tertiary p-4 overflow-y-auto">
      {/* Profiles */}
      <div className="mb-5">
        <h3 className="text-xs font-medium tracking-widest uppercase text-text-tertiary mb-3">
          PROFILES
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.agentProfiles.map((profile) => (
            <DraggableChip key={profile.id} id={profile.id} name={profile.name} type="profile" />
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mb-5">
        <h3 className="text-xs font-medium tracking-widest uppercase text-text-tertiary mb-3">
          SKILLS
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill) => (
            <DraggableChip
              key={skill.id}
              id={skill.id}
              name={skill.name}
              type="skill"
              category={skill.category}
            />
          ))}
        </div>
      </div>

      {/* Layers */}
      <div className="mb-5">
        <h3 className="text-xs font-medium tracking-widest uppercase text-text-tertiary mb-3">
          LAYERS
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.layers.map((layer) => (
            <DraggableChip
              key={layer.id}
              id={layer.id}
              name={layer.name}
              type="layer"
              category={layer.type}
            />
          ))}
        </div>
      </div>

      {/* Provider dropdown */}
      <div>
        <h3 className="text-xs font-medium tracking-widest uppercase text-text-tertiary mb-3">
          PROVIDER
        </h3>
        <select
          value={selectedProvider}
          onChange={(e) => setSelectedProvider(e.target.value)}
          className="w-full text-xs px-3 py-2 border border-border-secondary rounded-lg bg-bg-secondary text-text-primary"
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
