import { useState, useEffect, useCallback } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import type { AgentData, SavedAgent } from './types'
import { Header } from './components/Header'
import { ConfigurationPanel } from './components/ConfigurationPanel'
import { PreviewPanel } from './components/PreviewPanel'
import { SavedAgentsPanel } from './components/SavedAgentsPanel'

function App() {
  const [data, setData] = useState<AgentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Selection states
  const [selectedProfile, setSelectedProfile] = useState<string>('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])

  // Saving states
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')

  const [sessionTime, setSessionTime] = useState(0)

  // Fetch API data
  const fetchAPI = useCallback(async () => {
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
    } catch (err: any) {
      console.error('Error fetching data:', err)
      setError(err.message || 'Failed to fetch agent data')
    } finally {
      setLoading(false)
    }
  }, [])

  // Session timer
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Load saved agents from localStorage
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

  // Fetch data on component mount
  useEffect(() => {
    fetchAPI()
  }, [fetchAPI])

  // Handlers
  const handleProfileChange = (profileId: string) => {
    setSelectedProfile(profileId)
  }

  const handleSkillSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const skillId = e.target.value
    if (skillId && !selectedSkills.includes(skillId)) {
      setSelectedSkills([...selectedSkills, skillId])
    } else if (selectedSkills.includes(skillId)) {
      toast.error('This skill is already added')
    }
    e.target.value = ""
  }

  const handleLayerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const layerId = e.target.value
    if (layerId && !selectedLayers.includes(layerId)) {
      setSelectedLayers([...selectedLayers, layerId])
    } else if (selectedLayers.includes(layerId)) {
      toast.error('This layer is already added')
    }
    e.target.value = ""
  }

  const handleSkillRemove = (skillId: string) => {
    setSelectedSkills(selectedSkills.filter((id) => id !== skillId))
  }

  const handleLayerRemove = (layerId: string) => {
    setSelectedLayers(selectedLayers.filter((id) => id !== layerId))
  }

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      toast.error('Please enter a name for your agent')
      return
    }

    if (!selectedProfile) {
      toast.error('Please select a profile for your agent')
      return
    }

    // Check for duplicate agent names
    if (savedAgents.some((agent) => agent.name.toLowerCase() === agentName.toLowerCase())) {
      toast.error(`An agent named "${agentName}" already exists`)
      return
    }

    const newAgent: SavedAgent = {
      name: agentName,
      profileId: selectedProfile,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      provider: selectedProvider,
    }

    const updatedAgents = [...savedAgents, newAgent]
    setSavedAgents(updatedAgents)
    localStorage.setItem('savedAgents', JSON.stringify(updatedAgents))
    
    // Reset form after successful save
    setAgentName('')
    setSelectedProfile('')
    setSelectedSkills([])
    setSelectedLayers([])
    setSelectedProvider('')
    
    toast.success(`Agent "${newAgent.name}" saved successfully!`)
  }

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills(agent.skillIds || [])
    setSelectedLayers([...(agent.layerIds || [])])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
  }

  const handleDeleteAgent = (indexToRemove: number) => {
    const updatedAgents = savedAgents.filter((_, index) => index !== indexToRemove)
    setSavedAgents(updatedAgents)
    localStorage.setItem('savedAgents', JSON.stringify(updatedAgents))
  }

  const handleClearAll = () => {
      setSavedAgents([])
      localStorage.removeItem('savedAgents')
  }

  return (
    <div className="flex flex-col min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <Toaster position="top-right" />

      <div className="px-4 py-6 border-b border-gray-200 bg-white shadow-sm">
        <Header loading={loading} sessionTime={sessionTime} onReload={fetchAPI} />
      </div>

      <main className="flex-1 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Main Configuration Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <ConfigurationPanel
              loading={loading}
              error={error}
              data={data}
              selectedProfile={selectedProfile}
              selectedProvider={selectedProvider}
              selectedSkills={selectedSkills}
              selectedLayers={selectedLayers}
              onProfileChange={handleProfileChange}
              onSkillSelect={handleSkillSelect}
              onLayerSelect={handleLayerSelect}
              onProviderChange={setSelectedProvider}
              onSkillRemove={handleSkillRemove}
              onLayerRemove={handleLayerRemove}
            />

            <PreviewPanel
              data={data}
              selectedProfile={selectedProfile}
              selectedSkills={selectedSkills}
              selectedLayers={selectedLayers}
              selectedProvider={selectedProvider}
              agentName={agentName}
              onAgentNameChange={setAgentName}
              onSkillRemove={handleSkillRemove}
              onLayerRemove={handleLayerRemove}
              onSave={handleSaveAgent}
            />
          </div>

          {/* Saved Agents Section */}
          <SavedAgentsPanel
            savedAgents={savedAgents}
            data={data}
            onLoad={handleLoadAgent}
            onDelete={handleDeleteAgent}
            onClearAll={handleClearAll}
          />
        </div>
      </main>

      <footer className="border-t border-gray-200 bg-white px-4 py-6 text-center text-sm text-gray-600">
        <p>AI Agent Builder • v1.0</p>
      </footer>
    </div>
  )
}

export default App
