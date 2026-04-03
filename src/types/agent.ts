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

export interface AgentDraft {
  name: string
  profileId: string
  skillIds: string[]
  layerIds: string[]
  provider: string
}

export interface SavedAgent extends AgentDraft {
  id: string
  createdAt: string
}

export type DragEntityType = 'profile' | 'skill' | 'layer' | 'provider'

export interface DragMeta {
  origin: 'source' | 'selected'
  type: DragEntityType
  itemId: string
}

export interface ProviderOption {
  id: string
  label: string
}
