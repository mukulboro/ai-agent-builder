/* eslint-disable react-refresh/only-export-components -- context + hook must live together */
import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  type ReactNode,
  type Dispatch,
} from 'react'
import type { SavedAgent, Toast } from '../types'

interface AgentState {
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string
  agentName: string
  savedAgents: SavedAgent[]
  toasts: Toast[]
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
  | { type: 'LOAD_AGENT'; payload: SavedAgent }
  | { type: 'DELETE_AGENT'; payload: number }
  | { type: 'CLEAR_AGENTS' }
  | { type: 'RESET_CONFIG' }
  | { type: 'ADD_TOAST'; payload: Toast }
  | { type: 'REMOVE_TOAST'; payload: string }

function loadSavedAgents(): SavedAgent[] {
  try {
    const saved = localStorage.getItem('savedAgents')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const initialState: AgentState = {
  selectedProfile: '',
  selectedSkills: [],
  selectedLayers: [],
  selectedProvider: '',
  agentName: '',
  savedAgents: loadSavedAgents(),
  toasts: [],
}

function agentReducer(state: AgentState, action: AgentAction): AgentState {
  switch (action.type) {
    case 'SET_PROFILE':
      return { ...state, selectedProfile: action.payload }

    case 'ADD_SKILL':
      if (state.selectedSkills.includes(action.payload)) return state
      return { ...state, selectedSkills: [...state.selectedSkills, action.payload] }

    case 'REMOVE_SKILL':
      return {
        ...state,
        selectedSkills: state.selectedSkills.filter((id) => id !== action.payload),
      }

    case 'ADD_LAYER':
      if (state.selectedLayers.includes(action.payload)) return state
      return { ...state, selectedLayers: [...state.selectedLayers, action.payload] }

    case 'REMOVE_LAYER':
      return {
        ...state,
        selectedLayers: state.selectedLayers.filter((id) => id !== action.payload),
      }

    case 'SET_PROVIDER':
      return { ...state, selectedProvider: action.payload }

    case 'SET_NAME':
      return { ...state, agentName: action.payload }

    case 'SAVE_AGENT': {
      if (!state.agentName.trim()) return state
      const newAgent: SavedAgent = {
        name: state.agentName,
        profileId: state.selectedProfile,
        skillIds: [...state.selectedSkills],
        layerIds: [...state.selectedLayers],
        provider: state.selectedProvider,
      }
      const updatedAgents = [...state.savedAgents, newAgent]
      return { ...state, savedAgents: updatedAgents, agentName: '' }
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
      return {
        ...state,
        savedAgents: state.savedAgents.filter((_, i) => i !== action.payload),
      }

    case 'CLEAR_AGENTS':
      return { ...state, savedAgents: [] }

    case 'RESET_CONFIG':
      return {
        ...state,
        selectedProfile: '',
        selectedSkills: [],
        selectedLayers: [],
        selectedProvider: '',
        agentName: '',
      }

    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] }

    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.payload),
      }

    default:
      return state
  }
}

interface AgentBuilderContextValue {
  state: AgentState
  dispatch: Dispatch<AgentAction>
  addToast: (message: string, type: Toast['type']) => void
}

export const AgentBuilderContext = createContext<AgentBuilderContextValue | null>(null)

export function AgentBuilderProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(agentReducer, initialState)

  useEffect(() => {
    localStorage.setItem('savedAgents', JSON.stringify(state.savedAgents))
  }, [state.savedAgents])

  const addToast = useCallback(
    (message: string, type: Toast['type']) => {
      const id = crypto.randomUUID()
      dispatch({ type: 'ADD_TOAST', payload: { id, message, type } })
      setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 3500)
    },
    [dispatch],
  )

  return (
    <AgentBuilderContext.Provider value={{ state, dispatch, addToast }}>
      {children}
    </AgentBuilderContext.Provider>
  )
}

export function useAgentBuilder() {
  const ctx = useContext(AgentBuilderContext)
  if (!ctx) throw new Error('useAgentBuilder must be used within AgentBuilderProvider')
  return ctx
}
