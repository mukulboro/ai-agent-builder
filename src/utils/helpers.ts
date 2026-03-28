import type { AgentData } from '../types'

export const PROVIDERS = ['Gemini', 'ChatGPT', 'Claude', 'DeepSeek', 'Kimi', 'CoPilot']

export const getProfileName = (data: AgentData | null, profileId: string) =>
  data?.agentProfiles.find((p) => p.id === profileId)?.name || 'None'