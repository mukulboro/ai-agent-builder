import type { AgentData } from '../hooks/useAgentData';
import { DraggableItem } from './dnd/DraggableItem';
import { User, Server, Layers, Wrench } from 'lucide-react';

interface ConfigurationPanelProps {
  data: AgentData | null;
  loading: boolean;
  error: string | null;
  selectedProfile: string;
  setSelectedProfile: (v: string) => void;
  selectedSkills: string[];
  selectedLayers: string[];
  selectedProvider: string;
  setSelectedProvider: (v: string) => void;
  // removed `setSelectedSkills` and `setSelectedLayers` from props
  // as they are primarily handled via drag-and-drop now.
}

export function ConfigurationPanel({
  data,
  loading,
  error,
  selectedProfile,
  setSelectedProfile,
  selectedSkills,
  selectedLayers,
  selectedProvider,
  setSelectedProvider,
}: ConfigurationPanelProps) {

  return (
    <section className="flex-1 md:border-r border-gray-100 md:pr-10 mb-8 md:mb-0 max-w-[450px]">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Arsenal</h2>
        <p className="text-gray-500 mt-1">Configure your base and drag abilities to the canvas.</p>
      </div>
      
      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-6 font-medium">
          Error: {error}
        </div>
      )}

      {loading && (
        <div className="p-8 bg-blue-50/50 border border-dashed border-blue-200 rounded-2xl mb-6 text-blue-600 animate-pulse text-center font-medium">
          Loading Simulation Data...
        </div>
      )}

      {!data && !loading && !error && (
        <p className="text-gray-400 italic">No data loaded.</p>
      )}

      {data && (
        <div className="space-y-10">
          {/* Base Profile Selection - Button Group */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <User className="text-blue-500" size={20} />
              <h3 className="text-lg font-bold text-gray-800">Base Profile</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
              {data.agentProfiles.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedProfile(p.id)}
                  className={`text-left p-3 rounded-xl border transition-all text-sm font-medium ${
                    selectedProfile === p.id
                      ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm ring-1 ring-blue-500/20'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="truncate mb-0.5">{p.name}</div>
                  <div className={`text-[10px] uppercase tracking-wider ${
                    selectedProfile === p.id ? 'text-blue-400' : 'text-gray-400'
                  }`}>Select</div>
                </button>
              ))}
            </div>
          </div>

          {/* Draggable Skills */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Wrench className="text-emerald-500" size={20} />
                <h3 className="text-lg font-bold text-gray-800">Available Skills</h3>
              </div>
              <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded">Drag & Drop</span>
            </div>
            <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
              {data.skills.map((s) => (
                <DraggableItem
                  key={s.id}
                  id={s.id}
                  name={s.name}
                  type="skill"
                  category={s.category}
                  description={s.description}
                  disabled={selectedSkills.includes(s.id)}
                />
              ))}
            </div>
          </div>

          {/* Draggable Layers */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Layers className="text-purple-500" size={20} />
                <h3 className="text-lg font-bold text-gray-800">Personality Layers</h3>
              </div>
              <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-1 rounded">Drag & Drop</span>
            </div>
            <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
              {data.layers.map((l) => (
                <DraggableItem
                  key={l.id}
                  id={l.id}
                  name={l.name}
                  type="layer"
                  category={l.type}
                  description={l.description}
                  disabled={selectedLayers.includes(l.id)}
                />
              ))}
            </div>
          </div>

          {/* AI Provider Selection */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <Server className="text-orange-500" size={20} />
              <h3 className="text-lg font-bold text-gray-800">AI Provider</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'].map((provider) => (
                <button
                  key={provider}
                  onClick={() => setSelectedProvider(provider)}
                  className={`px-4 py-2 rounded-full border transition-all text-sm font-semibold ${
                    selectedProvider === provider
                      ? 'bg-orange-50 border-orange-500 text-orange-700 shadow-sm'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
