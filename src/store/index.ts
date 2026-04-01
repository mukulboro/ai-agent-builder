// Zustand store for AI Agent Builder state
// Centralizes all agent configuration, data fetching, and persistence logic

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AgentData, SavedAgent } from '../types'

interface AgentState {
  // Data fetching state
  data: AgentData | null
  loading: boolean
  error: string | null
  fetchAPI: () => Promise<void>

  // Session tracking
  sessionTime: number
  incrementSessionTime: () => void

  // Agent configuration selections
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string

  // Selection setters
  setSelectedProfile: (profileId: string) => void
  addSkill: (skillId: string) => void
  removeSkill: (skillId: string) => void
  addLayer: (layerId: string) => void
  removeLayer: (layerId: string) => void
  setSelectedProvider: (provider: string) => void

  // Agent naming and saving
  agentName: string
  setAgentName: (name: string) => void
  savedAgents: SavedAgent[]
  saveAgent: () => boolean
  loadAgent: (agent: SavedAgent) => void
  deleteAgent: (index: number) => void
  clearAllAgents: () => void
  resetForm: () => void
}

export const useAgentStore = create<AgentState>()(
  persist(
    (set, get) => ({
      // Data fetching state
      data: null,
      loading: false,
      error: null,

      fetchAPI: async () => {
        set({ loading: true, error: null })
        try {
          // Simulate network delay (1-3 seconds) to test loading states
          const delay = Math.floor(Math.random() * 2000) + 1000
          await new Promise((resolve) => setTimeout(resolve, delay))

          const response = await fetch('/data.json')
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
          }
          const jsonData: AgentData = await response.json()
          set({ data: jsonData, loading: false })
        } catch (err: unknown) {
          console.error('Error fetching data:', err)
          set({
            error: err instanceof Error ? err.message : 'Failed to fetch agent data',
            loading: false,
          })
        }
      },

      // Session tracking
      sessionTime: 0,
      incrementSessionTime: () => set((state) => ({ sessionTime: state.sessionTime + 1 })),

      // Agent configuration selections
      selectedProfile: '',
      selectedSkills: [],
      selectedLayers: [],
      selectedProvider: '',

      // Selection setters
      setSelectedProfile: (profileId) => set({ selectedProfile: profileId }),
      addSkill: (skillId) =>
        set((state) => ({
          selectedSkills: state.selectedSkills.includes(skillId)
            ? state.selectedSkills
            : [...state.selectedSkills, skillId],
        })),
      removeSkill: (skillId) =>
        set((state) => ({
          selectedSkills: state.selectedSkills.filter((id) => id !== skillId),
        })),
      addLayer: (layerId) =>
        set((state) => ({
          selectedLayers: state.selectedLayers.includes(layerId)
            ? state.selectedLayers
            : [...state.selectedLayers, layerId],
        })),
      removeLayer: (layerId) =>
        set((state) => ({
          selectedLayers: state.selectedLayers.filter((id) => id !== layerId),
        })),
      setSelectedProvider: (provider) => set({ selectedProvider: provider }),

      // Agent naming and saving
      agentName: '',
      setAgentName: (name) => set({ agentName: name }),
      savedAgents: [],

      saveAgent: () => {
        const state = get()
        if (!state.agentName.trim()) {
          return false
        }

        const newAgent: SavedAgent = {
          name: state.agentName,
          profileId: state.selectedProfile,
          skillIds: state.selectedSkills,
          layerIds: state.selectedLayers,
          provider: state.selectedProvider,
        }

        set((state) => ({
          savedAgents: [...state.savedAgents, newAgent],
          agentName: '',
        }))
        return true
      },

      loadAgent: (agent) =>
        set({
          selectedProfile: agent.profileId || '',
          selectedSkills: agent.skillIds || [],
          selectedLayers: [...(agent.layerIds || [])],
          agentName: agent.name,
          selectedProvider: agent.provider || '',
        }),

      deleteAgent: (index) =>
        set((state) => ({
          savedAgents: state.savedAgents.filter((_, i) => i !== index),
        })),

      clearAllAgents: () => set({ savedAgents: [] }),

      resetForm: () =>
        set({
          selectedProfile: '',
          selectedSkills: [],
          selectedLayers: [],
          selectedProvider: '',
          agentName: '',
        }),
    }),
    {
      name: 'agent-storage',
      partialize: (state) => ({ savedAgents: state.savedAgents }),
    }
  )
)
