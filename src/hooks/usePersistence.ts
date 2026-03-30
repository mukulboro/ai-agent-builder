import { useCallback, useState } from "react";
import type { SavedAgent } from "../types";

const STORAGE_KEY = "savedAgents";

export function usePersistence() {
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedAgent[]) : [];
    } catch {
      return [];
    }
  });

  const persistAgents = useCallback(
    (updater: (prev: SavedAgent[]) => SavedAgent[]) => {
      setSavedAgents((prev) => {
        const next = updater(prev);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  const saveAgent = useCallback(
    (agent: SavedAgent) => {
      persistAgents((prev) => [...prev, agent]);
    },
    [persistAgents],
  );

  const deleteAgent = useCallback(
    (index: number) => {
      persistAgents((prev) => prev.filter((_, i) => i !== index));
    },
    [persistAgents],
  );

  const clearAllSavedAgents = useCallback(() => {
    setSavedAgents([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // alias for convenience
  const clearAll = clearAllSavedAgents;

  return {
    savedAgents,
    saveAgent,
    deleteAgent,
    clearAll,
    // also expose these if you still need them elsewhere
    persistAgents,
    setSavedAgents,
    clearAllSavedAgents,
  };
}
