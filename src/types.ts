// Shared type definitions for the AI Agent Builder

export interface AgentProfile {
  id: string;
  name: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface Layer {
  id: string;
  name: string;
  type: string;
  description: string;
}

export interface AgentData {
  agentProfiles: AgentProfile[];
  skills: Skill[];
  layers: Layer[];
}

export interface SavedAgent {
  name: string;
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider?: string;
}

export type DragItemType = 'profile' | 'skill' | 'layer' | 'provider';

export interface DragItem {
  id: string;
  type: DragItemType;
  label: string;
  description?: string;
  category?: string;
}
