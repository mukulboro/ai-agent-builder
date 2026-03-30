import { useState } from 'react'
import { useAgentBuilder } from './hooks/useAgentBuilder'
import { Layout } from './components/Layout'
import { BuilderSection } from './components/BuilderSection'
import { ProfileForm } from './components/ProfileForm'
import { SkillCard } from './components/SkillCard'
import { LayerSelector } from './components/LayerSelector'
import { AgentPreview } from './components/AgentPreview'
import { AgentList } from './components/AgentList'
import { HireMe } from './components/HireMe'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState<'agents' | 'create' | 'kb' | 'api' | 'team' | 'billing'>('agents')

  const {
    data,
    loading,
    error,
    config,
    updateConfig,
    toggleSkill,
    toggleLayer,
    saveAgent,
    savedAgents,
    loadAgent,
    deleteAgent,
    resetConfig
  } = useAgentBuilder()

  const handleLoadAgent = (agent: any) => {
    loadAgent(agent)
    setCurrentView('create')
  }

  const handleSaveAndRedirect = () => {
    const success = saveAgent()
    if (success) {
      setCurrentView('agents')
    }
  }

  const renderContent = () => {
    switch (currentView) {
      case 'agents':
        return (
          <AgentList 
            agents={savedAgents} 
            data={data} 
            onLoad={handleLoadAgent}
            onDelete={deleteAgent}
            onCreateNew={() => {
              resetConfig()
              setCurrentView('create')
            }}
          />
        )
      case 'kb': return <HireMe featureName="Knowledge Base" />
      case 'api': return <HireMe featureName="API Key Management" />
      case 'team': return <HireMe featureName="Team Collaboration" />
      case 'billing': return <HireMe featureName="Billing & Subscription" />
      case 'create':
      default:
        return (
          <>
            <div className="agent-architect-header">
              <div className="title-area">
                <h1 className="main-title">Agent Architect</h1>
                <p className="main-subtitle">Define the cognitive structure of your digital entity.</p>
              </div>
              <div className="header-actions">
                <button className="btn btn-outline" onClick={() => setCurrentView('agents')}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSaveAndRedirect}>Save Agent</button>
              </div>
            </div>

            <BuilderSection 
              number="01" 
              title="Base Profile" 
              description="Establish the core identity and primary mission of your agent."
            >
              <ProfileForm 
                config={config} 
                profiles={data?.agentProfiles || []} 
                onChange={updateConfig} 
              />
            </BuilderSection>

            <BuilderSection 
              number="02" 
              title="Cognitive Skills" 
              description="Equip your agent with specialized capabilities and toolsets."
              action={<span>+ Add Custom Skill</span>}
            >
              <div className="skill-grid">
                {data?.skills.map(skill => (
                  <SkillCard 
                    key={skill.id} 
                    skill={skill} 
                    isSelected={config.skillIds.includes(skill.id)} 
                    onToggle={() => toggleSkill(skill.id)}
                  />
                ))}
              </div>
            </BuilderSection>

            <BuilderSection 
              number="03" 
              title="Personality Layers" 
              description="Fine-tune the reasoning patterns and behavioral traits."
            >
              <LayerSelector 
                layers={data?.layers || []} 
                selectedIds={config.layerIds} 
                onToggle={toggleLayer} 
              />
            </BuilderSection>
          </>
        )
    }
  }

  if (loading) {
    return (
      <div className="status-screen">
        <div className="loader"></div>
        <p>Initializing Cognitive Architect...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="status-screen error">
        <h2>Critical Error</h2>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>
          Retry Initialization
        </button>
      </div>
    )
  }

  return (
    <Layout 
      activeView={currentView}
      onNavigate={setCurrentView as any}
      preview={currentView === 'create' ? <AgentPreview config={config} data={data} /> : undefined}
    >
      {renderContent()}
    </Layout>
  )
}

export default App
