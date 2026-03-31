import type { BuilderDraft, SavedAgent } from '../types'

const DRAFT_STORAGE_KEY = 'agent-builder:draft'
const SAVED_AGENTS_STORAGE_KEY = 'agent-builder:saved-agents'

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return fallback
  }

  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function safeWrite(key: string, value: unknown) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage write failures so the UI keeps working.
  }
}

export interface BuilderStorage {
  readDraft: (fallback: BuilderDraft) => BuilderDraft
  writeDraft: (draft: BuilderDraft) => void
  readSavedAgents: () => SavedAgent[]
  writeSavedAgents: (savedAgents: SavedAgent[]) => void
}

export function readDraftStorage(fallback: BuilderDraft) {
  return safeRead<BuilderDraft>(DRAFT_STORAGE_KEY, fallback)
}

export function writeDraftStorage(draft: BuilderDraft) {
  safeWrite(DRAFT_STORAGE_KEY, draft)
}

export function readSavedAgentsStorage() {
  return safeRead<SavedAgent[]>(SAVED_AGENTS_STORAGE_KEY, [])
}

export function writeSavedAgentsStorage(savedAgents: SavedAgent[]) {
  safeWrite(SAVED_AGENTS_STORAGE_KEY, savedAgents)
}

export const browserBuilderStorage: BuilderStorage = {
  readDraft: readDraftStorage,
  writeDraft: writeDraftStorage,
  readSavedAgents: readSavedAgentsStorage,
  writeSavedAgents: writeSavedAgentsStorage,
}
