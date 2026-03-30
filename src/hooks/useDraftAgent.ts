import { useCallback, useReducer } from "react";
import { draftReducer, INITIAL_DRAFT } from "../store/draftReducer";
import type { SavedAgent } from "../types";

export function useDraftAgent() {
  const [draft, dispatch] = useReducer(draftReducer, INITIAL_DRAFT);

  const setProfile = useCallback((id: string) => {
    dispatch({ type: "SET_PROFILE", id });
  }, []);

  const addSkill = useCallback((id: string) => {
    dispatch({ type: "ADD_SKILL", id });
  }, []);

  const removeSkill = useCallback((id: string) => {
    dispatch({ type: "REMOVE_SKILL", id });
  }, []);

  const addLayer = useCallback((id: string) => {
    dispatch({ type: "ADD_LAYER", id });
  }, []);

  const removeLayer = useCallback((id: string) => {
    dispatch({ type: "REMOVE_LAYER", id });
  }, []);

  const setProvider = useCallback((provider: string) => {
    dispatch({ type: "SET_PROVIDER", provider });
  }, []);

  const setName = useCallback((name: string) => {
    dispatch({ type: "SET_NAME", name });
  }, []);

  const loadAgent = useCallback((agent: SavedAgent) => {
    dispatch({
      type: "LOAD_AGENT",
      agent: { ...agent, agentName: agent.name },
    });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  return {
    draft,
    dispatch,
    setProfile,
    addSkill,
    removeSkill,
    addLayer,
    removeLayer,
    setProvider,
    setName,
    loadAgent,
    reset,
  };
}
