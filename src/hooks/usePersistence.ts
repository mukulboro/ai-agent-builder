import { useState, useEffect, useCallback } from 'react';
import type { SavedAgent } from '../types';
import { agentService } from '../services/agentService';

interface PersistenceProps {
  agentName: string;
  selectedProfile: string;
  selectedSkills: string[];
  selectedLayers: string[];
  selectedProvider: string;
  description: string;
  tone: string;
  isActive: boolean;
  onSetNotification: (notif: {message: string, type: 'success' | 'info' | 'error'}) => void;
  onResetForm: () => void;
}

export function usePersistence({
  agentName, selectedProfile, selectedSkills, selectedLayers, 
  selectedProvider, description, tone, isActive,
  onSetNotification, onResetForm
}: PersistenceProps) {
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showClearAllModal, setShowClearAllModal] = useState(false);

  useEffect(() => {
    const loadAgents = async () => {
      const stored = await agentService.getSavedAgents();
      setSavedAgents(stored);
    };
    loadAgents();
  }, []);

  useEffect(() => {
    if (savedAgents.length > 0 || localStorage.getItem('savedAgents')) {
      agentService.saveAgents(savedAgents);
    }
  }, [savedAgents]);

  const handleSaveAgent = useCallback(() => {
    if (!agentName.trim()) {
      onSetNotification({ message: 'Error: Please enter an agent name before saving.', type: 'error' });
      return;
    }

    const newAgent: SavedAgent = {
      id: agentService.generateAgentId(),
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
      description,
      tone,
      isActive,
      createdAt: new Date().toISOString()
    };
    
    setSavedAgents(prev => [newAgent, ...prev]);
    onSetNotification({ message: `Agent "${newAgent.name}" saved to gallery.`, type: 'success' });
    onResetForm();
  }, [agentName, selectedProfile, selectedSkills, selectedLayers, selectedProvider, description, tone, isActive, onSetNotification, onResetForm]);

  const confirmDelete = useCallback(() => {
    if (confirmDeleteId !== null) {
      setSavedAgents(prev => prev.filter(a => a.id !== confirmDeleteId));
      setConfirmDeleteId(null);
      onSetNotification({ message: 'Agent deleted from library successfully.', type: 'info' });
    }
  }, [confirmDeleteId, onSetNotification]);

  const confirmClearAll = useCallback(() => {
    setSavedAgents([]);
    setShowClearAllModal(false);
    onSetNotification({ message: 'All saved agents cleared.', type: 'info' });
  }, [onSetNotification]);

  return {
    savedAgents,
    confirmDeleteId, setConfirmDeleteId,
    showClearAllModal, setShowClearAllModal,
    handleSaveAgent,
    confirmDelete,
    confirmClearAll
  };
}
