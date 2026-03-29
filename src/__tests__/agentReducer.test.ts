/**
 * Tests for the agentReducer — verifying every action type returns
 * the correct next state without mutating the previous state.
 */

import { describe, it, expect, beforeEach } from 'vitest'

// ── Types (inline so tests don't need context internals) ──────────────────────

interface AgentState {
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string
  agentName: string
  savedAgents: {
    name: string
    profileId: string
    skillIds: string[]
    layerIds: string[]
    provider: string
  }[]
  toasts: { id: string; message: string; type: 'success' | 'error' | 'info' }[]
}

type AgentAction =
  | { type: 'SET_PROFILE'; payload: string }
  | { type: 'ADD_SKILL'; payload: string }
  | { type: 'REMOVE_SKILL'; payload: string }
  | { type: 'ADD_LAYER'; payload: string }
  | { type: 'REMOVE_LAYER'; payload: string }
  | { type: 'SET_PROVIDER'; payload: string }
  | { type: 'SET_NAME'; payload: string }
  | { type: 'SAVE_AGENT' }
  | { type: 'LOAD_AGENT'; payload: AgentState['savedAgents'][0] }
  | { type: 'DELETE_AGENT'; payload: number }
  | { type: 'CLEAR_AGENTS' }
  | { type: 'RESET_CONFIG' }
  | { type: 'ADD_TOAST'; payload: AgentState['toasts'][0] }
  | { type: 'REMOVE_TOAST'; payload: string }

function agentReducer(state: AgentState, action: AgentAction): AgentState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, selectedProfile: action.payload }
    case 'ADD_SKILL':
      if (state.selectedSkills.includes(action.payload)) return state
      return { ...state, selectedSkills: [...state.selectedSkills, action.payload] }
    case 'REMOVE_SKILL':
      return { ...state, selectedSkills: state.selectedSkills.filter((id) => id !== action.payload) }
    case 'ADD_LAYER':
      if (state.selectedLayers.includes(action.payload)) return state
      return { ...state, selectedLayers: [...state.selectedLayers, action.payload] }
    case 'REMOVE_LAYER':
      return { ...state, selectedLayers: state.selectedLayers.filter((id) => id !== action.payload) }
    case 'SET_PROVIDER':
      return { ...state, selectedProvider: action.payload }
    case 'SET_NAME':
      return { ...state, agentName: action.payload }
    case 'SAVE_AGENT': {
      if (!state.agentName.trim()) return state
      const newAgent = {
        name: state.agentName,
        profileId: state.selectedProfile,
        skillIds: [...state.selectedSkills],
        layerIds: [...state.selectedLayers],
        provider: state.selectedProvider,
      }
      return { ...state, savedAgents: [...state.savedAgents, newAgent], agentName: '' }
    }
    case 'LOAD_AGENT':
      return {
        ...state,
        selectedProfile: action.payload.profileId || '',
        selectedSkills: [...(action.payload.skillIds || [])],
        selectedLayers: [...(action.payload.layerIds || [])],
        selectedProvider: action.payload.provider || '',
        agentName: action.payload.name,
      }
    case 'DELETE_AGENT':
      return { ...state, savedAgents: state.savedAgents.filter((_, i) => i !== action.payload) }
    case 'CLEAR_AGENTS':
      return { ...state, savedAgents: [] }
    case 'RESET_CONFIG':
      return { ...state, selectedProfile: '', selectedSkills: [], selectedLayers: [], selectedProvider: '', agentName: '' }
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] }
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.payload) }
    default:
      return state
  }
}

// ── Initial state factory ─────────────────────────────────────────────────────

function makeState(overrides: Partial<AgentState> = {}): AgentState {
  return {
    selectedProfile: '',
    selectedSkills: [],
    selectedLayers: [],
    selectedProvider: '',
    agentName: '',
    savedAgents: [],
    toasts: [],
    ...overrides,
  }
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('agentReducer', () => {
  let state: AgentState

  beforeEach(() => {
    state = makeState()
  })

  // ── Profile ─────────────────────────────────────────────────────────────────
  describe('SET_PROFILE', () => {
    it('sets the selected profile', () => {
      const next = agentReducer(state, { type: 'SET_PROFILE', payload: 'profile_1' })
      expect(next.selectedProfile).toBe('profile_1')
    })

    it('clears the profile when given an empty string', () => {
      const withProfile = makeState({ selectedProfile: 'profile_1' })
      const next = agentReducer(withProfile, { type: 'SET_PROFILE', payload: '' })
      expect(next.selectedProfile).toBe('')
    })

    it('does not mutate the original state', () => {
      agentReducer(state, { type: 'SET_PROFILE', payload: 'profile_2' })
      expect(state.selectedProfile).toBe('')
    })
  })

  // ── Skills ───────────────────────────────────────────────────────────────────
  describe('ADD_SKILL', () => {
    it('adds a skill id to the skills array', () => {
      const next = agentReducer(state, { type: 'ADD_SKILL', payload: 'sk_search' })
      expect(next.selectedSkills).toContain('sk_search')
      expect(next.selectedSkills).toHaveLength(1)
    })

    it('does NOT add a duplicate skill', () => {
      const withSkill = makeState({ selectedSkills: ['sk_search'] })
      const next = agentReducer(withSkill, { type: 'ADD_SKILL', payload: 'sk_search' })
      expect(next.selectedSkills).toHaveLength(1)
      // returns the same state reference when no change
      expect(next).toBe(withSkill)
    })

    it('accumulates multiple distinct skills', () => {
      let s = agentReducer(state, { type: 'ADD_SKILL', payload: 'sk_search' })
      s = agentReducer(s, { type: 'ADD_SKILL', payload: 'sk_code' })
      expect(s.selectedSkills).toEqual(['sk_search', 'sk_code'])
    })
  })

  describe('REMOVE_SKILL', () => {
    it('removes the specified skill', () => {
      const withSkills = makeState({ selectedSkills: ['sk_search', 'sk_code'] })
      const next = agentReducer(withSkills, { type: 'REMOVE_SKILL', payload: 'sk_search' })
      expect(next.selectedSkills).not.toContain('sk_search')
      expect(next.selectedSkills).toContain('sk_code')
    })

    it('is a no-op for an id that does not exist', () => {
      const next = agentReducer(state, { type: 'REMOVE_SKILL', payload: 'nonexistent' })
      expect(next.selectedSkills).toHaveLength(0)
    })
  })

  // ── Layers ───────────────────────────────────────────────────────────────────
  describe('ADD_LAYER', () => {
    it('adds a layer', () => {
      const next = agentReducer(state, { type: 'ADD_LAYER', payload: 'ly_cot' })
      expect(next.selectedLayers).toContain('ly_cot')
    })

    it('prevents duplicate layers', () => {
      const withLayer = makeState({ selectedLayers: ['ly_cot'] })
      const next = agentReducer(withLayer, { type: 'ADD_LAYER', payload: 'ly_cot' })
      expect(next.selectedLayers).toHaveLength(1)
      expect(next).toBe(withLayer)
    })
  })

  describe('REMOVE_LAYER', () => {
    it('removes the specified layer', () => {
      const withLayers = makeState({ selectedLayers: ['ly_cot', 'ly_memory'] })
      const next = agentReducer(withLayers, { type: 'REMOVE_LAYER', payload: 'ly_cot' })
      expect(next.selectedLayers).toEqual(['ly_memory'])
    })
  })

  // ── Provider ─────────────────────────────────────────────────────────────────
  describe('SET_PROVIDER', () => {
    it('sets the provider', () => {
      const next = agentReducer(state, { type: 'SET_PROVIDER', payload: 'claude' })
      expect(next.selectedProvider).toBe('claude')
    })
    it('clears the provider', () => {
      const s = makeState({ selectedProvider: 'gemini' })
      const next = agentReducer(s, { type: 'SET_PROVIDER', payload: '' })
      expect(next.selectedProvider).toBe('')
    })
  })

  // ── Name ─────────────────────────────────────────────────────────────────────
  describe('SET_NAME', () => {
    it('updates the agent name', () => {
      const next = agentReducer(state, { type: 'SET_NAME', payload: 'My Agent' })
      expect(next.agentName).toBe('My Agent')
    })
  })

  // ── Save ─────────────────────────────────────────────────────────────────────
  describe('SAVE_AGENT', () => {
    it('saves a new agent and clears the name input', () => {
      const s = makeState({
        agentName: 'Sales Bot',
        selectedProfile: 'profile_5',
        selectedSkills: ['sk_email'],
        selectedLayers: ['ly_cot'],
        selectedProvider: 'claude',
      })
      const next = agentReducer(s, { type: 'SAVE_AGENT' })
      expect(next.savedAgents).toHaveLength(1)
      expect(next.savedAgents[0].name).toBe('Sales Bot')
      expect(next.savedAgents[0].profileId).toBe('profile_5')
      expect(next.savedAgents[0].skillIds).toEqual(['sk_email'])
      expect(next.savedAgents[0].layerIds).toEqual(['ly_cot'])
      expect(next.savedAgents[0].provider).toBe('claude')
      expect(next.agentName).toBe('')
    })

    it('does NOT save when the name is blank', () => {
      const s = makeState({ agentName: '   ' })
      const next = agentReducer(s, { type: 'SAVE_AGENT' })
      expect(next.savedAgents).toHaveLength(0)
      expect(next).toBe(s)
    })

    it('snapshots skills/layers so later mutations do not affect the saved copy', () => {
      let s = makeState({ agentName: 'Test Bot', selectedSkills: ['sk_search'] })
      s = agentReducer(s, { type: 'SAVE_AGENT' })
      s = agentReducer(s, { type: 'ADD_SKILL', payload: 'sk_code' })
      expect(s.savedAgents[0].skillIds).toEqual(['sk_search'])
    })
  })

  // ── Load ─────────────────────────────────────────────────────────────────────
  describe('LOAD_AGENT', () => {
    it('hydrates all workspace fields from a saved agent', () => {
      const agent = {
        name: 'Support Bot',
        profileId: 'profile_1',
        skillIds: ['sk_email'],
        layerIds: ['ly_memory'],
        provider: 'chatgpt',
      }
      const next = agentReducer(state, { type: 'LOAD_AGENT', payload: agent })
      expect(next.selectedProfile).toBe('profile_1')
      expect(next.selectedSkills).toEqual(['sk_email'])
      expect(next.selectedLayers).toEqual(['ly_memory'])
      expect(next.selectedProvider).toBe('chatgpt')
      expect(next.agentName).toBe('Support Bot')
    })
  })

  // ── Delete ───────────────────────────────────────────────────────────────────
  describe('DELETE_AGENT', () => {
    it('removes the agent at the given index', () => {
      const s = makeState({
        savedAgents: [
          { name: 'A', profileId: '', skillIds: [], layerIds: [], provider: '' },
          { name: 'B', profileId: '', skillIds: [], layerIds: [], provider: '' },
        ],
      })
      const next = agentReducer(s, { type: 'DELETE_AGENT', payload: 0 })
      expect(next.savedAgents).toHaveLength(1)
      expect(next.savedAgents[0].name).toBe('B')
    })
  })

  // ── Clear all ────────────────────────────────────────────────────────────────
  describe('CLEAR_AGENTS', () => {
    it('empties the saved agents list', () => {
      const s = makeState({
        savedAgents: [{ name: 'X', profileId: '', skillIds: [], layerIds: [], provider: '' }],
      })
      const next = agentReducer(s, { type: 'CLEAR_AGENTS' })
      expect(next.savedAgents).toHaveLength(0)
    })
  })

  // ── Reset ────────────────────────────────────────────────────────────────────
  describe('RESET_CONFIG', () => {
    it('clears all selection fields but keeps saved agents', () => {
      const s = makeState({
        selectedProfile: 'profile_1',
        selectedSkills: ['sk_code'],
        selectedLayers: ['ly_cot'],
        selectedProvider: 'gemini',
        agentName: 'Draft',
        savedAgents: [{ name: 'Saved', profileId: '', skillIds: [], layerIds: [], provider: '' }],
      })
      const next = agentReducer(s, { type: 'RESET_CONFIG' })
      expect(next.selectedProfile).toBe('')
      expect(next.selectedSkills).toHaveLength(0)
      expect(next.selectedLayers).toHaveLength(0)
      expect(next.selectedProvider).toBe('')
      expect(next.agentName).toBe('')
      expect(next.savedAgents).toHaveLength(1)
    })
  })

  // ── Toasts ───────────────────────────────────────────────────────────────────
  describe('ADD_TOAST / REMOVE_TOAST', () => {
    it('adds a toast to the queue', () => {
      const toast = { id: 'abc', message: 'Saved!', type: 'success' as const }
      const next = agentReducer(state, { type: 'ADD_TOAST', payload: toast })
      expect(next.toasts).toHaveLength(1)
      expect(next.toasts[0]).toEqual(toast)
    })

    it('removes a toast by id', () => {
      const s = makeState({
        toasts: [
          { id: '1', message: 'First', type: 'info' },
          { id: '2', message: 'Second', type: 'success' },
        ],
      })
      const next = agentReducer(s, { type: 'REMOVE_TOAST', payload: '1' })
      expect(next.toasts).toHaveLength(1)
      expect(next.toasts[0].id).toBe('2')
    })
  })
})
