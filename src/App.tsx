import { useState, useEffect } from 'react';
import { useAgentData } from './hooks/useAgentData';
import { Header } from './components/Header';
import { ConfigurationPanel } from './components/ConfigurationPanel';
import { AgentPreview } from './components/AgentPreview';
import { SavedAgentsList, type SavedAgent } from './components/SavedAgentsList';
import { DndContext, type DragEndEvent, DragOverlay, useSensor, useSensors, PointerSensor } from '@dnd-kit/core';

function App() {
  const { data, loading, error, refetch } = useAgentData();

  // Selection states
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string>('');

  // Saving states
  const [agentName, setAgentName] = useState('');
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);
  
  // Drag and Drop State
  const [activeDragItem, setActiveDragItem] = useState<{ id: string; type: string; name: string; description?: string } | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const removeSkill = (idToRemove: string) => {
    setSelectedSkills(selectedSkills.filter((id) => id !== idToRemove));
  };

  const removeLayer = (idToRemove: string) => {
    setSelectedLayers(selectedLayers.filter((id) => id !== idToRemove));
  };

  const handleDragStart = (event: any) => {
    const { active } = event;
    const itemData = active.data.current;
    if (itemData) {
      setActiveDragItem({
        id: String(active.id),
        type: itemData.type,
        name: itemData.name,
        description: itemData.description
      });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragItem(null);
    
    if (!over) return;
    
    const itemType = active.data.current?.type;
    const itemId = String(active.id);
    const dropZone = over.id;

    if (itemType === 'skill' && dropZone === 'droppable-skills') {
      if (!selectedSkills.includes(itemId)) {
        setSelectedSkills([...selectedSkills, itemId]);
      }
    } else if (itemType === 'layer' && dropZone === 'droppable-layers') {
      if (!selectedLayers.includes(itemId)) {
        setSelectedLayers([...selectedLayers, itemId]);
      }
    }
  };

  useEffect(() => {
    // Load saved agents from local storage on component mount
    const saved = localStorage.getItem('savedAgents');
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved agents', e);
      }
    }
  }, []);

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      alert('Please enter a name for your agent.');
      return;
    }

    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    };

    const updatedAgents = [...savedAgents, newAgent];
    setSavedAgents(updatedAgents);
    localStorage.setItem('savedAgents', JSON.stringify(updatedAgents));
    setAgentName('');
    alert(`Agent "${newAgent.name}" saved successfully!`);
  };

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '');
    setSelectedSkills(agent.skillIds || []);
    setSelectedLayers([...(agent.layerIds || [])]);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || '');
  };

  const handleDeleteAgent = (indexToRemove: number) => {
    const updatedAgents = savedAgents.filter((_, index) => index !== indexToRemove);
    setSavedAgents(updatedAgents);
    localStorage.setItem('savedAgents', JSON.stringify(updatedAgents));
  };

  return (
    <div className="flex flex-col min-h-screen p-4 md:p-8 bg-gray-50 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto w-full bg-white shadow-xl shadow-blue-900/5 rounded-3xl p-6 md:p-10 border border-gray-100">
        <Header loading={loading} onReload={refetch} />

        <DndContext 
          sensors={sensors}
          onDragStart={handleDragStart} 
          onDragEnd={handleDragEnd}
        >
          <main className="flex flex-col flex-1">
            <div className="flex flex-col md:flex-row gap-8">
              <ConfigurationPanel
                data={data}
                loading={loading}
                error={error}
                selectedProfile={selectedProfile}
                setSelectedProfile={setSelectedProfile}
                selectedSkills={selectedSkills}
                selectedLayers={selectedLayers}
                selectedProvider={selectedProvider}
                setSelectedProvider={setSelectedProvider}
              />

              <AgentPreview
                data={data}
                selectedProfile={selectedProfile}
                selectedSkills={selectedSkills}
                selectedLayers={selectedLayers}
                selectedProvider={selectedProvider}
                removeSkill={removeSkill}
                removeLayer={removeLayer}
                agentName={agentName}
                setAgentName={setAgentName}
                handleSaveAgent={handleSaveAgent}
              />
            </div>

            <SavedAgentsList
              data={data}
              savedAgents={savedAgents}
              setSavedAgents={setSavedAgents}
              handleLoadAgent={handleLoadAgent}
              handleDeleteAgent={handleDeleteAgent}
            />
          </main>
          
          <DragOverlay>
            {activeDragItem ? (
              <div className="bg-white border-2 border-blue-500 rounded-xl p-4 shadow-xl opacity-90 scale-105 pointer-events-none rotate-2">
                <h4 className="font-bold text-gray-800">{activeDragItem.name}</h4>
                {activeDragItem.description && <p className="text-xs text-gray-500 mt-1">{activeDragItem.description}</p>}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
}

export default App;
