import { useState, useEffect, useCallback, useRef } from 'react';
import type { AgentData, SavedAgent, ToastMessage } from './types';
import { Toast } from './components/Toast';
import { Header } from './components/Header';
import { ConfigurationPanel } from './components/ConfigurationPanel';
import { AgentPreview } from './components/AgentPreview';
import { SavedAgents } from './components/SavedAgents';

function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);

  const [agentName, setAgentName] = useState('');
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<string>('');

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [sessionTime, setSessionTime] = useState(0);
  const fetchInProgress = useRef(false);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('savedAgents');
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved agents', e);
      }
    }
  }, []);

  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      if (agentName !== '') {
        console.log(`[Analytics Heartbeat] User is working on agent named: "${agentName}"`);
      } else {
        console.log(`[Analytics Heartbeat] User is working on an unnamed agent draft...`);
      }
    }, 8000);

    return () => clearInterval(analyticsInterval);
  }, [agentName]);

  const fetchAPI = useCallback(async () => {
    if (fetchInProgress.current) return;

    fetchInProgress.current = true;
    setLoading(true);
    setError(null);
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      const response = await fetch('/data.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData: AgentData = await response.json();
      setData(jsonData);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to fetch agent data';
      console.error('Error fetching data:', err);
      setError(message);
    } finally {
      setLoading(false);
      fetchInProgress.current = false;
    }
  }, []);

  useEffect(() => {
    fetchAPI();
  }, [fetchAPI]);

  const handleProfileChange = useCallback((profileId: string) => {
    setSelectedProfile(profileId);
  }, []);

  const handleLayerSelect = useCallback((layerId: string) => {
    setSelectedLayers((prev) => {
      if (prev.includes(layerId)) return prev;
      return [...prev, layerId];
    });
  }, []);

  const handleSkillSelect = useCallback((skillId: string) => {
    setSelectedSkills((prev) => {
      if (prev.includes(skillId)) return prev;
      return [...prev, skillId];
    });
  }, []);

  const handleProviderChange = useCallback((provider: string) => {
    setSelectedProvider(provider);
  }, []);

  const handleRemoveSkill = useCallback((skillId: string) => {
    setSelectedSkills((prev) => prev.filter((id) => id !== skillId));
  }, []);

  const handleRemoveLayer = useCallback((layerId: string) => {
    setSelectedLayers((prev) => prev.filter((id) => id !== layerId));
  }, []);

  const handleSaveAgent = useCallback(() => {
    if (!agentName.trim()) {
      showToast('Please enter a name for your agent.', 'error');
      return;
    }

    const newAgent: SavedAgent = {
      id: crypto.randomUUID(),
      name: agentName,
      profileId: selectedProfile,
      skillIds: [...selectedSkills],
      layerIds: [...selectedLayers],
      provider: selectedProvider,
    };

    setSavedAgents((prev) => {
      const updated = [...prev, newAgent];
      localStorage.setItem('savedAgents', JSON.stringify(updated));
      return updated;
    });
    setAgentName('');
    showToast(`Agent "${newAgent.name}" saved successfully!`, 'success');
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider, showToast]);

  const handleLoadAgent = useCallback((agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '');
    setSelectedSkills([...(agent.skillIds || [])]);
    setSelectedLayers([...(agent.layerIds || [])]);
    setAgentName(agent.name);
    setSelectedProvider(agent.provider || '');
  }, []);

  const handleDeleteAgent = useCallback((idToRemove: string) => {
    setSavedAgents((prev) => {
      const updated = prev.filter((agent) => agent.id !== idToRemove);
      localStorage.setItem('savedAgents', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleClearAll = useCallback(() => {
    setSavedAgents([]);
    localStorage.removeItem('savedAgents');
    showToast('All saved agents cleared.', 'info');
  }, [showToast]);

  return (
    <div className="flex min-h-screen flex-col bg-white p-4 font-sans">
      <Toast toast={toast} />
      <Header onReload={fetchAPI} loading={loading} sessionTime={sessionTime} />

      <main className="flex flex-1 flex-col gap-8">
        <div className="flex flex-row gap-8">
          <ConfigurationPanel
            data={data}
            loading={loading}
            error={error}
            selectedProfile={selectedProfile}
            selectedProvider={selectedProvider}
            onProfileChange={handleProfileChange}
            onSkillSelect={handleSkillSelect}
            onLayerSelect={handleLayerSelect}
            onProviderChange={handleProviderChange}
          />

          <AgentPreview
            data={data}
            selectedProfile={selectedProfile}
            selectedSkills={selectedSkills}
            selectedLayers={selectedLayers}
            selectedProvider={selectedProvider}
            agentName={agentName}
            onRemoveSkill={handleRemoveSkill}
            onRemoveLayer={handleRemoveLayer}
            onAgentNameChange={setAgentName}
            onSave={handleSaveAgent}
          />
        </div>

        <SavedAgents
          agents={savedAgents}
          data={data}
          onLoad={handleLoadAgent}
          onDelete={handleDeleteAgent}
          onClearAll={handleClearAll}
        />
      </main>
    </div>
  );
}

export default App;
