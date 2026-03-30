import type { SavedAgent, DraftState } from "../types";

export function validateDraft(draft: DraftState): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!draft.agentName.trim()) {
    errors.push("Agent name is required");
  }

  if (!draft.profileId) {
    errors.push("A profile must be selected");
  }

  if (
    draft.provider &&
    !["Claude", "ChatGPT", "Gemini", "DeepSeek", "Kimi"].includes(
      draft.provider,
    )
  ) {
    errors.push("Invalid provider");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateSavedAgent(agent: SavedAgent): boolean {
  return (
    Boolean(agent.name?.trim()) &&
    Boolean(agent.profileId) &&
    Array.isArray(agent.skillIds) &&
    Array.isArray(agent.layerIds)
  );
}
