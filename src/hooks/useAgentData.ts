import { useQuery } from '@tanstack/react-query';
import type { AgentData } from '../types';

const fetchAgentData = async (): Promise<AgentData> => {
  const response = await fetch('/data.json');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useAgentData = () => {
  return useQuery({
    queryKey: ['agentConfig'],
    queryFn: fetchAgentData,
  });
};
