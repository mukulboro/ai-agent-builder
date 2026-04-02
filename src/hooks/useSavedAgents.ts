import { useEffect, useState } from "react";
import type { SavedAgent } from "../types.ts";

export function useSavedAgents() {
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>(() => {
    const saved = localStorage.getItem("savedAgents");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        console.error("Failed to parse saved agents");
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("savedAgents", JSON.stringify(savedAgents));
  }, [savedAgents]);

  const saveAgents = (agents: SavedAgent[]) => {
    setSavedAgents(agents);
    localStorage.setItem("savedAgents", JSON.stringify(agents));
  };

  return { savedAgents, saveAgents };
}
