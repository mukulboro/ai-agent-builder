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

export interface ProviderOption {
  id: string
  name: string
  tagline: string
  description: string
  accent: string
}

export interface AgentCatalogResponse {
  agentProfiles: AgentProfile[]
  skills: Skill[]
  layers: Layer[]
}

export interface AgentCatalog extends AgentCatalogResponse {
  providers: ProviderOption[]
}

export type BuilderBlockKind = 'profile' | 'skill' | 'layer' | 'provider'

export interface BuilderBlock {
  id: string
  kind: BuilderBlockKind
  refId: string
}

export interface BuilderDraft {
  agentName: string
  blocks: BuilderBlock[]
}

export interface SavedAgent {
  id: string
  name: string
  blocks: BuilderBlock[]
  createdAt: string
  updatedAt: string
}

export interface DraftValidation {
  name?: string
  profile?: string
  provider?: string
}
