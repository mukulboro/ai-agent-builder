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
    (set, get) => ({
      isLoading: false,
      setLoading: (isLoading) => set({ isLoading }),
      savedAgents: [],
      addSavedAgent: (agent) => {
        const exists = get().savedAgents.some((a) => a.name === agent.name);
        if (exists) {
          set((state) => ({
            savedAgents: state.savedAgents.map((a) =>
              a.name === agent.name ? agent : a,
            ),
          }));
        } else {
          set((state) => ({ savedAgents: [...state.savedAgents, agent] }));
        }
      },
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
