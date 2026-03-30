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

export type AIProvider =
  | 'Gemini'
  | 'ChatGPT'
  | 'Kimi'
  | 'Claude'
  | 'DeepSeek'
  | '';

export interface SavedAgent {
  name: string;
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider?: AIProvider;
  createdAt: string;
}

export interface AgentBuilderContextType {
  data: AgentData | null;
  loading: boolean;
  error: string | null;
  selectedProfile: string;
  selectedSkills: string[];
  selectedLayers: string[];
  agentName: string;
  selectedProvider: AIProvider;
  savedAgents: SavedAgent[];
  sessionTime: number;
  setAgentName: (value: string | ((prev: string) => string)) => void;
  setSelectedProvider: (
    value: AIProvider | ((prev: AIProvider) => AIProvider)
  ) => void;
  handleProfileSelect: (id: string) => void;
  handleSkillAdd: (skillId: string) => void;
  handleSkillRemove: (skillId: string) => void;
  handleLayerAdd: (layerId: string) => void;
  handleLayerRemove: (layerId: string) => void;
  handleSaveAgent: () => void;
  handleLoadAgent: (agent: SavedAgent) => void;
  handleDeleteAgent: (index: number) => void;
  handleClearAll: () => void;
}
