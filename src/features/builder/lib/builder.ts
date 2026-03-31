import type {
  BuilderBlock,
  BuilderBlockKind,
  BuilderDraft,
  DraftValidation,
  SavedAgent,
} from "../types";

const SINGULAR_BLOCKS = new Set<BuilderBlockKind>(["profile", "provider"]);

export interface DraftSelections {
  profileId: string;
  providerId: string;
  skillIds: string[];
  layerIds: string[];
}

export interface BuilderDraftSummary {
  selections: DraftSelections;
  selectedBlock: BuilderBlock | null;
  selectedBlockId: string | null;
  blockCount: number;
  skillCount: number;
  layerCount: number;
}

export function createEmptyDraft(): BuilderDraft {
  return {
    agentName: "",
    blocks: [],
  };
}

export function createBlock(
  kind: BuilderBlockKind,
  refId: string,
): BuilderBlock {
  return {
    id: `${kind}:${refId}`,
    kind,
    refId,
  };
}

export function draftHasContent(draft: BuilderDraft): boolean {
  return draft.agentName.trim().length > 0 || draft.blocks.length > 0;
}

export function getDraftSelections(draft: BuilderDraft): DraftSelections {
  const profileId =
    draft.blocks.find((block) => block.kind === "profile")?.refId ?? "";
  const providerId =
    draft.blocks.find((block) => block.kind === "provider")?.refId ?? "";
  const skillIds = draft.blocks
    .filter((block) => block.kind === "skill")
    .map((block) => block.refId);
  const layerIds = draft.blocks
    .filter((block) => block.kind === "layer")
    .map((block) => block.refId);

  return {
    profileId,
    providerId,
    skillIds,
    layerIds,
  };
}

export function summarizeDraft(
  draft: BuilderDraft,
  selectedBlockId?: string | null,
): BuilderDraftSummary {
  const selections = getDraftSelections(draft);
  const resolvedSelectedBlockId =
    selectedBlockId &&
    draft.blocks.some((block) => block.id === selectedBlockId)
      ? selectedBlockId
      : draft.blocks[0]?.id ?? null;

  return {
    selections,
    selectedBlock:
      draft.blocks.find((block) => block.id === resolvedSelectedBlockId) ?? null,
    selectedBlockId: resolvedSelectedBlockId,
    blockCount: draft.blocks.length,
    skillCount: selections.skillIds.length,
    layerCount: selections.layerIds.length,
  };
}

export function upsertBlock(
  blocks: BuilderBlock[],
  incoming: BuilderBlock,
  overId?: string | null,
): BuilderBlock[] {
  const withoutExisting = blocks.filter((block) => {
    if (block.id === incoming.id) {
      return false;
    }

    return SINGULAR_BLOCKS.has(incoming.kind)
      ? block.kind !== incoming.kind
      : true;
  });

  if (!overId) {
    return [...withoutExisting, incoming];
  }

  const insertIndex = withoutExisting.findIndex((block) => block.id === overId);
  if (insertIndex === -1) {
    return [...withoutExisting, incoming];
  }

  const nextBlocks = [...withoutExisting];
  nextBlocks.splice(insertIndex, 0, incoming);
  return nextBlocks;
}

export function removeBlock(
  blocks: BuilderBlock[],
  blockId: string,
): BuilderBlock[] {
  return blocks.filter((block) => block.id !== blockId);
}

export function validateDraft(draft: BuilderDraft): DraftValidation {
  const { profileId, providerId } = getDraftSelections(draft);
  const validation: DraftValidation = {};

  if (!draft.agentName.trim()) {
    validation.name = "Give the agent a clear name before saving.";
  }

  if (!profileId) {
    validation.profile =
      "Choose a base profile so the agent has a job to optimize for.";
  }

  if (!providerId) {
    validation.provider =
      "Pick a model provider so the configuration is deployment-ready.";
  }

  return validation;
}

export function isDraftValid(draft: BuilderDraft): boolean {
  const validation = validateDraft(draft);
  return Object.keys(validation).length === 0;
}

export function createSavedAgentFromDraft(draft: BuilderDraft): SavedAgent {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    name: draft.agentName.trim(),
    blocks: draft.blocks,
    createdAt: now,
    updatedAt: now,
  };
}

export function formatSavedAt(timestamp: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestamp));
}
