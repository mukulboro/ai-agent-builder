export const AI_PROVIDERS = ['Gemini', 'ChatGPT', 'Kimi', 'Claude', 'DeepSeek'] as const

export type AIProvider = (typeof AI_PROVIDERS)[number]

export const STORAGE_KEYS = {
  SAVED_AGENTS: 'savedAgents',
} as const
