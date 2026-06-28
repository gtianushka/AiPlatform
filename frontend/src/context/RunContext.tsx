import { createContext, useContext, type ReactNode } from "react";
import { useAgentRun } from "@/hooks/useAgentRun";

type RunContextValue = ReturnType<typeof useAgentRun>;

const RunContext = createContext<RunContextValue | null>(null);

export function RunProvider({
  value,
  children,
}: {
  value: RunContextValue;
  children: ReactNode;
}) {
  return <RunContext.Provider value={value}>{children}</RunContext.Provider>;
}

export function useRun(): RunContextValue {
  const context = useContext(RunContext);
  if (!context) {
    throw new Error("useRun must be used within RunProvider");
  }
  return context;
}
