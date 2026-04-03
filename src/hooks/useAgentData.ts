import { useState, useEffect, useCallback } from 'react';
import type { AgentData } from '../types';
import { agentService } from '../services/agentService';

export function useAgentData() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAPI = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const jsonData = await agentService.fetchInitialData();
      setData(jsonData);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAPI();
  }, [fetchAPI]);

  return { data, loading, error, fetchAPI };
}
