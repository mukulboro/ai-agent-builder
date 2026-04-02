import { useEffect, useState } from "react";
import type { AgentData } from "../types";

export  function useAgentData() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(()=>{
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch('/data.json');
        if (!res.ok) throw new Error('Failed to fetch agent data');
        const data: AgentData = await res.json();
        setData(data);
      } catch {
        setError('Failed to fetch agent data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};
