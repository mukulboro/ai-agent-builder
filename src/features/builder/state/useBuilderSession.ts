import { useCallback, useEffect, useMemo, useState } from "react";

import {
  createBlock,
  createEmptyDraft,
  createSavedAgentFromDraft,
  draftHasContent,
  removeBlock,
  summarizeDraft,
  upsertBlock,
  validateDraft,
  type BuilderDraftSummary,
} from "../lib/builder";
import {
  browserBuilderStorage,
  type BuilderStorage,
} from "../lib/storage";
import type {
  BuilderBlockKind,
  BuilderDraft,
  DraftValidation,
  SavedAgent,
} from "../types";

export interface BuilderSessionState {
  draft: BuilderDraft;
  savedAgents: SavedAgent[];
  selectedBlockId: string | null;
  activeDragId: string | null;
  announcement: string;
  validation: DraftValidation;
  isDirty: boolean;
  isValid: boolean;
  summary: BuilderDraftSummary;
}

export interface BuilderSessionCommands {
  addBlock: (
    kind: BuilderBlockKind,
    refId: string,
    overId?: string | null,
  ) => void;
  clearSavedAgents: () => void;
  deleteSavedAgent: (agentId: string) => void;
  openSavedAgent: (agentId: string) => void;
  removeBlock: (blockId: string) => void;
  renameAgent: (name: string) => void;
  reorderBlocks: (activeId: string, overId: string) => void;
  resetDraft: () => void;
  saveAgent: () => boolean;
  selectBlock: (blockId: string | null) => void;
  setActiveDragId: (blockId: string | null) => void;
}

interface BuilderSessionOptions {
  storage?: BuilderStorage;
  createSavedAgent?: (draft: BuilderDraft) => SavedAgent;
  createInitialDraft?: () => BuilderDraft;
}

export function useBuilderSession({
  storage = browserBuilderStorage,
  createSavedAgent = createSavedAgentFromDraft,
  createInitialDraft = createEmptyDraft,
}: BuilderSessionOptions = {}) {
  const [draft, setDraft] = useState<BuilderDraft>(() =>
    storage.readDraft(createInitialDraft()),
  );
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>(() =>
    storage.readSavedAgents(),
  );
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    storage.writeDraft(draft);
  }, [draft, storage]);

  useEffect(() => {
    storage.writeSavedAgents(savedAgents);
  }, [savedAgents, storage]);

  const commitDraft = useCallback(
    (updater: (current: BuilderDraft) => BuilderDraft) => {
      setDraft((current) => updater(current));
    },
    [],
  );

  const selectBlock = useCallback((blockId: string | null) => {
    setSelectedBlockId(blockId);
  }, []);

  const renameAgent = useCallback(
    (name: string) => {
      commitDraft((current) => ({
        ...current,
        agentName: name,
      }));
    },
    [commitDraft],
  );

  const addBlock = useCallback(
    (kind: BuilderBlockKind, refId: string, overId?: string | null) => {
      const block = createBlock(kind, refId);
      commitDraft((current) => ({
        ...current,
        blocks: upsertBlock(current.blocks, block, overId),
      }));
      setSelectedBlockId(block.id);
      setAnnouncement(`Added ${kind} block to the blueprint.`);
    },
    [commitDraft],
  );

  const removeDraftBlock = useCallback(
    (blockId: string) => {
      commitDraft((current) => ({
        ...current,
        blocks: removeBlock(current.blocks, blockId),
      }));
      setAnnouncement("Removed block from the blueprint.");
    },
    [commitDraft],
  );

  const reorderBlocks = useCallback(
    (activeId: string, overId: string) => {
      if (activeId === overId) {
        return;
      }

      commitDraft((current) => {
        const activeIndex = current.blocks.findIndex(
          (block) => block.id === activeId,
        );
        const overIndex = current.blocks.findIndex(
          (block) => block.id === overId,
        );

        if (activeIndex === -1 || overIndex === -1) {
          return current;
        }

        const nextBlocks = [...current.blocks];
        const [movedBlock] = nextBlocks.splice(activeIndex, 1);
        nextBlocks.splice(overIndex, 0, movedBlock);

        return {
          ...current,
          blocks: nextBlocks,
        };
      });

      setSelectedBlockId(activeId);
      setAnnouncement("Reordered blueprint modules.");
    },
    [commitDraft],
  );

  const validation = useMemo(() => validateDraft(draft), [draft]);
  const summary = useMemo(
    () => summarizeDraft(draft, selectedBlockId),
    [draft, selectedBlockId],
  );
  const isValid = Object.keys(validation).length === 0;

  const saveAgent = useCallback(() => {
    if (!isValid) {
      const firstError =
        validation.name ?? validation.profile ?? validation.provider;
      setAnnouncement(firstError ?? "The agent configuration is incomplete.");
      return false;
    }

    const savedAgent = createSavedAgent(draft);
    setSavedAgents((current) => [savedAgent, ...current]);
    setDraft(createInitialDraft());
    setSelectedBlockId(null);
    setActiveDragId(null);
    setAnnouncement(`Saved ${savedAgent.name}.`);
    return true;
  }, [createInitialDraft, createSavedAgent, draft, isValid, validation]);

  const openSavedAgent = useCallback(
    (agentId: string) => {
      const nextAgent = savedAgents.find((agent) => agent.id === agentId);
      if (!nextAgent) {
        return;
      }

      setDraft({
        agentName: nextAgent.name,
        blocks: nextAgent.blocks,
      });
      setSelectedBlockId(nextAgent.blocks[0]?.id ?? null);
      setActiveDragId(null);
      setAnnouncement(`Loaded ${nextAgent.name}.`);
    },
    [savedAgents],
  );

  const deleteSavedAgent = useCallback((agentId: string) => {
    setSavedAgents((current) =>
      current.filter((agent) => agent.id !== agentId),
    );
    setAnnouncement("Deleted saved agent.");
  }, []);

  const clearSavedAgents = useCallback(() => {
    setSavedAgents([]);
    setAnnouncement("Cleared saved agents.");
  }, []);

  const resetDraft = useCallback(() => {
    setDraft(createInitialDraft());
    setSelectedBlockId(null);
    setActiveDragId(null);
    setAnnouncement("Reset the current draft.");
  }, [createInitialDraft]);

  const state = useMemo<BuilderSessionState>(
    () => ({
      draft,
      savedAgents,
      selectedBlockId: summary.selectedBlockId,
      activeDragId,
      announcement,
      validation,
      isDirty: draftHasContent(draft),
      isValid,
      summary,
    }),
    [
      activeDragId,
      announcement,
      draft,
      isValid,
      savedAgents,
      summary,
      validation,
    ],
  );

  const commands = useMemo<BuilderSessionCommands>(
    () => ({
      addBlock,
      clearSavedAgents,
      deleteSavedAgent,
      openSavedAgent,
      removeBlock: removeDraftBlock,
      renameAgent,
      reorderBlocks,
      resetDraft,
      saveAgent,
      selectBlock,
      setActiveDragId,
    }),
    [
      addBlock,
      clearSavedAgents,
      deleteSavedAgent,
      openSavedAgent,
      removeDraftBlock,
      renameAgent,
      reorderBlocks,
      resetDraft,
      saveAgent,
      selectBlock,
    ],
  );

  return {
    state,
    commands,
  };
}
