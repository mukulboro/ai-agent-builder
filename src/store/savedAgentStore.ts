import { create } from "zustand";
import { persist } from "zustand/middleware";

type TSavedAgent = {
  name: string;
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider?: string;
};

type TSavedAgentStore = {
  isLoading: boolean;
  setLoading: (isLoading: boolean) => void;
  savedAgents: TSavedAgent[];
  addSavedAgent: (agent: TSavedAgent) => void;
  removeSavedAgent: (agent: TSavedAgent) => void;
  clearAllSavedAgents: () => void;
};

const useSavedAgentStore = create<TSavedAgentStore>()(
  persist(
    (set) => ({
      isLoading: false,
      setLoading: (isLoading) => set({ isLoading }),
      savedAgents: [],
      addSavedAgent: (agent) =>
        set((state) => ({ savedAgents: [...state.savedAgents, agent] })),
      removeSavedAgent: (agent) =>
        set((state) => ({
          savedAgents: state.savedAgents.filter((a) => a !== agent),
        })),
      clearAllSavedAgents: () => set({ savedAgents: [] }),
    }),
    {
      name: "saved-agents",
      partialize: (state) => ({ savedAgents: state.savedAgents }),
    },
  ),
);

export default useSavedAgentStore;
