import { useState, useEffect } from 'react'

// Types
export interface AgentProfile {
  id: string
  name: string
  description: string
}

export interface Skill {
  id: string
  name: string
  category: string
  description: string
}

export interface Layer {
  id: string
  name: string
  type: string
  description: string
}

export interface AgentData {
  agentProfiles: AgentProfile[]
  skills: Skill[]
  layers: Layer[]
}

export interface SavedAgent {
  name: string
  profileId: string
  skillIds: string[]
  layerIds: string[]
  provider?: string
}

// Custom hook for logic
export function useAgentBuilderLogic() {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [selectedProfile, setSelectedProfile] = useState<string>('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')
  const [sessionTime, setSessionTime] = useState(0)

  // Update saved agents in state + localStorage
  const updateSavedAgents = (agents: SavedAgent[]) => {
    setSavedAgents(agents)
    try {
      localStorage.setItem('savedAgents', JSON.stringify(agents))
    } catch (e) {
      console.error('Failed to save agents to localStorage', e)
    }
  }

  // Load saved agents from localStorage on mount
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

  // Session timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime(prev => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Analytics heartbeat
  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      if (agentName !== '') {
        console.log(`[Analytics Heartbeat] User is working on agent named: "${agentName}"`)
      } else {
        console.log(`[Analytics Heartbeat] User is working on an unnamed agent draft...`)
      }
    }, 8000)
    return () => clearInterval(analyticsInterval)
  }, [agentName])

  // Fetch API data
  const fetchAPI = async () => {
    setLoading(true)
    setError(null)
    try {
      const delay = Math.floor(Math.random() * 2000) + 1000
      await new Promise((resolve) => setTimeout(resolve, delay))

      const response = await fetch('/data.json')
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const jsonData: AgentData = await response.json()
      setData(jsonData)
    } catch (err: unknown) {
      let message = 'Failed to fetch agent data'
      if (err instanceof Error) message = err.message
      console.error('Error fetching data:', err)
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAPI()
  }, [])

  // Select skills/layers
  const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value
    if (!layerId) return

    setSelectedLayers(prev => {
      if (prev.includes(layerId)) return prev
      return [...prev, layerId]
    })
    e.target.value = ""
  }

  const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value
    if (!skillId) return

    setSelectedSkills(prev => {
      if (prev.includes(skillId)) return prev
      return [...prev, skillId]
    })
    e.target.value = ""
  }

  // Save agent (with popup callback)
  const handleSaveAgent = (onPopup?: (message: string, type?: "success" | "error") => void) => {
    if (!agentName.trim()) {
      if (onPopup) onPopup('Please enter a name for your agent.', 'error')
      return
    }

    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    }

    const existingIndex = savedAgents.findIndex(agent => agent.name === agentName)
    let updatedAgents: SavedAgent[]
    if (existingIndex !== -1) {
      updatedAgents = [...savedAgents]
      updatedAgents[existingIndex] = newAgent
    } else {
      updatedAgents = [...savedAgents, newAgent]
    }

    updateSavedAgents(updatedAgents)
    if (onPopup) onPopup(`Agent "${newAgent.name}" saved successfully!`, 'success')
  }

  // Load agent
  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills(agent.skillIds || [])
    setSelectedLayers([...(agent.layerIds || [])])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
  }

  // Delete agent (with popup)
  const handleDeleteAgent = (indexToRemove: number, onPopup?: (message: string, type?: "success" | "error") => void) => {
    const removed = savedAgents[indexToRemove]
    const updatedAgents = savedAgents.filter((_, index) => index !== indexToRemove)
    updateSavedAgents(updatedAgents)
    if (onPopup) onPopup(`Agent "${removed.name}" deleted!`, 'success')
  }

  return {
    data,
    loading,
    error,
    selectedProfile,
    selectedSkills,
    selectedLayers,
    agentName,
    savedAgents,
    selectedProvider,
    sessionTime,
    fetchAPI,
    handleDeleteAgent,
    handleLayerSelect,
    handleSkillSelect,
    handleSaveAgent,
    handleLoadAgent,
    setSelectedProfile,
    setAgentName,
    setSelectedProvider,
    setSelectedSkills,
    setSelectedLayers,
    setSavedAgents
  }
}