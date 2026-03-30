import { useState, useCallback, useEffect } from "react";
import type { AgentData } from "../types";
import { getAgentData } from "../api";

interface UseFetchDataReturn {
  data: AgentData | null;
  loading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
}

export function useFetchData(): UseFetchDataReturn {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const agentData = await getAgentData();
      setData(agentData);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to load configuration",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, error, fetch };
}
