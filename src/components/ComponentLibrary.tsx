import { useAgentStore } from '../store'
import { DraggableChip } from './DraggableChip'

export function ComponentLibrary() {
  const { data } = useAgentStore()

  if (!data) return null

  return (
    <section className="panel p-md h-full">
      <h2 className="text-lg font-semibold text-text-primary mb-md">Component Library</h2>

      {/* Profiles */}
      <div className="mb-md">
        <h3 className="text-sm font-medium text-text-secondary mb-sm">Profiles</h3>
        <div className="flex flex-wrap gap-sm">
          {data.agentProfiles.map((profile) => (
            <DraggableChip key={profile.id} id={profile.id} name={profile.name} type="profile" />
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mb-md">
        <h3 className="text-sm font-medium text-text-secondary mb-sm">Skills</h3>
        <div className="flex flex-wrap gap-sm">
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
      <div className="mb-md">
        <h3 className="text-sm font-medium text-text-secondary mb-sm">Layers</h3>
        <div className="flex flex-wrap gap-sm">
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

      {/* Provider - dropdown, not draggable */}
      <div>
        <h3 className="text-sm font-medium text-text-secondary mb-sm">Provider</h3>
        <select
          className="w-full px-3 py-2 bg-bg-panel border border-border rounded-lg text-sm"
          onChange={(e) => useAgentStore.getState().setSelectedProvider(e.target.value)}
        >
          <option value="">Select Provider</option>
          {['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'].map((provider) => (
            <option key={provider} value={provider}>
              {provider}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}
