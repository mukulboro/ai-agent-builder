import { memo, useState } from "react";

import { ConfirmModal } from "../../../shared/ui/ConfirmModal";
import { useBuilderActions, useBuilderState } from "../state/BuilderContext";
import { formatSavedAt, summarizeDraft } from "../lib/builder";
import type { AgentCatalog } from "../types";

interface SavedAgentsPanelProps {
  catalog: AgentCatalog;
}

export const SavedAgentsPanel = memo(function SavedAgentsPanel({
  catalog,
}: SavedAgentsPanelProps) {
  const { savedAgents } = useBuilderState();
  const { clearSavedAgents, deleteSavedAgent, openSavedAgent } =
    useBuilderActions();

  const [agentToDelete, setAgentToDelete] = useState<string | null>(null);
  const [isClearAllModalOpen, setClearAllModalOpen] = useState(false);

  if (savedAgents.length === 0) {
    return (
      <section className="grid gap-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="m-0 text-[0.68rem] font-bold tracking-wider uppercase">
              Saved Presets
            </p>
            <h2 className="m-0 text-lg font-bold tracking-tight">
              No saved agents yet
            </h2>
          </div>
          <p className="text-sm text-text-soft">
            Saved configurations appear here for quick reuse.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="grid gap-3.5" aria-labelledby="saved-heading">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="m-0 text-[0.68rem] font-bold tracking-wider uppercase">
            Saved Presets
          </p>
          <h2
            className="m-0 text-lg font-bold tracking-tight"
            id="saved-heading"
          >
            Saved agents
          </h2>
        </div>
        <button
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-[0.85rem] font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-rose-950 text-rose-100 border border-rose-800 shadow-sm hover:bg-rose-900 hover:border-rose-700 hover:-translate-y-[1px]"
          onClick={() => setClearAllModalOpen(true)}
          type="button"
        >
          Clear All
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {savedAgents.map((agent) => {
          const summary = summarizeDraft({
            agentName: agent.name,
            blocks: agent.blocks,
          });
          const profile = catalog.agentProfiles.find(
            (item) => item.id === summary.selections.profileId,
          );
          const provider = catalog.providers.find(
            (item) => item.id === summary.selections.providerId,
          );

          return (
            <article
              className="grid gap-2 p-3.5 rounded-lg bg-surface border border-border transition-[background-color,border-color,box-shadow] duration-150 hover:bg-surface-raised hover:border-border-strong hover:shadow-sm"
              key={agent.id}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="m-0 text-[0.68rem] font-bold tracking-wider uppercase text-text-muted">
                    Preset
                  </p>
                  <h3 className="m-0 text-[0.88rem] font-semibold">
                    {agent.name}
                  </h3>
                </div>
                <span className="text-xs text-text-soft">
                  {formatSavedAt(agent.updatedAt)}
                </span>
              </div>
              <p className="m-0 text-sm text-text-soft">
                {profile?.name ?? "No profile"} ·{" "}
                {provider?.name ?? "No provider"}
              </p>
              <div className="flex gap-2 text-[0.75rem] text-text-soft font-medium mt-1">
                <span className="bg-bg-subtle px-2 py-0.5 rounded-md border border-border">
                  {summary.skillCount} skills
                </span>
                <span className="bg-bg-subtle px-2 py-0.5 rounded-md border border-border">
                  {summary.layerCount} layers
                </span>
                <span className="bg-bg-subtle px-2 py-0.5 rounded-md border border-border">
                  {summary.blockCount} modules
                </span>
              </div>
              <div className="flex items-center justify-end gap-2 mt-2">
                <button
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-blue-950 text-blue-100 border border-blue-800 shadow-sm hover:bg-blue-900 hover:border-blue-700 hover:-translate-y-[1px]"
                  onClick={() => openSavedAgent(agent.id)}
                  type="button"
                >
                  Load
                </button>
                <button
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out bg-rose-950 text-rose-100 border border-rose-800 shadow-sm hover:bg-rose-900 hover:border-rose-700 hover:-translate-y-[1px]"
                  onClick={() => setAgentToDelete(agent.id)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <ConfirmModal
        isOpen={isClearAllModalOpen}
        title="Clear All Presets"
        message="Are you sure you want to delete all saved agent configurations? This action cannot be undone."
        confirmText="Clear All"
        confirmTone="danger"
        onConfirm={() => {
          setClearAllModalOpen(false);
          clearSavedAgents();
        }}
        onCancel={() => setClearAllModalOpen(false)}
      />

      <ConfirmModal
        isOpen={agentToDelete !== null}
        title="Delete Preset"
        message="Are you sure you want to delete this agent configuration?"
        confirmText="Delete"
        confirmTone="danger"
        onConfirm={() => {
          if (agentToDelete) {
            deleteSavedAgent(agentToDelete);
          }
          setAgentToDelete(null);
        }}
        onCancel={() => setAgentToDelete(null)}
      />
    </section>
  );
});
