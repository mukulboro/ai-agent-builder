import { memo } from "react";

import { useBuilderActions, useBuilderState } from "../state/BuilderContext";
import { SessionTicker } from "./SessionTicker";

interface BuilderHeaderProps {
  isLoading: boolean;
  onReload: () => void;
}

export const BuilderHeader = memo(function BuilderHeader({
  isLoading,
  onReload,
}: BuilderHeaderProps) {
  const { announcement, isDirty } = useBuilderState();
  const { saveAgent } = useBuilderActions();

  return (
    <header className="col-span-full flex items-center gap-4 px-6 py-3 bg-surface border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-2.5 mr-auto">
        <div
          className="w-8 h-8 rounded-sm bg-gradient-to-br from-accent to-accent-layer flex items-center justify-center text-white font-extrabold text-[0.85rem]"
          aria-hidden="true"
        >
          AI
        </div>
        <h1 className="m-0 text-[1.05rem] font-bold tracking-tight bg-gradient-to-br from-[#e2e8f0] to-[#818cf8] bg-clip-text text-transparent">
          Agent Builder
        </h1>
      </div>

      <div className="flex items-center gap-3 ml-2">
        <span
          className={`text-[0.82rem] flex items-center ${isDirty ? "text-text-main before:content-[''] before:inline-block before:w-[7px] before:h-[7px] before:mr-1.5 before:rounded-full before:bg-accent" : "text-text-soft"}`}
        >
          {isDirty ? "Draft in Progress" : "No Draft"}
        </span>
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>

      <SessionTicker />

      <button
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[0.85rem] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-blue-950 text-blue-100 border border-blue-800 shadow-sm hover:bg-blue-900 hover:border-blue-700 hover:-translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed"
        onClick={onReload}
        type="button"
        aria-label={isLoading ? "Refreshing catalog" : "Reload catalog"}
      >
        <svg
          fill="none"
          height="14"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="14"
          aria-hidden="true"
        >
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
        {isLoading ? "Refreshing…" : "Reload"}
      </button>

      <button
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[0.85rem] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-emerald-950 text-emerald-100 border border-emerald-800 shadow-sm hover:bg-emerald-900 hover:border-emerald-700 hover:-translate-y-[1px] disabled:opacity-40 disabled:cursor-not-allowed"
        onClick={saveAgent}
        type="button"
      >
        <svg
          fill="none"
          height="14"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width="14"
          aria-hidden="true"
        >
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
          <polyline points="17 21 17 13 7 13 7 21" />
          <polyline points="7 3 7 8 15 8" />
        </svg>
        Save Agent
      </button>
    </header>
  );
});
