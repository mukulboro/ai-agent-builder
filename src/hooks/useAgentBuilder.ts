import { useState, useCallback } from 'react';

export function useAgentBuilder() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);

  const addSkill = useCallback((id: string) => {
    setSelectedSkills((prev) => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  }, []);

  const addLayer = useCallback((id: string) => {
    setSelectedLayers((prev) => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
  }, []);

  const removeSkill = useCallback((id: string) => setSelectedSkills(prev => prev.filter(s => s !== id)), []);
  const removeLayer = useCallback((id: string) => setSelectedLayers(prev => prev.filter(l => l !== id)), []);

  const clearCanvas = useCallback(() => {
    setSelectedSkills([]);
    setSelectedLayers([]);
  }, []);

  return { 
    selectedSkills, setSelectedSkills, 
    selectedLayers, setSelectedLayers, 
    addSkill, addLayer, removeSkill, removeLayer, clearCanvas 
  };
}
