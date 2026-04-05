import { useEffect, useState } from "react";

export function useFetch() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fetchAPI = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network delay and randomness (1 to 3 seconds)
      const delay = Math.floor(Math.random() * 2000) + 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      const response = await fetch("/data.json");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData: AgentData = await response.json();
      setData(jsonData);
    } catch (err: unknown) {
      console.error("Error fetching data:", err);
      setError((err as Error).message || "Failed to fetch agent data");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on initial component mount
  useEffect(() => {
    fetchAPI();
  }, []);
  return {
    data,
    loading,
    error,
    refetch: fetchAPI,
  };
}
