import { useState, useEffect, useRef } from 'react'
import { useAgentData } from './hooks/useAgentData'
import { SessionTimer } from './components/SessionTimer'
import { ConfigPanel } from './components/ConfigPanel'
import { AgentPreview } from './components/AgentPreview'
import { SavedAgentsList } from './components/SavedAgentsList'
import { STORAGE_KEYS } from './constants'
import type { SavedAgent } from './types'


function App() {
  const { data, loading, error, fetchAPI } = useAgentData()

  // Selection states
  const [selectedProfile, setSelectedProfile] = useState<string>('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>([])
  const [selectedProvider, setSelectedProvider] = useState<string>('')

  // Saving states
  const [agentName, setAgentName] = useState('')
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([])

  useEffect(() => {
    setSavedAgents((JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED_AGENTS) || '[]')))
  }, [])

  // Analytics heartbeat — single stable interval, reads latest name via ref.
  // Avoids tearing down / recreating the interval on every keystroke.
  const agentNameRef = useRef(agentName)
  agentNameRef.current = agentName

  useEffect(() => {
    const analyticsInterval = setInterval(() => {
      const name = agentNameRef.current
      if (name !== '') {
        console.log(`[Analytics Heartbeat] User is working on agent named: "${name}"`)
      } else {
        console.log(`[Analytics Heartbeat] User is working on an unnamed agent draft...`)
      }
    }, 8000)

    return () => clearInterval(analyticsInterval)
  }, [])

  // ── Selection handlers ──────────────────────────────────────────────
  // Bug 4 fix: removed fetchAPI() calls — catalog data is static.
  // Bug 1 fix: layer handler now uses spread (was mutating with .push).
  // Dropdown reset is handled inside ConfigPanel via controlled state.

  const handleSkillAdd = (skillId: string) => {
    setSelectedSkills((prev) => prev.includes(skillId) ? prev : [...prev, skillId])
  }

  const handleLayerAdd = (layerId: string) => {
    setSelectedLayers((prev) => prev.includes(layerId) ? prev : [...prev, layerId])
  }

  // ── Save / Load / Delete handlers ───────────────────────────────────

  const handleSaveAgent = () => {
    if (!agentName.trim()) {
      alert('Please enter a name for your agent.')
      return
    }

    const newAgent: SavedAgent = {
      id: crypto.randomUUID(),
      name: agentName,
      profileId: selectedProfile,
      skillIds: [...selectedSkills],
      layerIds: [...selectedLayers],
      provider: selectedProvider,
    }

    const updatedAgents = [...savedAgents, newAgent]
    setSavedAgents(updatedAgents)
    localStorage.setItem(STORAGE_KEYS.SAVED_AGENTS, JSON.stringify(updatedAgents))

    // Reset entire form for a fresh agent build
    setAgentName('')
    setSelectedProfile('')
    setSelectedSkills([])
    setSelectedLayers([])
    setSelectedProvider('')

    alert(`Agent "${newAgent.name}" saved successfully!`)
  }

  const handleLoadAgent = (agent: SavedAgent) => {
    setSelectedProfile(agent.profileId || '')
    setSelectedSkills(agent.skillIds || [])
    setSelectedLayers([...(agent.layerIds || [])])
    setAgentName(agent.name)
    setSelectedProvider(agent.provider || '')
  }

  const handleDeleteAgent = (agentId: string) => {
    setSavedAgents((prev) => {
      const updatedAgents = prev.filter((agent) => agent.id !== agentId)
      localStorage.setItem(STORAGE_KEYS.SAVED_AGENTS, JSON.stringify(updatedAgents))
      return updatedAgents
    })
  }

  const handleClearAll = () => {
    setSavedAgents([])
    localStorage.removeItem(STORAGE_KEYS.SAVED_AGENTS)
  }

  // ── Render ──────────────────────────────────────────────────────────

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '1rem', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1>AI Agent Builder</h1>
        <p>Design your custom AI personality and capability set.</p>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button onClick={fetchAPI} disabled={loading}>
            {loading ? 'Fetching Configuration...' : 'Reload Configuration Data'}
          </button>
          <SessionTimer />
        </div>
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1 }}>
        <div style={{ display: 'flex', gap: '2rem', flexDirection: 'row' }}>
          <ConfigPanel
            data={data}
            loading={loading}
            error={error}
            selectedProfile={selectedProfile}
            selectedProvider={selectedProvider}
            onProfileChange={setSelectedProfile}
            onSkillAdd={handleSkillAdd}
            onLayerAdd={handleLayerAdd}
            onProviderChange={setSelectedProvider}
          />

          <AgentPreview
            data={data}
            selectedProfile={selectedProfile}
            selectedSkills={selectedSkills}
            selectedLayers={selectedLayers}
            selectedProvider={selectedProvider}
            agentName={agentName}
            onAgentNameChange={setAgentName}
            onRemoveSkill={(skillId) => setSelectedSkills((prev) => prev.filter((id) => id !== skillId))}
            onRemoveLayer={(layerId) => setSelectedLayers((prev) => prev.filter((id) => id !== layerId))}
            onSaveAgent={handleSaveAgent}
          />
        </div>

        <SavedAgentsList
          savedAgents={savedAgents}
          data={data}
          onLoadAgent={handleLoadAgent}
          onDeleteAgent={handleDeleteAgent}
          onClearAll={handleClearAll}
        />
      </main>
    </div>
  )
}

export default App
