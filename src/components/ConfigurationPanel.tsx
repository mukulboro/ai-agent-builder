import type { AgentData } from '../types';

interface ConfigurationPanelProps {
  data: AgentData | null;
  loading: boolean;
  error: string | null;
  selectedProfile: string;
  selectedProvider: string;
  onProfileChange: (profileId: string) => void;
  onSkillSelect: (skillId: string) => void;
  onLayerSelect: (layerId: string) => void;
  onProviderChange: (provider: string) => void;
}

export function ConfigurationPanel({
  data,
  loading,
  error,
  selectedProfile,
  selectedProvider,
  onProfileChange,
  onSkillSelect,
  onLayerSelect,
  onProviderChange,
}: ConfigurationPanelProps) {
  const handleSkillChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value;
    if (skillId) onSkillSelect(skillId);
    e.target.value = '';
  };

  const handleLayerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value;
    if (layerId) onLayerSelect(layerId);
    e.target.value = '';
  };

  return (
    <section className="flex-[1_1_50%] border-r border-gray-300 pr-4">
      <h2>Configuration Options</h2>
      {error && <div className="mb-4 text-red-600">Error: {error}</div>}

      {loading && (
        <div className="mb-4 border border-dashed border-blue-600 bg-blue-50 p-8">
          Fetching simulated API... (this takes 1-3 seconds to test loading states)
        </div>
      )}

      {!data && !loading && !error && <p>No data loaded.</p>}

      {data && (
        <div className="flex flex-col gap-6">
          <div>
            <label htmlFor="profile-select" className="mb-2 block font-bold">
              Base Profile:
            </label>
            <select
              id="profile-select"
              value={selectedProfile}
              onChange={(e) => onProfileChange(e.target.value)}
              className="w-full p-2"
            >
              <option value="">-- Select a Profile --</option>
              {data.agentProfiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="skill-select" className="mb-2 block font-bold">
              Add Skill:
            </label>
            <select
              id="skill-select"
              onChange={handleSkillChange}
              defaultValue=""
              className="w-full p-2"
            >
              <option value="" disabled>
                -- Select a Skill to Add --
              </option>
              {data.skills.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.category})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="layer-select" className="mb-2 block font-bold">
              Add Personality Layer:
            </label>
            <select
              id="layer-select"
              onChange={handleLayerChange}
              defaultValue=""
              className="w-full p-2"
            >
              <option value="" disabled>
                -- Select a Layer to Add --
              </option>
              {data.layers.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="provider-select" className="mb-2 block font-bold">
              AI Provider:
            </label>
            <select
              id="provider-select"
              value={selectedProvider}
              onChange={(e) => onProviderChange(e.target.value)}
              className="w-full p-2"
            >
              <option value="">-- Select an AI Provider --</option>
              {['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'].map((provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </section>
  );
}
