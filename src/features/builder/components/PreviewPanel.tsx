import { memo, useState } from "react";

import { ConfirmModal } from "../../../shared/ui/ConfirmModal";
import { useBuilderActions, useBuilderState } from "../state/BuilderContext";
import type { AgentCatalog } from "../types";

interface PreviewPanelProps {
  catalog: AgentCatalog;
}

export const PreviewPanel = memo(function PreviewPanel({
  catalog,
}: PreviewPanelProps) {
  const { draft, isValid, summary, validation } = useBuilderState();
  const { renameAgent, resetDraft } = useBuilderActions();
  const [isResetModalOpen, setResetModalOpen] = useState(false);
  const profile = catalog.agentProfiles.find(
    (item) => item.id === summary.selections.profileId,
  );
  const provider = catalog.providers.find(
    (item) => item.id === summary.selections.providerId,
  );
  const skills = catalog.skills.filter((item) =>
    summary.selections.skillIds.includes(item.id),
  );
  const layers = catalog.layers.filter((item) =>
    summary.selections.layerIds.includes(item.id),
  );

  return (
    <aside className="grid gap-3.5" aria-labelledby="preview-heading">
      <div className="flex items-center justify-between gap-3">
        <h2
          className="m-0 text-lg font-bold tracking-tight"
          id="preview-heading"
        >
          Agent Summary
        </h2>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${isValid ? "bg-[#22c55e1a] text-success border-[#22c55e33]" : "bg-surface-raised text-text-muted border-border"}`}
        >
          {isValid ? "✓ Ready" : "Incomplete"}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Left column — name, summary cards, metrics */}
        <div className="grid gap-4 content-start">
          <label className="grid gap-1.5 w-full" htmlFor="agent-name">
            <span className="text-sm font-semibold text-text-muted">
              Agent Name
            </span>
            <input
              className={`w-full px-3.5 py-2.5 border rounded-md bg-surface text-text-main text-sm transition-[border-color,box-shadow] duration-150 focus:border-accent focus:ring-2 focus:ring-accent-soft placeholder-text-soft ${validation.name ? "border-danger focus:border-danger focus:ring-danger-soft" : "border-border-strong"}`}
              autoComplete="off"
              id="agent-name"
              name="agentName"
              placeholder="Name the agent…"
              type="text"
              value={draft.agentName}
              onChange={(event) => renameAgent(event.target.value)}
              aria-invalid={Boolean(validation.name)}
              aria-describedby={
                validation.name ? "agent-name-error" : undefined
              }
            />
          </label>
          {validation.name ? (
            <p
              className="text-sm font-medium text-danger m-0"
              id="agent-name-error"
            >
              {validation.name}
            </p>
          ) : null}

          <div className="grid gap-3">
            <article className="grid gap-1 p-3.5 rounded-lg bg-surface-raised border border-border border-l-4 border-l-accent-profile">
              <p className="m-0 text-[0.68rem] font-bold uppercase tracking-wider text-accent-profile">
                Profile
              </p>
              <strong className="text-sm">
                {profile?.name ?? "Not selected"}
              </strong>
              <p className="m-0 text-xs text-text-soft line-clamp-2">
                {profile?.description ??
                  validation.profile ??
                  "Choose the role this agent is built for."}
              </p>
            </article>

            <article className="grid gap-1 p-3.5 rounded-lg bg-surface-raised border border-border border-l-4 border-l-accent-provider">
              <p className="m-0 text-[0.68rem] font-bold uppercase tracking-wider text-accent-provider">
                Provider
              </p>
              <strong className="text-sm">
                {provider?.name ?? "Not selected"}
              </strong>
              <p className="m-0 text-xs text-text-soft line-clamp-2">
                {provider?.description ??
                  validation.provider ??
                  "Select the model provider."}
              </p>
            </article>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col gap-1 p-3 rounded-md bg-surface border border-border items-center">
              <span className="text-xs text-text-soft uppercase tracking-wider font-semibold">
                Skills
              </span>
              <strong className="text-lg text-text-main">
                {summary.skillCount}
              </strong>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-md bg-surface border border-border items-center">
              <span className="text-xs text-text-soft uppercase tracking-wider font-semibold">
                Layers
              </span>
              <strong className="text-lg text-text-main">
                {summary.layerCount}
              </strong>
            </div>
            <div className="flex flex-col gap-1 p-3 rounded-md bg-surface border border-border items-center">
              <span className="text-xs text-text-soft uppercase tracking-wider font-semibold">
                Total
              </span>
              <strong className="text-lg text-text-main">
                {summary.blockCount}
              </strong>
            </div>
          </div>
        </div>

        {/* Right column — execution order, inspector */}
        <div className="grid gap-4 content-start">
          <div className="grid gap-3 p-4 rounded-lg bg-surface border border-border">
            <div className="flex items-center justify-between gap-2">
              <h3 className="m-0 text-[0.82rem] font-bold uppercase tracking-wider text-text-muted">
                Execution Order
              </h3>
              <span className="text-xs text-text-soft">
                {summary.blockCount > 0 ? "Live" : "Empty"}
              </span>
            </div>
            <ol className="m-0 p-0 list-none grid gap-2">
              {draft.blocks.map((block, index) => {
                const label =
                  block.kind === "profile"
                    ? profile?.name
                    : block.kind === "provider"
                      ? provider?.name
                      : block.kind === "skill"
                        ? skills.find((item) => item.id === block.refId)?.name
                        : layers.find((item) => item.id === block.refId)?.name;

                const colorMapping: Record<string, string> = {
                  profile: "text-accent-profile bg-accent-profile/10",
                  provider: "text-accent-provider bg-accent-provider/10",
                  skill: "text-accent-skill bg-accent-skill/10",
                  layer: "text-accent-layer bg-accent-layer/10",
                };

                return (
                  <li
                    key={block.id}
                    className="flex gap-3 items-center p-2 rounded-md bg-surface-raised border border-border"
                  >
                    <span
                      className={`flex items-center justify-center w-6 h-6 rounded-sm text-xs font-bold shrink-0 ${colorMapping[block.kind] || ""}`}
                    >
                      {index + 1}
                    </span>
                    <div className="grid gap-0.5">
                      <strong className="text-sm font-semibold truncate leading-tight">
                        {label ?? "Missing module"}
                      </strong>
                      <p className="m-0 text-xs text-text-soft uppercase tracking-wider font-semibold">
                        {block.kind}
                      </p>
                    </div>
                  </li>
                );
              })}
              {summary.blockCount === 0 && (
                <li className="text-sm text-text-soft text-center py-4 italic">
                  No modules added yet.
                </li>
              )}
            </ol>
          </div>

          <div className="grid gap-3 p-4 rounded-lg bg-surface border border-border">
            <div className="flex items-center justify-between gap-2">
              <h3 className="m-0 text-[0.82rem] font-bold uppercase tracking-wider text-text-muted">
                Inspector
              </h3>
              <span className="text-xs text-text-soft">
                {summary.selectedBlock ? "Focused" : "Idle"}
              </span>
            </div>
            {summary.selectedBlock ? (
              <p className="m-0 text-sm text-text-soft leading-relaxed">
                Selected:{" "}
                <strong className="text-text-main capitalize">
                  {summary.selectedBlock.kind}
                </strong>
                . Reorder in canvas or remove from the stack.
              </p>
            ) : (
              <p className="m-0 text-sm text-text-soft leading-relaxed italic">
                Select a module in the canvas to inspect it here.
              </p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              className="inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-150 bg-amber-950 text-amber-100 border border-amber-800 shadow-sm hover:bg-amber-900 hover:border-amber-700 hover:-translate-y-[1px]"
              onClick={() => setResetModalOpen(true)}
              type="button"
            >
              Reset Draft
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Reset Draft"
        message="Are you sure you want to clear the current blueprint? Your saved presets will remain intact."
        confirmText="Reset"
        confirmTone="warning"
        onConfirm={() => {
          setResetModalOpen(false);
          resetDraft();
        }}
        onCancel={() => setResetModalOpen(false)}
      />
    </aside>
  );
});
