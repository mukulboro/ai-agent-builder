import type { TAgentFetchData } from "../store/agentDataStore";

export const fetchAPI = async (): Promise<TAgentFetchData> => {
  await new Promise((r) => setTimeout(r, Math.random() * 2000 + 1000));
  const res = await fetch("/data.json");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
};
