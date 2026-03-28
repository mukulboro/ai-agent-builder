import {
  DndContext,
  PointerSensor,
  type DragEndEvent,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";

interface AgentProfile {
  id: string;
  name: string;
  description: string;
}

interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
}

interface Layer {
  id: string;
  name: string;
  type: string;
  description: string;
}

interface AgentData {
  agentProfiles: AgentProfile[];
  skills: Skill[];
  layers: Layer[];
}

interface SavedAgent {
  id: string;
  name: string;
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider: string;
  savedAt: string;
}

const STORAGE_KEY = "savedAgentsV2";
const PROVIDERS = ["Gemini", "ChatGPT", "Kimi", "Claude", "DeepSeek"];

type BuilderKind = "skill" | "layer";

interface DraggableData {
  kind: BuilderKind;
  itemId: string;
  source: "catalog" | "selected";
}

interface CatalogItemProps {
  kind: BuilderKind;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  onAdd: (id: string) => void;
}

interface SortableSelectedItemProps {
  kind: BuilderKind;
  id: string;
  title: string;
  subtitle: string;
  onRemove: (id: string) => void;
}

interface DropZoneProps {
  zoneId: string;
  label: string;
  helper: string;
  children?: React.ReactNode;
  variant?: "regular" | "danger";
}

const makeCatalogId = (kind: BuilderKind, id: string) =>
  `${kind}:catalog:${id}`;
const makeSelectedId = (kind: BuilderKind, id: string) =>
  `${kind}:selected:${id}`;
const makeDropId = (kind: BuilderKind) => `drop:${kind}`;
const makeTrashId = (kind: BuilderKind) => `trash:${kind}`;

const parseDnDId = (value: string) => {
  const [kind, source, itemId] = value.split(":");
  if (!kind || !source || !itemId) {
    return null;
  }

  return {
    kind: kind as BuilderKind,
    source: source as DraggableData["source"],
    itemId,
  };
};

function CatalogItem({
  kind,
  id,
  title,
  subtitle,
  description,
  onAdd,
}: CatalogItemProps) {
  const draggableId = makeCatalogId(kind, id);
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: draggableId,
      data: {
        kind,
        itemId: id,
        source: "catalog",
      } satisfies DraggableData,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`catalog-item${isDragging ? " dragging" : ""}`}
      {...attributes}
      {...listeners}
    >
      <header>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </header>
      <p>{description}</p>
      <button type="button" className="chip-button" onClick={() => onAdd(id)}>
        Add
      </button>
    </article>
  );
}

function SortableSelectedItem({
  kind,
  id,
  title,
  subtitle,
  onRemove,
}: SortableSelectedItemProps) {
  const sortableId = makeSelectedId(kind, id);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: sortableId,
    data: {
      kind,
      itemId: id,
      source: "selected",
    } satisfies DraggableData,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`selected-item${isDragging ? " dragging" : ""}`}
    >
      <button
        type="button"
        className="grabber"
        aria-label="Reorder item"
        {...attributes}
        {...listeners}
      >
        ::
      </button>
      <div className="selected-item-copy">
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>
      <button
        type="button"
        className="danger-ghost icon-only"
        aria-label={`Remove ${title}`}
        title="Remove"
        onClick={() => onRemove(id)}
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 7h2v8h-2v-8zm4 0h2v8h-2v-8zM8 10h2v8H8v-8z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}

function DropZone({
  zoneId,
  label,
  helper,
  children,
  variant = "regular",
}: DropZoneProps) {
  const { isOver, setNodeRef } = useDroppable({ id: zoneId });

  return (
    <div
      ref={setNodeRef}
      className={`drop-zone ${variant} ${isOver ? "is-over" : ""}`}
    >
      <header>
        <h3>{label}</h3>
        <p>{helper}</p>
      </header>
      {children}
    </div>
  );
}

function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  const [selectedProfile, setSelectedProfile] = useState("");
  const [selectedProvider, setSelectedProvider] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLayers, setSelectedLayers] = useState<string[]>([]);
  const [agentName, setAgentName] = useState("");
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/data.json", { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Failed to load configuration (${response.status}).`);
      }

      const nextData: AgentData = await response.json();
      setData(nextData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unknown error while loading data.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  useEffect(() => {
    const rawSavedAgents = localStorage.getItem(STORAGE_KEY);
    if (!rawSavedAgents) {
      return;
    }

    try {
      const parsed = JSON.parse(rawSavedAgents) as SavedAgent[];
      setSavedAgents(Array.isArray(parsed) ? parsed : []);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAgents));
  }, [savedAgents]);

  const profileById = useMemo(() => {
    const profiles = data?.agentProfiles ?? [];
    return new Map(profiles.map((profile) => [profile.id, profile]));
  }, [data]);

  const skillById = useMemo(() => {
    const skills = data?.skills ?? [];
    return new Map(skills.map((skill) => [skill.id, skill]));
  }, [data]);

  const layerById = useMemo(() => {
    const layers = data?.layers ?? [];
    return new Map(layers.map((layer) => [layer.id, layer]));
  }, [data]);

  const availableSkills = useMemo(
    () =>
      (data?.skills ?? []).filter(
        (skill) => !selectedSkills.includes(skill.id),
      ),
    [data, selectedSkills],
  );

  const availableLayers = useMemo(
    () =>
      (data?.layers ?? []).filter(
        (layer) => !selectedLayers.includes(layer.id),
      ),
    [data, selectedLayers],
  );

  const selectedProfileData = selectedProfile
    ? profileById.get(selectedProfile)
    : undefined;

  const addSkill = useCallback((id: string) => {
    setSelectedSkills((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const addLayer = useCallback((id: string) => {
    setSelectedLayers((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeSkill = useCallback((id: string) => {
    setSelectedSkills((prev) => prev.filter((currentId) => currentId !== id));
  }, []);

  const removeLayer = useCallback((id: string) => {
    setSelectedLayers((prev) => prev.filter((currentId) => currentId !== id));
  }, []);

  const clearSkills = useCallback(() => {
    setSelectedSkills([]);
  }, []);

  const clearLayers = useCallback(() => {
    setSelectedLayers([]);
  }, []);

  const clearDraft = useCallback(() => {
    setAgentName("");
    setSelectedProfile("");
    setSelectedProvider("");
    setSelectedSkills([]);
    setSelectedLayers([]);
  }, []);

  const saveAgent = useCallback(() => {
    const trimmedName = agentName.trim();
    if (!trimmedName) {
      window.alert("Please name your agent before saving.");
      return;
    }

    const nextAgent: SavedAgent = {
      id: crypto.randomUUID(),
      name: trimmedName,
      profileId: selectedProfile,
      provider: selectedProvider,
      skillIds: selectedSkills,
      layerIds: selectedLayers,
      savedAt: new Date().toISOString(),
    };

    setSavedAgents((prev) => [nextAgent, ...prev]);
    setAgentName("");
  }, [
    agentName,
    selectedLayers,
    selectedProfile,
    selectedProvider,
    selectedSkills,
  ]);

  const loadAgent = useCallback((agent: SavedAgent) => {
    setAgentName(agent.name);
    setSelectedProfile(agent.profileId);
    setSelectedProvider(agent.provider);
    setSelectedSkills(agent.skillIds);
    setSelectedLayers(agent.layerIds);
  }, []);

  const removeAgent = useCallback((id: string) => {
    setSavedAgents((prev) => prev.filter((agent) => agent.id !== id));
  }, []);

  const onDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over) {
        return;
      }

      const activeParsed = parseDnDId(String(active.id));
      if (!activeParsed) {
        return;
      }

      const overId = String(over.id);
      const overParsed = parseDnDId(overId);

      if (activeParsed.kind === "skill") {
        if (
          overId === makeDropId("skill") &&
          activeParsed.source === "catalog"
        ) {
          addSkill(activeParsed.itemId);
          return;
        }

        if (
          overId === makeTrashId("skill") &&
          activeParsed.source === "selected"
        ) {
          removeSkill(activeParsed.itemId);
          return;
        }

        if (
          activeParsed.source === "selected" &&
          overParsed?.kind === "skill" &&
          overParsed.source === "selected"
        ) {
          setSelectedSkills((prev) => {
            const oldIndex = prev.indexOf(activeParsed.itemId);
            const newIndex = prev.indexOf(overParsed.itemId);
            if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
              return prev;
            }
            return arrayMove(prev, oldIndex, newIndex);
          });
        }
      }

      if (activeParsed.kind === "layer") {
        if (
          overId === makeDropId("layer") &&
          activeParsed.source === "catalog"
        ) {
          addLayer(activeParsed.itemId);
          return;
        }

        if (
          overId === makeTrashId("layer") &&
          activeParsed.source === "selected"
        ) {
          removeLayer(activeParsed.itemId);
          return;
        }

        if (
          activeParsed.source === "selected" &&
          overParsed?.kind === "layer" &&
          overParsed.source === "selected"
        ) {
          setSelectedLayers((prev) => {
            const oldIndex = prev.indexOf(activeParsed.itemId);
            const newIndex = prev.indexOf(overParsed.itemId);
            if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
              return prev;
            }
            return arrayMove(prev, oldIndex, newIndex);
          });
        }
      }
    },
    [addLayer, addSkill, removeLayer, removeSkill],
  );

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="hero">
        <p className="eyebrow">AI Agent Blueprint Lab</p>
        <h1>
          Design agents with drag-and-drop flow instead of endless dropdowns.
        </h1>
        <p className="hero-copy">
          Pick a profile, choose a model provider, then drag skills and
          behavioral layers into your stack. Reorder priorities by dragging
          chips up and down.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => void fetchData()}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "Refresh Configuration"}
          </button>
          <button type="button" className="ghost-button" onClick={clearDraft}>
            Reset Draft
          </button>
          <span className="meta">
            {lastUpdated ? `Last sync: ${lastUpdated}` : "Sync pending"}
          </span>
          <a
            className="cv-link"
            href="/cv.html"
            target="_blank"
            rel="noreferrer"
          >
            View CV PDF
          </a>
        </div>

        {error ? <p className="error-banner">{error}</p> : null}
      </header>

      {!data && loading ? (
        <p className="loading-banner">Loading builder configuration...</p>
      ) : null}

      {data ? (
        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <main className="builder-grid">
            <section className="panel panel-core">
              <h2>1. Core Identity</h2>
              <p className="section-copy">
                Choose a base profile and provider, then name your agent
                concept.
              </p>

              <div className="profile-grid">
                {data.agentProfiles.map((profile) => {
                  const isSelected = selectedProfile === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      className={`profile-card ${isSelected ? "selected" : ""}`}
                      onClick={() => setSelectedProfile(profile.id)}
                    >
                      <strong>{profile.name}</strong>
                      <p>{profile.description}</p>
                    </button>
                  );
                })}
              </div>

              <div
                className="provider-list"
                role="radiogroup"
                aria-label="AI Provider"
              >
                {PROVIDERS.map((provider) => (
                  <button
                    key={provider}
                    type="button"
                    className={`provider-pill ${selectedProvider === provider ? "selected" : ""}`}
                    onClick={() => setSelectedProvider(provider)}
                  >
                    {provider}
                  </button>
                ))}
              </div>

              <label className="name-input">
                <span>Agent Name</span>
                <input
                  type="text"
                  value={agentName}
                  onChange={(event) => setAgentName(event.target.value)}
                  placeholder="Examples: Support Ops Wingman"
                />
              </label>

              <div className="summary-card">
                <h3>Live Summary</h3>
                <p>
                  <strong>Profile:</strong>{" "}
                  {selectedProfileData?.name ?? "Unassigned"}
                </p>
                <p>
                  <strong>Provider:</strong> {selectedProvider || "Unassigned"}
                </p>
                <p>
                  <strong>Skills:</strong> {selectedSkills.length}
                </p>
                <p>
                  <strong>Layers:</strong> {selectedLayers.length}
                </p>
              </div>

              <button
                type="button"
                className="primary-button wide"
                onClick={saveAgent}
              >
                Save Agent Blueprint
              </button>
            </section>

            <div className="builder-right-stack">
              <section className="panel">
                <div className="section-heading-row">
                  <h2>2. Build Skill Stack</h2>
                  <button
                    type="button"
                    className="clear-icon-button"
                    onClick={clearSkills}
                    disabled={selectedSkills.length === 0}
                    aria-label="Clear all selected skills"
                    title="Clear all"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 7h2v8h-2v-8zm4 0h2v8h-2v-8zM8 10h2v8H8v-8z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </div>
                <p className="section-copy">
                  Drag skills from the left catalog into the selection zone.
                </p>

                <div className="drag-layout">
                  <div className="catalog-list">
                    {availableSkills.map((skill) => (
                      <CatalogItem
                        key={skill.id}
                        kind="skill"
                        id={skill.id}
                        title={skill.name}
                        subtitle={skill.category}
                        description={skill.description}
                        onAdd={addSkill}
                      />
                    ))}
                    {availableSkills.length === 0 ? (
                      <p className="empty-note">All skills selected.</p>
                    ) : null}
                  </div>

                  <DropZone
                    zoneId={makeDropId("skill")}
                    label="Skill Stack"
                    helper="Drop to include and drag to reprioritize."
                  >
                    <SortableContext
                      items={selectedSkills.map((id) =>
                        makeSelectedId("skill", id),
                      )}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="selected-list">
                        {selectedSkills.map((skillId) => {
                          const skill = skillById.get(skillId);
                          if (!skill) {
                            return null;
                          }

                          return (
                            <SortableSelectedItem
                              key={skill.id}
                              kind="skill"
                              id={skill.id}
                              title={skill.name}
                              subtitle={skill.category}
                              onRemove={removeSkill}
                            />
                          );
                        })}
                        {selectedSkills.length === 0 ? (
                          <p className="empty-note">No skills selected yet.</p>
                        ) : null}
                      </div>
                    </SortableContext>
                  </DropZone>
                </div>

                <DropZone
                  zoneId={makeTrashId("skill")}
                  label="Skill Removal Zone"
                  helper="Drop a selected skill here to remove it quickly."
                  variant="danger"
                />
              </section>

              <section className="panel">
                <div className="section-heading-row">
                  <h2>3. Compose Personality Layers</h2>
                  <button
                    type="button"
                    className="clear-icon-button"
                    onClick={clearLayers}
                    disabled={selectedLayers.length === 0}
                    aria-label="Clear all selected layers"
                    title="Clear all"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 7h2v8h-2v-8zm4 0h2v8h-2v-8zM8 10h2v8H8v-8z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                </div>
                <p className="section-copy">
                  Blend reasoning, context, and style layers to shape agent
                  behavior.
                </p>

                <div className="drag-layout">
                  <div className="catalog-list">
                    {availableLayers.map((layer) => (
                      <CatalogItem
                        key={layer.id}
                        kind="layer"
                        id={layer.id}
                        title={layer.name}
                        subtitle={layer.type}
                        description={layer.description}
                        onAdd={addLayer}
                      />
                    ))}
                    {availableLayers.length === 0 ? (
                      <p className="empty-note">All layers selected.</p>
                    ) : null}
                  </div>

                  <DropZone
                    zoneId={makeDropId("layer")}
                    label="Layer Stack"
                    helper="Drag in layers and sort by importance from top to bottom."
                  >
                    <SortableContext
                      items={selectedLayers.map((id) =>
                        makeSelectedId("layer", id),
                      )}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="selected-list">
                        {selectedLayers.map((layerId) => {
                          const layer = layerById.get(layerId);
                          if (!layer) {
                            return null;
                          }

                          return (
                            <SortableSelectedItem
                              key={layer.id}
                              kind="layer"
                              id={layer.id}
                              title={layer.name}
                              subtitle={layer.type}
                              onRemove={removeLayer}
                            />
                          );
                        })}
                        {selectedLayers.length === 0 ? (
                          <p className="empty-note">No layers selected yet.</p>
                        ) : null}
                      </div>
                    </SortableContext>
                  </DropZone>
                </div>

                <DropZone
                  zoneId={makeTrashId("layer")}
                  label="Layer Removal Zone"
                  helper="Drop a selected layer here to remove it quickly."
                  variant="danger"
                />
              </section>
            </div>
          </main>
        </DndContext>
      ) : null}

      {savedAgents.length > 0 ? (
        <section className="saved-panel">
          <div className="saved-header">
            <h2>Saved Blueprints</h2>
            <button
              type="button"
              className="ghost-button"
              onClick={() => setSavedAgents([])}
            >
              Clear All
            </button>
          </div>

          <div className="saved-grid">
            {savedAgents.map((agent) => (
              <article key={agent.id} className="saved-card">
                <header>
                  <h3>{agent.name}</h3>
                  <span>{new Date(agent.savedAt).toLocaleString()}</span>
                </header>
                <p>
                  <strong>Profile:</strong>{" "}
                  {profileById.get(agent.profileId)?.name || "Unassigned"}
                </p>
                <p>
                  <strong>Provider:</strong> {agent.provider || "Unassigned"}
                </p>
                <p>
                  <strong>Skills:</strong> {agent.skillIds.length}
                </p>
                <p>
                  <strong>Layers:</strong> {agent.layerIds.length}
                </p>
                <div className="saved-actions">
                  <button
                    type="button"
                    className="primary-button"
                    onClick={() => loadAgent(agent)}
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    className="danger-ghost"
                    onClick={() => removeAgent(agent.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default App;
