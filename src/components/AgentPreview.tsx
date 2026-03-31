import type { AgentData } from '../hooks/useAgentData';
import { DroppableZone } from './dnd/DroppableZone';
import { Wrench, Layers } from 'lucide-react';


interface AgentPreviewProps {
  data: AgentData | null;
  selectedProfile: string;
  selectedSkills: string[];
  selectedLayers: string[];
  selectedProvider: string;
  removeSkill: (id: string) => void;
  removeLayer: (id: string) => void;
  agentName: string;
  setAgentName: (name: string) => void;
  handleSaveAgent: () => void;
}

export function AgentPreview({
  data,
  selectedProfile,
  selectedSkills,
  selectedLayers,
  selectedProvider,
  removeSkill,
  removeLayer,
  agentName,
  setAgentName,
  handleSaveAgent,
}: AgentPreviewProps) {
  
  const selectedProfileData = data?.agentProfiles.find(p => p.id === selectedProfile);

  return (
    <section className="flex-1 md:pl-10 flex flex-col">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Agent Canvas</h2>
        <p className="text-gray-500 mt-1">Preview and save your fully assembled agent.</p>
      </div>

      <div className="bg-gray-50/50 border border-gray-200 p-8 rounded-3xl shadow-sm flex flex-col gap-8 flex-1">
        
        {/* Profile Card */}
        <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg overflow-hidden flex flex-col min-h-[140px] justify-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-10 -mt-20 pointer-events-none"></div>
          {selectedProfileData ? (
            <div className="relative z-10">
              <div className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2 border border-blue-400/30 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
                Primary Directive
              </div>
              <h3 className="text-2xl font-extrabold mb-2">{selectedProfileData.name}</h3>
              <p className="text-blue-100 font-medium max-w-lg leading-relaxed">{selectedProfileData.description}</p>
            </div>
          ) : (
            <div className="relative z-10 text-center">
              <p className="text-blue-200/80 font-medium text-lg">Select a Base Profile from the Arsenal</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {/* Droppable Skills Zone */}
          <DroppableZone id="droppable-skills" title="Skills" icon={<Wrench size={22} />}>
            {selectedSkills.length === 0 ? (
              <p className="text-gray-400 text-sm italic text-center py-6">Drag skills here...</p>
            ) : (
              selectedSkills.map(skillId => {
                const skill = data?.skills.find(s => s.id === skillId);
                if (!skill) return null;
                return (
                  <div key={skillId} className="group flex justify-between items-center bg-white p-3 rounded-xl shadow-sm border border-gray-100 hover:border-gray-200 transition-colors">
                    <div>
                      <span className="text-gray-800 font-bold block">{skill.name}</span>
                      <span className="text-xs text-gray-400 uppercase tracking-widest">{skill.category}</span>
                    </div>
                    <button
                      onClick={() => removeSkill(skillId)}
                      className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                      title="Remove Skill"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                  </div>
                );
              })
            )}
          </DroppableZone>

          {/* Droppable Layers Zone */}
          <DroppableZone id="droppable-layers" title="Personality Layers" icon={<Layers size={22} />}>
            {selectedLayers.length === 0 ? (
              <p className="text-gray-400 text-sm italic text-center py-6">Drag layers here...</p>
            ) : (
              selectedLayers.map(layerId => {
                const layer = data?.layers.find(l => l.id === layerId);
                if (!layer) return null;
                return (
                  <div key={layerId} className="group flex justify-between items-center bg-white p-3 rounded-xl shadow-sm border border-gray-100 hover:border-gray-200 transition-colors">
                    <div>
                      <span className="text-gray-800 font-bold block">{layer.name}</span>
                      <span className="text-xs text-purple-400 font-medium">{layer.type}</span>
                    </div>
                    <button
                      onClick={() => removeLayer(layerId)}
                      className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                      title="Remove Layer"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                    </button>
                  </div>
                );
              })
            )}
          </DroppableZone>
        </div>

        {/* Selected Provider */}
        <div>
           <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-3">Powered By</h3>
           {selectedProvider ? (
             <p className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-xl font-bold border border-orange-200 shadow-sm">
               {selectedProvider}
             </p>
           ) : (
             <p className="text-gray-400 italic text-sm">No provider selected.</p>
           )}
        </div>

        {/* Save Area */}
        <div className="mt-auto pt-8 border-t border-gray-200">
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
            <input
              type="text"
              placeholder="Name your agent..."
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="flex-1 w-full bg-gray-50 p-4 border border-transparent hover:border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all font-medium text-gray-800 placeholder-gray-400 text-lg"
            />
            <button
              onClick={handleSaveAgent}
              className="w-full md:w-auto px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Mint Agent
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
