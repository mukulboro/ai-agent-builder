import { memo, useDeferredValue, useMemo, useState } from "react";

import { useBuilderActions, useBuilderState } from "../state/BuilderContext";
import type { AgentCatalog, BuilderBlockKind } from "../types";
import { LibraryCard } from "./LibraryCard";

interface ComponentLibraryProps {
  catalog: AgentCatalog;
}

type FilterTab = "all" | "profile" | "provider" | "skill" | "layer";

interface LibrarySectionItem {
  refId: string;
  title: string;
  meta: string;
  description: string;
  isSelected: boolean;
}

interface LibrarySection {
  id: BuilderBlockKind;
  title: string;
  items: LibrarySectionItem[];
}

const FILTER_LABELS: Record<FilterTab, string> = {
  all: "All",
  profile: "Profiles",
  provider: "Providers",
  skill: "Skills",
  layer: "Layers",
};

export const ComponentLibrary = memo(function ComponentLibrary({
  catalog,
}: ComponentLibraryProps)  {
  const {
    summary: { selections },
  } = useBuilderState();
  const { addBlock } = useBuilderActions();
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const sections = useMemo(() => {
    const matchesQuery = (value: string) =>
      value.toLowerCase().includes(deferredQuery);
    const showProfiles = activeFilter === "all" || activeFilter === "profile";
    const showProviders = activeFilter === "all" || activeFilter === "provider";
    const showSkills = activeFilter === "all" || activeFilter === "skill";
    const showLayers = activeFilter === "all" || activeFilter === "layer";

    const nextSections: LibrarySection[] = [
      {
        id: "profile",
        title: "Profiles",
        items: (showProfiles ? catalog.agentProfiles : [])
          .filter((profile) =>
            matchesQuery(`${profile.name} ${profile.description}`),
          )
          .map((profile) => ({
            refId: profile.id,
            title: profile.name,
            meta: "Profile",
            description: profile.description,
            isSelected: selections.profileId === profile.id,
          })),
      },
      {
        id: "provider",
        title: "Providers",
        items: (showProviders ? catalog.providers : [])
          .filter((provider) =>
            matchesQuery(
              `${provider.name} ${provider.tagline} ${provider.description}`,
            ),
          )
          .map((provider) => ({
            refId: provider.id,
            title: provider.name,
            meta: provider.tagline,
            description: provider.description,
            isSelected: selections.providerId === provider.id,
          })),
      },
      {
        id: "skill",
        title: "Skills",
        items: (showSkills ? catalog.skills : [])
          .filter((skill) =>
            matchesQuery(
              `${skill.name} ${skill.category} ${skill.description}`,
            ),
          )
          .map((skill) => ({
            refId: skill.id,
            title: skill.name,
            meta: skill.category,
            description: skill.description,
            isSelected: selections.skillIds.includes(skill.id),
          })),
      },
      {
        id: "layer",
        title: "Layers",
        items: (showLayers ? catalog.layers : [])
          .filter((layer) =>
            matchesQuery(`${layer.name} ${layer.type} ${layer.description}`),
          )
          .map((layer) => ({
            refId: layer.id,
            title: layer.name,
            meta: layer.type,
            description: layer.description,
            isSelected: selections.layerIds.includes(layer.id),
          })),
      },
    ];

    return nextSections.filter((section) => section.items.length > 0);
  }, [activeFilter, catalog, deferredQuery, selections]);

  return (
    <div className="contents" aria-labelledby="library-heading">
      <div className="grid gap-3 p-4 pb-3 sticky top-0 bg-bg-subtle z-10 border-b border-border">
        <label className="grid gap-1.5 w-full">
          <span className="sr-only">Search components</span>
          <input
            className="w-full px-3.5 py-2 border border-border-strong rounded-md bg-surface text-text-main text-sm transition-[border-color,box-shadow] duration-150 focus:border-accent focus:ring-2 focus:ring-accent-soft placeholder-text-soft"
            autoComplete="off"
            id="library-heading"
            name="componentSearch"
            placeholder="Search components…"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="flex gap-1.5 flex-wrap" aria-label="Component categories">
          {Object.entries(FILTER_LABELS).map(([value, label]) => {
            const isActive = activeFilter === value;
            return (
              <button
                key={value}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-out border ${isActive ? "bg-accent text-white border-accent" : "bg-surface text-text-soft border-border hover:bg-surface-raised hover:text-text-muted hover:border-border-strong"}`}
                onClick={() => setActiveFilter(value as FilterTab)}
                type="button"
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 p-4 flex-1">
        <div className="grid gap-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className="grid gap-2.5"
              aria-labelledby={`${section.id}-heading`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 id={`${section.id}-heading`} className="m-0 text-xs font-bold uppercase tracking-wider text-text-muted">{section.title}</h3>
                <span className="text-xs text-text-soft">{section.items.length}</span>
              </div>

              <div className="grid gap-2">
                {section.items.map((item) => (
                  <LibraryCard
                    key={item.refId}
                    description={item.description}
                    isSelected={item.isSelected}
                    kind={section.id}
                    meta={item.meta}
                    refId={item.refId}
                    title={item.title}
                    onAdd={addBlock}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
});
