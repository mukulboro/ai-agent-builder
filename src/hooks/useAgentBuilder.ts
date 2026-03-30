import { useState, useEffect, useCallback } from 'react'
import type { AgentData, AgentConfig, SavedAgent } from '../types/agent'

const INITIAL_CONFIG: AgentConfig = {
  name: '',
  profileId: '',
  skillIds: [],
  layerIds: [],
  provider: '',
  missionStatement: '',
}

export function useAgentBuilder() {
  const [data, setData] = useState<AgentData | null>(null)
  
  // Helper to persist asynchronously
  const persistAgents = useCallback((agents: SavedAgent[]) => {
    const saveToStorage = () => localStorage.setItem('savedAgents', JSON.stringify(agents));
    if ('requestIdleCallback' in window) {
      requestIdleCallback(saveToStorage);
    } else {
      setTimeout(saveToStorage, 0);
    }
  }, []);
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const [config, setConfig] = useState<AgentConfig>(INITIAL_CONFIG)
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)

  // Fetch initial data
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        const response = await fetch('/data.json')
        if (!response.ok) throw new Error('Failed to fetch configuration data')
        const jsonData: AgentData = await response.json()
        setData(jsonData)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Load saved agents
  useEffect(() => {
    const saved = localStorage.getItem('savedAgents')
    if (saved) {
      try {
        setSavedAgents(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to parse saved agents', e)
      }
    }
  }, [])

  // Update logic
  const updateConfig = useCallback((updates: Partial<AgentConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }))
  }, [])

  const toggleSkill = useCallback((skillId: string) => {
    setConfig(prev => ({
      ...prev,
      skillIds: prev.skillIds.includes(skillId)
        ? prev.skillIds.filter(id => id !== skillId)
        : [...prev.skillIds, skillId]
    }))
  }, [])

  const toggleLayer = useCallback((layerId: string) => {
    setConfig(prev => ({
      ...prev,
      layerIds: prev.layerIds.includes(layerId)
        ? prev.layerIds.filter(id => id !== layerId)
        : [...prev.layerIds, layerId]
    }))
  }, [])

  const saveAgent = useCallback(() => {
    const trimmedName = config.name.trim();
    if (!trimmedName || trimmedName.length > 60) {
      alert(trimmedName ? 'Agent name cannot exceed 60 characters.' : 'Please enter a name for your agent.');
      return false
    }
    
    let updated;

    if (editingId) {
      updated = savedAgents.map(agent => 
        agent.id === editingId 
          ? { ...agent, ...config } 
          : agent
      );
    } else {
      const newAgent: SavedAgent = {
        ...config,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }
      updated = [...savedAgents, newAgent]
    }
    
    setSavedAgents(updated)
    persistAgents(updated)
    setEditingId(null)
    return true
  }, [config, savedAgents, editingId, persistAgents])

  const deleteAgent = useCallback((id: string) => {
    const updated = savedAgents.filter(a => a.id !== id)
    setSavedAgents(updated)
    persistAgents(updated)
  }, [savedAgents, persistAgents])

  const loadAgent = useCallback((agent: SavedAgent) => {
    const { id, createdAt, ...rest } = agent
    setConfig(rest)
    setEditingId(id)
  }, [])

  return {
    data,
    loading,
    error,
    config,
    savedAgents,
    updateConfig,
    toggleSkill,
    toggleLayer,
    saveAgent,
    deleteAgent,
    loadAgent,
    resetConfig: () => {
      setConfig(INITIAL_CONFIG)
      setEditingId(null)
    }
  }
}
