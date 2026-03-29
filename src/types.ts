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
  provider: string
}

export interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

export const AI_PROVIDERS = [
  { id: 'gemini', name: 'Gemini', color: '#4285F4' },
  { id: 'chatgpt', name: 'ChatGPT', color: '#10a37f' },
  { id: 'kimi', name: 'Kimi', color: '#ff6b35' },
  { id: 'claude', name: 'Claude', color: '#d97706' },
  { id: 'deepseek', name: 'DeepSeek', color: '#6366f1' },
] as const
