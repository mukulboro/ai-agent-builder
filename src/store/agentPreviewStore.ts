import { create } from "zustand";

export type TAgentState = {
  agentName?: string;
  selectedProfile: string;
  selectedSkills: string[];
  selectedLayers: string[];
  selectedProvider: string;
};

export type TAgentPreviewStore = {
  agentState: TAgentState | null;
  setAgentState: (agentState: TAgentState | null) => void;
  clearAgentState: () => void;
};

const useAgentPreviewStore = create<TAgentPreviewStore>((set) => ({
  agentState: null,
  setAgentState: (agentState) => set({ agentState }),
  clearAgentState: () => set({ agentState: null }),
}));

export default useAgentPreviewStore;
