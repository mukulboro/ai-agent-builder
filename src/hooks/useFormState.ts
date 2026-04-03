import { useState } from 'react';

export function useFormState() {
  const [selectedProfile, setSelectedProfile] = useState<string>('');
  const [agentName, setAgentName] = useState('');
  const [description, setDescription] = useState('');
  const [tone, setTone] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const [editingConnectionId, setEditingConnectionId] = useState<string | null>(null);

  const resetForm = () => {
    setAgentName('');
    setSelectedProfile('');
    setDescription('');
    setTone('');
    setSelectedProvider('');
    setIsActive(true);
  };

  return {
    selectedProfile, setSelectedProfile,
    agentName, setAgentName,
    description, setDescription,
    tone, setTone,
    isActive, setIsActive,
    selectedProvider, setSelectedProvider,
    editingConnectionId, setEditingConnectionId,
    resetForm
  };
}
