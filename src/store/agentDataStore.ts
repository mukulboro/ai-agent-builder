import { create } from "zustand";

type TAgentProfile = {
  id: string;
  name: string;
  description: string;
};

type TSkill = {
  id: string;
  name: string;
  category: string;
  description: string;
};

type TLayer = {
  id: string;
  name: string;
  type: string;
  description: string;
};

export type TAgentFetchData = {
  agentProfiles: TAgentProfile[];
  skills: TSkill[];
  layers: TLayer[];
};

export type TAgentFetchDataStore = {
  isLoading: boolean;
  setLoading: (isLoading: boolean) => void;
  agentFetchData: TAgentFetchData | null;
  setAgentFetchData: (agentFetchData: TAgentFetchData) => void;
  clearAgentFetchData: () => void;
};

const useAgentFetchDataStore = create<TAgentFetchDataStore>((set) => ({
  isLoading: false,
  setLoading: (isLoading) => set({ isLoading }),
  agentFetchData: null,
  setAgentFetchData: (agentFetchData) => set({ agentFetchData }),
  clearAgentFetchData: () => set({ agentFetchData: null }),
}));

export default useAgentFetchDataStore;
