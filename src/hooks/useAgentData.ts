import { useState, useEffect } from 'react';

// Define the types based on data.json
export interface AgentProfile {
  id: string;
  name: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface Layer {
  id: string;
  name: string;
  type: string;
  description: string;
}

export interface AgentData {
  agentProfiles: AgentProfile[];
  skills: Skill[];
  layers: Layer[];
}

export function useAgentData() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network delay and randomness (1 to 2 seconds instead of 3 for better UX)
      const delay = Math.floor(Math.random() * 1000) + 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      const response = await fetch('/data.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData: AgentData = await response.json();
      setData(jsonData);
    } catch (err: any) {
      console.error('Error fetching data:', err);
      setError(err.message || 'Failed to fetch agent data');
    } finally {
      setLoading(false);
    }
  };

  // Fetch data ONLY on initial component mount to fix performance bug
  useEffect(() => {
    fetchAPI();
  }, []);

  return { data, loading, error, refetch: fetchAPI };
}
