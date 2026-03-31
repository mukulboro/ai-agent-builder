import { createContext, useContext } from "react";
import type { ReactNode } from "react";

import {
  type BuilderSessionCommands,
  type BuilderSessionState,
  useBuilderSession,
} from "./useBuilderSession";

const BuilderStateContext = createContext<BuilderSessionState | null>(null);
const BuilderActionsContext = createContext<BuilderSessionCommands | null>(null);

export function BuilderProvider({ children }: { children: ReactNode }) {
  const { commands, state } = useBuilderSession();

  return (
    <BuilderStateContext.Provider value={state}>
      <BuilderActionsContext.Provider value={commands}>
        {children}
      </BuilderActionsContext.Provider>
    </BuilderStateContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBuilderState(): BuilderSessionState {
  const context = useContext(BuilderStateContext);
  if (!context) {
    throw new Error("useBuilderState must be used inside BuilderProvider.");
  }

  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBuilderActions(): BuilderSessionCommands {
  const context = useContext(BuilderActionsContext);
  if (!context) {
    throw new Error("useBuilderActions must be used inside BuilderProvider.");
  }

  return context;
}
