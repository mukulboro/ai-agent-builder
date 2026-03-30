// Domain types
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
  provider: string;
}

// Draft state (form state)
export interface DraftState {
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider: string;
  agentName: string;
}

export type DraftAction =
  | { type: "SET_PROFILE"; id: string }
  | { type: "ADD_SKILL"; id: string }
  | { type: "REMOVE_SKILL"; id: string }
  | { type: "ADD_LAYER"; id: string }
  | { type: "REMOVE_LAYER"; id: string }
  | { type: "SET_PROVIDER"; provider: string }
  | { type: "SET_NAME"; name: string }
  | { type: "LOAD_AGENT"; agent: SavedAgent }
  | { type: "RESET" };

// Drag-drop
export type DragItem =
  | { kind: "skill"; id: string }
  | { kind: "layer"; id: string };

export type DragOverZone = "skills" | "layers" | null;

// API
export interface FetchDataResponse {
  data: AgentData;
  error?: string;
}
