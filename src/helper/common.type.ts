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
  
 export interface ProfileCatalogEntry {
    skillIds: string[]
    layerIds: string[]
  }
  
 export interface AgentData {
    agentProfiles: AgentProfile[]
    skills: Skill[]
    layers: Layer[]
    profileCatalog?: Record<string, ProfileCatalogEntry>
  }
  
  export type SaveFieldKey =
    | 'name'
    | 'profile'
    | 'skills'
    | 'layers'
    | 'provider'
  
 export interface SavedAgent {
    id: string
    name: string
    profileId: string
    skillIds: string[]
    layerIds: string[]
    provider?: string
  }
  
  export const PROVIDERS = [
    'Gemini',
    'ChatGPT',
    'Kimi',
    'Claude',
    'DeepSeek',
  ] as const
  