import React, { createContext, useContext, type ReactNode } from 'react';
import { useAgentBuilder } from '../hooks/useAgentBuilder';
import type { AgentBuilderContextType } from '../types';

const AgentBuilderContext = createContext<AgentBuilderContextType | null>(null);

export const AgentBuilderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value = useAgentBuilder();
  return (
    <AgentBuilderContext.Provider value={value}>
      {children}
    </AgentBuilderContext.Provider>
  );
};

export const useAgentBuilderContext = () => {
  const context = useContext(AgentBuilderContext);
  if (!context) {
    throw new Error('useAgentBuilderContext must be used within an AgentBuilderProvider');
  }
  return context;
};
