import { useEffect, useRef, useState, useCallback } from 'react';
import type { SavedAgent, AIProvider } from '../types';
import { toast } from 'sonner';
import { useAgentData } from './useAgentData';
import { usePersistentState } from './usePersistentState';
import { agentConfigSchema } from '../types/schema';
import type { AgentConfig } from '../types/schema';

export const useAgentBuilder = () => {
  // 1. Declarative data fetching via React Query
  const { data, isLoading: loading, error: queryError } = useAgentData();
  const error = queryError instanceof Error ? queryError.message : null;

  // 2. Persistent Selection state (Zero useEffect)
  const [selectedProfile, setSelectedProfile] = usePersistentState<string>(
    'ai_builder_profile',
    ''
  );
  const [selectedSkills, setSelectedSkills] = usePersistentState<string[]>(
    'ai_builder_skills',
    []
  );
  const [selectedLayers, setSelectedLayers] = usePersistentState<string[]>(
    'ai_builder_layers',
    []
  );
  const [agentName, setAgentName] = usePersistentState<string>(
    'ai_builder_name',
    ''
  );
  const [selectedProvider, setSelectedProvider] =
    usePersistentState<AIProvider>('ai_builder_provider', '');
  const [savedAgents, setSavedAgents] = usePersistentState<SavedAgent[]>(
    'ai_agents',
    []
  );

  // 3. Transient ephemeral state
  const [sessionTime, setSessionTime] = useState(0);

  // Sync ref for analytics heartbeat (to avoid stale closures)
  const agentNameRef = useRef(agentName);
  agentNameRef.current = agentName;

  // Analytics heartbeat (The only essential side-effect)
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime(prev => prev + 1);
      if (agentNameRef.current) {
        console.log(
          `[Analytics] Heartbeat for Agent: ${agentNameRef.current} at ${new Date().toISOString()}`
        );
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleProfileSelect = useCallback(
    (id: string) => {
      setSelectedProfile(id);
      toast.success('Agent profile updated');
    },
    [setSelectedProfile]
  );

  const handleSkillAdd = useCallback(
    (skillId: string) => {
      setSelectedSkills(prev => {
        if (prev.includes(skillId)) return prev;
        toast.success('Skill added to agent');
        return [...prev, skillId];
      });
    },
    [setSelectedSkills]
  );

  const handleSkillRemove = useCallback(
    (skillId: string) => {
      setSelectedSkills(prev => prev.filter(id => id !== skillId));
    },
    [setSelectedSkills]
  );

  const handleLayerAdd = useCallback(
    (layerId: string) => {
      setSelectedLayers(prev => {
        if (prev.includes(layerId)) return prev;
        toast.success('Personality layer active');
        return [...prev, layerId];
      });
    },
    [setSelectedLayers]
  );

  const handleLayerRemove = useCallback(
    (layerId: string) => {
      setSelectedLayers(prev => prev.filter(id => id !== layerId));
    },
    [setSelectedLayers]
  );

  const handleSaveAgent = useCallback(() => {
    const config: AgentConfig = {
      name: agentName.trim(),
      profileId: selectedProfile,
      provider: selectedProvider,
      skillIds: selectedSkills,
      layerIds: selectedLayers
    };

    const result = agentConfigSchema.safeParse(config);

    if (!result.success) {
      result.error.issues.forEach(issue => {
        toast.error(issue.message, {
          description: 'High-performance configuration requires all parameters.'
        });
      });
      return;
    }

    const { data: validatedConfig } = result;

    const newAgent: SavedAgent = {
      ...validatedConfig,
      provider: validatedConfig.provider as AIProvider,
      createdAt: new Date().toISOString()
    };

    setSavedAgents(prev => [...prev, newAgent]);
    toast.success('Agent configuration saved to vault', {
      description: `Deployed ${validatedConfig.name} successfully.`
    });

    // Reset state to initial empty values
    setAgentName('');
    setSelectedProfile('');
    setSelectedSkills([]);
    setSelectedLayers([]);
    setSelectedProvider('');

    // Scroll down to the saved agents section to view the newly deployed agent
    setTimeout(() => {
      document
        .getElementById('saved-agents-section')
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [
    agentName,
    selectedProfile,
    selectedProvider,
    selectedSkills,
    selectedLayers,
    setAgentName,
    setSelectedProfile,
    setSelectedSkills,
    setSelectedLayers,
    setSelectedProvider,
    setSavedAgents
  ]);

  const handleLoadAgent = useCallback(
    (agent: SavedAgent) => {
      setAgentName(agent.name);
      setSelectedProfile(agent.profileId);
      setSelectedSkills(agent.skillIds);
      setSelectedLayers(agent.layerIds);
      setSelectedProvider(agent.provider || '');
      toast.info(`Loaded config: ${agent.name}`);
    },
    [
      setAgentName,
      setSelectedProfile,
      setSelectedSkills,
      setSelectedLayers,
      setSelectedProvider
    ]
  );

  const handleDeleteAgent = useCallback(
    (index: number) => {
      setSavedAgents(prev => prev.filter((_, i) => i !== index));
      toast.success('Agent removed from vault');
    },
    [setSavedAgents]
  );

  const handleClearAll = useCallback(() => {
    setSavedAgents([]);
    toast.success('All deployed agents deleted');
  }, [setSavedAgents]);

  return {
    data: data || null,
    loading,
    error,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    agentName,
    selectedProvider,
    savedAgents,
    sessionTime,
    setAgentName,
    setSelectedProvider,
    handleProfileSelect,
    handleSkillAdd,
    handleSkillRemove,
    handleLayerAdd,
    handleLayerRemove,
    handleSaveAgent,
    handleLoadAgent,
    handleDeleteAgent,
    handleClearAll
  };
};
