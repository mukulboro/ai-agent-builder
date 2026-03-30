import {
  useState,
  useEffect,
  useCallback,
  useReducer,
  useRef,
  memo,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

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
  name: string;
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider: string;
}

// ─── Draft state via useReducer ───────────────────────────────────────────────
// Replacing 5 separate useState calls for the builder form with a single
// useReducer. Benefits:
//   - Related state is co-located and updated atomically
//   - Eliminates the stale-closure risk in handleSaveAgent, which previously
//     closed over 5 independently-updating values in a useCallback dep array
//   - State transitions are explicit, named, and easy to test

interface DraftState {
  profileId: string;
  skillIds: string[];
  layerIds: string[];
  provider: string;
  agentName: string;
}

type DraftAction =
  | { type: "SET_PROFILE"; id: string }
  | { type: "ADD_SKILL"; id: string }
  | { type: "REMOVE_SKILL"; id: string }
  | { type: "ADD_LAYER"; id: string }
  | { type: "REMOVE_LAYER"; id: string }
  | { type: "SET_PROVIDER"; provider: string }
  | { type: "SET_NAME"; name: string }
  | { type: "LOAD_AGENT"; agent: SavedAgent }
  | { type: "RESET" };

const INITIAL_DRAFT: DraftState = {
  profileId: "",
  skillIds: [],
  layerIds: [],
  provider: "",
  agentName: "",
};

function draftReducer(state: DraftState, action: DraftAction): DraftState {
  switch (action.type) {
    case "SET_PROFILE":
      return {
        ...state,
        profileId: state.profileId === action.id ? "" : action.id,
      };
    case "ADD_SKILL":
      return state.skillIds.includes(action.id)
        ? state
        : { ...state, skillIds: [...state.skillIds, action.id] };
    case "REMOVE_SKILL":
      return {
        ...state,
        skillIds: state.skillIds.filter((id) => id !== action.id),
      };
    case "ADD_LAYER":
      return state.layerIds.includes(action.id)
        ? state
        : { ...state, layerIds: [...state.layerIds, action.id] };
    case "REMOVE_LAYER":
      return {
        ...state,
        layerIds: state.layerIds.filter((id) => id !== action.id),
      };
    case "SET_PROVIDER":
      return {
        ...state,
        provider: state.provider === action.provider ? "" : action.provider,
      };
    case "SET_NAME":
      return { ...state, agentName: action.name };
    case "LOAD_AGENT":
      return {
        profileId: action.agent.profileId,
        skillIds: action.agent.skillIds,
        layerIds: action.agent.layerIds,
        provider: action.agent.provider,
        agentName: action.agent.name,
      };
    case "RESET":
      return INITIAL_DRAFT;
    default:
      return state;
  }
}

// ─── Module-level constants ───────────────────────────────────────────────────
// These never change. Keeping them outside the component prevents new object
// references on every render, which would break React.memo comparisons on child
// components that receive them as props.

const CATEGORY_COLOR: Record<string, string> = {
  Research: "#6af7c8",
  Engineering: "#7c6af7",
  Analytics: "#f7c86a",
  Creative: "#f76a8a",
  Communication: "#6ab4f7",
};

const LAYER_TYPE_COLOR: Record<string, string> = {
  Tone: "#f76a8a",
  Personality: "#7c6af7",
  Reasoning: "#6af7c8",
};

const PROVIDERS = ["Claude", "ChatGPT", "Gemini", "DeepSeek", "Kimi"] as const;

// ─── Mock data ────────────────────────────────────────────────────────────────
// Swap the fetchData body for a real fetch('/data.json') in production.

const MOCK_DATA: AgentData = {
  agentProfiles: [
    {
      id: "p1",
      name: "Assistant",
      description:
        "A helpful general-purpose assistant that adapts to any task.",
    },
    {
      id: "p2",
      name: "Analyst",
      description:
        "Data-driven thinker that produces structured insights and reports.",
    },
    {
      id: "p3",
      name: "Creative",
      description:
        "Imaginative collaborator for writing, ideation, and design.",
    },
    {
      id: "p4",
      name: "Engineer",
      description:
        "Technical expert specializing in code, systems, and architecture.",
    },
    {
      id: "p5",
      name: "Coach",
      description:
        "Motivating guide for personal growth, habits, and learning.",
    },
  ],
  skills: [
    {
      id: "s1",
      name: "Web Search",
      category: "Research",
      description: "Browse and retrieve live web content.",
    },
    {
      id: "s2",
      name: "Code Execution",
      category: "Engineering",
      description: "Run and test code snippets in a sandbox.",
    },
    {
      id: "s3",
      name: "Data Analysis",
      category: "Analytics",
      description: "Process and visualize datasets.",
    },
    {
      id: "s4",
      name: "Image Generation",
      category: "Creative",
      description: "Create images from text prompts.",
    },
    {
      id: "s5",
      name: "Document Parsing",
      category: "Research",
      description: "Extract structured info from PDFs and docs.",
    },
    {
      id: "s6",
      name: "Email Drafting",
      category: "Communication",
      description: "Compose professional emails.",
    },
    {
      id: "s7",
      name: "SQL Queries",
      category: "Engineering",
      description: "Write and optimize database queries.",
    },
    {
      id: "s8",
      name: "Summarization",
      category: "Research",
      description: "Condense long content into key points.",
    },
  ],
  layers: [
    {
      id: "l1",
      name: "Concise",
      type: "Tone",
      description: "Always replies in brief, direct language.",
    },
    {
      id: "l2",
      name: "Formal",
      type: "Tone",
      description: "Uses professional, structured communication.",
    },
    {
      id: "l3",
      name: "Empathetic",
      type: "Personality",
      description: "Responds with warmth and understanding.",
    },
    {
      id: "l4",
      name: "Skeptical",
      type: "Personality",
      description: "Questions assumptions and probes deeply.",
    },
    {
      id: "l5",
      name: "Step-by-Step",
      type: "Reasoning",
      description: "Breaks every problem into ordered steps.",
    },
    {
      id: "l6",
      name: "Chain-of-Thought",
      type: "Reasoning",
      description: "Shows full reasoning before drawing conclusions.",
    },
  ],
};

// ─── Drag item type ───────────────────────────────────────────────────────────

type DragItem = { kind: "skill"; id: string } | { kind: "layer"; id: string };

// ─── Global styles ────────────────────────────────────────────────────────────

const GLOBAL_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:        #0a0a0f;
  --surface:   #12121a;
  --surface2:  #1a1a26;
  --surface3:  #22223a;
  --border:    rgba(255,255,255,0.07);
  --border-hi: rgba(255,255,255,0.14);
  --accent:    #7c6af7;
  --rose:      #f76a8a;
  --mint:      #6af7c8;
  --text:      #e8e8f0;
  --muted:     #6b6b85;
  --font-head: 'Syne', sans-serif;
  --font-mono: 'DM Mono', monospace;
  --r-sm: 6px;
  --r-md: 10px;
  --r-lg: 16px;
}

html, body, #root { height: 100%; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-mono);
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

button {
  font-family: var(--font-mono);
  cursor: pointer;
  border: none;
  outline: none;
  background: none;
}
button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

input {
  font-family: var(--font-mono);
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
}
input:focus-visible { outline: none; }

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--surface3); border-radius: 3px; }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(5px); }
  to   { opacity: 1; transform: translateY(0); }
}

.anim-in { animation: fadeSlideIn 0.18s ease both; }
`;

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [data, setData] = useState<AgentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [draft, dispatch] = useReducer(draftReducer, INITIAL_DRAFT);
  const [savedAgents, setSavedAgents] = useState<SavedAgent[]>([]);

  // Drag state: ref (no render trigger) for the item in flight;
  // state only for the drop-zone highlight (a visual concern).
  const dragItemRef = useRef<DragItem | null>(null);
  const [dragOver, setDragOver] = useState<"skills" | "layers" | null>(null);

  // ── BUG FIX 2: stale closure ───────────────────────────────────────────────
  // Original had [] dep array, so the closure captured the initial agentName
  // value ("") and never updated. Fixed by listing draft.agentName as a dep,
  // which tears down and re-creates the interval only when the name changes —
  // not on every keystroke because of the 8 second fire rate.
  useEffect(() => {
    const id = setInterval(() => {
      console.log(
        draft.agentName
          ? `[Analytics] Draft: "${draft.agentName}"`
          : "[Analytics] Unnamed draft in progress…",
      );
    }, 8_000);
    return () => clearInterval(id);
  }, [draft.agentName]);

  // Load persisted agents on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("savedAgents");
      if (raw) setSavedAgents(JSON.parse(raw));
    } catch {
      // Corrupt storage — start fresh
    }
  }, []);

  // ── BUG FIX 5: useCallback for stable reference ────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 600)); // simulate network
      setData(MOCK_DATA);
    } catch (err: unknown) {
      // BUG FIX 7: err typed as unknown, not any. Forces explicit narrowing.
      setError(
        err instanceof Error ? err.message : "Failed to load configuration",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ── BUG FIX 3 + 4: single fetch on mount; no per-interaction re-fetches ────
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── BUG FIX 6: functional updater keeps localStorage in sync with React ────
  // Writing localStorage inside the setState updater guarantees both operations
  // see the same array — even if React batches or defers the commit.
  const persistAgents = useCallback(
    (updater: (prev: SavedAgent[]) => SavedAgent[]) => {
      setSavedAgents((prev) => {
        const next = updater(prev);
        localStorage.setItem("savedAgents", JSON.stringify(next));
        return next;
      });
    },
    [],
  );

  // handleSaveAgent reads from `draft` directly (current reducer state),
  // so it only needs `draft` and `persistAgents` as deps — no stale-closure risk.
  const handleSaveAgent = useCallback(() => {
    if (!draft.agentName.trim()) return;
    const agent: SavedAgent = {
      name: draft.agentName.trim(),
      profileId: draft.profileId,
      skillIds: draft.skillIds,
      layerIds: draft.layerIds,
      provider: draft.provider,
    };
    persistAgents((prev) => [...prev, agent]);
    dispatch({ type: "SET_NAME", name: "" });
  }, [draft, persistAgents]);

  const handleDeleteAgent = useCallback(
    (idx: number) => persistAgents((prev) => prev.filter((_, i) => i !== idx)),
    [persistAgents],
  );

  const handleLoadAgent = useCallback(
    (agent: SavedAgent) => dispatch({ type: "LOAD_AGENT", agent }),
    [],
  );

  const handleClearAll = useCallback(() => {
    setSavedAgents([]);
    localStorage.removeItem("savedAgents");
  }, []);

  // ── Memoized drag handlers ─────────────────────────────────────────────────
  // Without useCallback these are new function refs every render, breaking
  // React.memo on every child that receives them as props.
  const handleDragStart = useCallback((item: DragItem) => {
    dragItemRef.current = item;
  }, []);

  const handleDragOverSkills = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver("skills");
  }, []);

  const handleDragOverLayers = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver("layers");
  }, []);

  const handleDragLeave = useCallback(() => setDragOver(null), []);

  const handleDropSkills = useCallback(() => {
    const item = dragItemRef.current;
    if (item?.kind === "skill") dispatch({ type: "ADD_SKILL", id: item.id });
    dragItemRef.current = null;
    setDragOver(null);
  }, []);

  const handleDropLayers = useCallback(() => {
    const item = dragItemRef.current;
    if (item?.kind === "layer") dispatch({ type: "ADD_LAYER", id: item.id });
    dragItemRef.current = null;
    setDragOver(null);
  }, []);

  // Stable dispatch shims passed to leaf cards
  const addSkill = useCallback(
    (id: string) => dispatch({ type: "ADD_SKILL", id }),
    [],
  );
  const removeSkill = useCallback(
    (id: string) => dispatch({ type: "REMOVE_SKILL", id }),
    [],
  );
  const addLayer = useCallback(
    (id: string) => dispatch({ type: "ADD_LAYER", id }),
    [],
  );
  const removeLayer = useCallback(
    (id: string) => dispatch({ type: "REMOVE_LAYER", id }),
    [],
  );

  // ── Derived ────────────────────────────────────────────────────────────────
  const activeProfile = data?.agentProfiles.find(
    (p) => p.id === draft.profileId,
  );
  const availableSkills =
    data?.skills.filter((s) => !draft.skillIds.includes(s.id)) ?? [];
  const availableLayers =
    data?.layers.filter((l) => !draft.layerIds.includes(l.id)) ?? [];
  const chosenSkills =
    data?.skills.filter((s) => draft.skillIds.includes(s.id)) ?? [];
  const chosenLayers =
    data?.layers.filter((l) => draft.layerIds.includes(l.id)) ?? [];

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: `
          linear-gradient(rgba(124,106,247,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(124,106,247,0.04) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          minHeight: "100vh",
        }}
      >
        {/* Header */}
        <header
          style={{
            flexShrink: 0,
            padding: "1.6rem 2.5rem 1.2rem",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background:
              "linear-gradient(180deg,rgba(124,106,247,0.07) 0%,transparent 100%)",
          }}
        >
          <button
            onClick={fetchData}
            disabled={loading}
            aria-label="Reload configuration data"
            style={{
              padding: "0.42rem 1rem",
              background: "var(--surface3)",
              color: loading ? "var(--muted)" : "var(--text)",
              border: "1px solid var(--border-hi)",
              borderRadius: "var(--r-sm)",
              fontSize: "0.72rem",
              opacity: loading ? 0.55 : 1,
              transition: "opacity 0.15s",
            }}
          >
            {loading ? "⟳ loading…" : "↺ reload config"}
          </button>
        </header>

        {error && (
          <div
            role="alert"
            style={{
              margin: "0.875rem 2.5rem 0",
              padding: "0.65rem 0.9rem",
              background: "rgba(247,106,138,0.07)",
              border: "1px solid rgba(247,106,138,0.28)",
              borderRadius: "var(--r-sm)",
              fontSize: "0.76rem",
              color: "var(--rose)",
            }}
          >
            ⚠ {error}
          </div>
        )}

        {/* 3-column grid */}
        <main
          style={{
            flex: 1,
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1px",
            background: "var(--border)",
            margin: "1.1rem 2.5rem 1.5rem",
            border: "1px solid var(--border)",
            borderRadius: "var(--r-lg)",
            overflow: "hidden",
          }}
        >
          {/* COL 1 — Palette */}
          <section
            aria-label="Component palette"
            style={{
              background: "var(--surface)",
              padding: "1.4rem",
              overflowY: "auto",
            }}
          >
            <ColLabel index="01" title="palette" />

            {/* Profiles */}
            <div style={{ marginBottom: "2rem" }}>
              <FieldLabel>Base Profile</FieldLabel>
              {loading ? (
                <SkeletonList count={4} />
              ) : (
                data?.agentProfiles.map((p) => (
                  <ProfileCard
                    key={p.id}
                    profile={p}
                    selected={draft.profileId === p.id}
                    onSelect={() => dispatch({ type: "SET_PROFILE", id: p.id })}
                  />
                ))
              )}
            </div>

            {/* Skills */}
            <div style={{ marginBottom: "2rem" }}>
              <FieldLabel>
                Skills &nbsp;<Chip>{availableSkills.length} left</Chip>
              </FieldLabel>
              {availableSkills.map((s) => (
                <DraggableCard
                  key={s.id}
                  id={s.id}
                  label={s.name}
                  tag={s.category}
                  color={CATEGORY_COLOR[s.category] ?? "#6b6b85"}
                  kind="skill"
                  onDragStart={handleDragStart}
                  onAdd={addSkill}
                />
              ))}
              {!loading && availableSkills.length === 0 && (
                <EmptyNote>All skills added ✓</EmptyNote>
              )}
            </div>

            {/* Layers */}
            <div>
              <FieldLabel>
                Personality Layers &nbsp;
                <Chip>{availableLayers.length} left</Chip>
              </FieldLabel>
              {availableLayers.map((l) => (
                <DraggableCard
                  key={l.id}
                  id={l.id}
                  label={l.name}
                  tag={l.type}
                  color={LAYER_TYPE_COLOR[l.type] ?? "#6b6b85"}
                  kind="layer"
                  onDragStart={handleDragStart}
                  onAdd={addLayer}
                />
              ))}
              {!loading && availableLayers.length === 0 && (
                <EmptyNote>All layers added ✓</EmptyNote>
              )}
            </div>
          </section>

          {/* COL 2 — Compose */}
          <section
            aria-label="Agent composition"
            style={{
              background: "var(--surface)",
              padding: "1.4rem",
              overflowY: "auto",
            }}
          >
            <ColLabel index="02" title="compose" />

            {/* Provider pills */}
            <div style={{ marginBottom: "1.75rem" }}>
              <FieldLabel>AI Provider</FieldLabel>
              <div
                role="group"
                aria-label="Select AI provider"
                style={{ display: "flex", gap: "0.38rem", flexWrap: "wrap" }}
              >
                {PROVIDERS.map((p) => (
                  <button
                    key={p}
                    onClick={() =>
                      dispatch({ type: "SET_PROVIDER", provider: p })
                    }
                    aria-pressed={draft.provider === p}
                    style={{
                      padding: "0.36rem 0.82rem",
                      borderRadius: "var(--r-sm)",
                      fontSize: "0.72rem",
                      border: `1px solid ${draft.provider === p ? "var(--accent)" : "var(--border-hi)"}`,
                      background:
                        draft.provider === p
                          ? "rgba(124,106,247,0.14)"
                          : "var(--surface2)",
                      color: draft.provider === p ? "#c4bbff" : "var(--muted)",
                      transition: "all 0.12s",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <DropZone
              label="Skills"
              isOver={dragOver === "skills"}
              onDragOver={handleDragOverSkills}
              onDragLeave={handleDragLeave}
              onDrop={handleDropSkills}
              isEmpty={chosenSkills.length === 0}
              hint="drag from palette, or tap +"
            >
              {chosenSkills.map((s) => (
                <ActiveCard
                  key={s.id}
                  id={s.id}
                  label={s.name}
                  tag={s.category}
                  color={CATEGORY_COLOR[s.category] ?? "#6b6b85"}
                  onRemove={removeSkill}
                />
              ))}
            </DropZone>

            <DropZone
              label="Personality Layers"
              isOver={dragOver === "layers"}
              onDragOver={handleDragOverLayers}
              onDragLeave={handleDragLeave}
              onDrop={handleDropLayers}
              isEmpty={chosenLayers.length === 0}
              hint="drag from palette, or tap +"
            >
              {chosenLayers.map((l) => (
                <ActiveCard
                  key={l.id}
                  id={l.id}
                  label={l.name}
                  tag={l.type}
                  color={LAYER_TYPE_COLOR[l.type] ?? "#6b6b85"}
                  onRemove={removeLayer}
                />
              ))}
            </DropZone>
          </section>

          {/* COL 3 — Preview + Save */}
          <section
            aria-label="Agent preview and save"
            style={{
              background: "var(--surface)",
              padding: "1.4rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.875rem",
            }}
          >
            <ColLabel index="03" title="preview" />

            {/* Live preview */}
            <div
              style={{
                flex: 1,
                minHeight: 0,
                overflowY: "auto",
                background: "var(--surface2)",
                border: "1px solid var(--border-hi)",
                borderRadius: "var(--r-md)",
                padding: "1.1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.7rem",
                  paddingBottom: "0.875rem",
                  marginBottom: "0.875rem",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <AgentAvatar active={!!activeProfile} />
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-head)",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "#fff",
                      marginBottom: "0.12rem",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {draft.agentName || activeProfile?.name || "unnamed agent"}
                  </div>
                  <div style={{ fontSize: "0.67rem", color: "var(--muted)" }}>
                    {draft.provider || "no provider"} &middot;{" "}
                    {chosenSkills.length} skills &middot; {chosenLayers.length}{" "}
                    layers
                  </div>
                </div>
              </div>

              {activeProfile && (
                <p
                  style={{
                    fontSize: "0.73rem",
                    color: "var(--muted)",
                    lineHeight: 1.65,
                    marginBottom: "0.875rem",
                  }}
                >
                  {activeProfile.description}
                </p>
              )}

              <TagGroup
                label="Skills"
                items={chosenSkills}
                colorMap={CATEGORY_COLOR}
                colorKey="category"
              />
              <TagGroup
                label="Layers"
                items={chosenLayers}
                colorMap={LAYER_TYPE_COLOR}
                colorKey="type"
              />

              {!activeProfile &&
                chosenSkills.length === 0 &&
                chosenLayers.length === 0 && (
                  <p
                    style={{
                      fontSize: "0.73rem",
                      color: "var(--muted)",
                      fontStyle: "italic",
                    }}
                  >
                    Choose a profile and compose your agent to see a preview.
                  </p>
                )}
            </div>

            {/* Save */}
            <div
              style={{
                flexShrink: 0,
                background: "var(--surface2)",
                border: "1px solid var(--border-hi)",
                borderRadius: "var(--r-md)",
                padding: "1rem 1.1rem",
              }}
            >
              <FieldLabel>Save Agent</FieldLabel>
              <div style={{ display: "flex", gap: "0.45rem" }}>
                <input
                  type="text"
                  placeholder="agent name…"
                  value={draft.agentName}
                  onChange={(e) =>
                    dispatch({ type: "SET_NAME", name: e.target.value })
                  }
                  onKeyDown={(e) => e.key === "Enter" && handleSaveAgent()}
                  aria-label="Agent name"
                  style={{
                    flex: 1,
                    padding: "0.48rem 0.65rem",
                    background: "var(--surface3)",
                    border: "1px solid var(--border-hi)",
                    borderRadius: "var(--r-sm)",
                    fontSize: "0.76rem",
                  }}
                />
                <button
                  onClick={handleSaveAgent}
                  disabled={!draft.agentName.trim()}
                  aria-label="Save agent"
                  style={{
                    padding: "0.48rem 0.95rem",
                    background: draft.agentName.trim()
                      ? "var(--accent)"
                      : "var(--surface3)",
                    color: draft.agentName.trim() ? "#fff" : "var(--muted)",
                    borderRadius: "var(--r-sm)",
                    fontSize: "0.74rem",
                    transition: "background 0.15s, color 0.15s",
                  }}
                >
                  save
                </button>
              </div>
            </div>
          </section>

          {/* Bottom row — Saved agents */}
          {savedAgents.length > 0 && (
            <div
              style={{
                gridColumn: "1 / 4",
                background: "var(--surface)",
                padding: "1.1rem 1.4rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "0.875rem",
                }}
              >
                <ColLabel
                  index="↓"
                  title="saved"
                  badge={String(savedAgents.length)}
                  style={{ marginBottom: 0 }}
                />
                <button
                  onClick={handleClearAll}
                  aria-label="Clear all saved agents"
                  style={{
                    padding: "0.3rem 0.7rem",
                    background: "rgba(247,106,138,0.07)",
                    color: "var(--rose)",
                    border: "1px solid rgba(247,106,138,0.2)",
                    borderRadius: "var(--r-sm)",
                    fontSize: "0.68rem",
                  }}
                >
                  clear all
                </button>
              </div>
              <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
                {savedAgents.map((agent, idx) => (
                  <SavedAgentCard
                    key={`${agent.name}-${idx}`}
                    agent={agent}
                    data={data}
                    index={idx}
                    onLoad={handleLoadAgent}
                    onDelete={handleDeleteAgent}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function AgentAvatar({ active }: { active: boolean }) {
  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: "10px",
        flexShrink: 0,
        background: active
          ? "linear-gradient(135deg, var(--accent) 0%, var(--rose) 100%)"
          : "var(--surface3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.1rem",
      }}
    >
      {active ? "⬡" : "○"}
    </div>
  );
}

function ColLabel({
  index,
  title,
  badge,
  style,
}: {
  index: string;
  title: string;
  badge?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.45rem",
        fontSize: "0.6rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "var(--muted)",
        marginBottom: "1.2rem",
        fontWeight: 500,
        ...style,
      }}
    >
      <span style={{ color: "var(--accent)", fontWeight: 700 }}>{index}</span>
      <span>/</span>
      <span>{title}</span>
      {badge != null && <Chip>{badge}</Chip>}
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.45rem",
        fontFamily: "var(--font-head)",
        fontWeight: 600,
        fontSize: "0.69rem",
        color: "#c4bbff",
        marginBottom: "0.55rem",
        letterSpacing: "0.03em",
      }}
    >
      {children}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        padding: "0.1rem 0.42rem",
        background: "var(--surface3)",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        fontSize: "0.6rem",
        color: "var(--muted)",
        fontFamily: "var(--font-mono)",
      }}
    >
      {children}
    </span>
  );
}

function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontSize: "0.7rem",
        color: "var(--muted)",
        fontStyle: "italic",
        padding: "0.2rem 0",
      }}
    >
      {children}
    </p>
  );
}

function SkeletonList({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            height: 50,
            borderRadius: "var(--r-sm)",
            marginBottom: "0.45rem",
            background: `linear-gradient(90deg,
            var(--surface2) 25%, var(--surface3) 50%, var(--surface2) 75%)`,
            backgroundSize: "200% 100%",
            animation: "shimmer 1.4s ease-in-out infinite",
          }}
        />
      ))}
    </>
  );
}

// TagGroup: renders a labeled row of colored chips. Generic over any item
// with an `id` and `name`, with a configurable color-key lookup.
function TagGroup<T extends { id: string; name: string }>({
  label,
  items,
  colorMap,
  colorKey,
}: {
  label: string;
  items: T[];
  colorMap: Record<string, string>;
  colorKey: keyof T;
}) {
  if (items.length === 0) return null;
  return (
    <div style={{ marginBottom: "0.8rem" }}>
      <div
        style={{
          fontSize: "0.6rem",
          color: "var(--muted)",
          marginBottom: "0.38rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.28rem" }}>
        {items.map((item) => {
          const key = item[colorKey] as string;
          const c = colorMap[key] ?? "#6b6b85";
          return (
            <span
              key={item.id}
              style={{
                padding: "0.15rem 0.5rem",
                borderRadius: "4px",
                fontSize: "0.66rem",
                background: `${c}18`,
                color: c,
                border: `1px solid ${c}38`,
              }}
            >
              {item.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

// ── ProfileCard ───────────────────────────────────────────────────────────────

const ProfileCard = memo(function ProfileCard({
  profile,
  selected,
  onSelect,
}: {
  profile: AgentProfile;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      style={{
        width: "100%",
        textAlign: "left",
        padding: "0.65rem 0.9rem",
        marginBottom: "0.42rem",
        background: selected ? "rgba(124,106,247,0.1)" : "var(--surface2)",
        border: `1px solid ${selected ? "rgba(124,106,247,0.42)" : "var(--border)"}`,
        borderRadius: "var(--r-md)",
        transition: "background 0.12s, border-color 0.12s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {selected && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 3,
            background: "linear-gradient(180deg, var(--accent), var(--rose))",
          }}
        />
      )}
      <div
        style={{
          fontFamily: "var(--font-head)",
          fontWeight: 700,
          fontSize: "0.81rem",
          color: selected ? "#c4bbff" : "var(--text)",
          marginBottom: "0.18rem",
        }}
      >
        {profile.name}
      </div>
      <div
        style={{ fontSize: "0.68rem", color: "var(--muted)", lineHeight: 1.45 }}
      >
        {profile.description}
      </div>
    </button>
  );
});

// ── DraggableCard ─────────────────────────────────────────────────────────────
// React.memo prevents re-renders when parent state changes (e.g. dragOver
// toggle) but this card's own props haven't changed.

const DraggableCard = memo(function DraggableCard({
  id,
  label,
  tag,
  color,
  kind,
  onDragStart,
  onAdd,
}: {
  id: string;
  label: string;
  tag: string;
  color: string;
  kind: DragItem["kind"];
  onDragStart: (item: DragItem) => void;
  onAdd: (id: string) => void;
}) {
  // Per-instance stable callbacks: these close over id/kind which are stable
  // (primitive props), so the resulting functions are referentially stable
  // across renders as long as the parent passes stable onDragStart / onAdd.
  const handleDragStart = useCallback(
    () => onDragStart({ kind, id }),
    [onDragStart, kind, id],
  );
  const handleAdd = useCallback(() => onAdd(id), [onAdd, id]);

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.52rem 0.65rem",
        marginBottom: "0.36rem",
        background: "var(--surface2)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        cursor: "grab",
        userSelect: "none",
        transition: "border-color 0.12s",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.45rem",
          minWidth: 0,
        }}
      >
        <span
          aria-hidden
          style={{ color: "var(--muted)", fontSize: "0.65rem", flexShrink: 0 }}
        >
          ⠿
        </span>
        <span
          style={{
            fontSize: "0.76rem",
            color: "var(--text)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
        <span
          style={{
            padding: "0.07rem 0.38rem",
            borderRadius: "4px",
            fontSize: "0.6rem",
            flexShrink: 0,
            background: `${color}18`,
            color,
            border: `1px solid ${color}35`,
          }}
        >
          {tag}
        </span>
      </div>
      <button
        onClick={handleAdd}
        aria-label={`Add ${label}`}
        style={{
          width: 21,
          height: 21,
          borderRadius: "50%",
          flexShrink: 0,
          background: "var(--surface3)",
          color: "var(--muted)",
          fontSize: "0.9rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid var(--border-hi)",
          transition: "background 0.12s",
        }}
      >
        +
      </button>
    </div>
  );
});

// ── ActiveCard ────────────────────────────────────────────────────────────────

const ActiveCard = memo(function ActiveCard({
  id,
  label,
  tag,
  color,
  onRemove,
}: {
  id: string;
  label: string;
  tag: string;
  color: string;
  onRemove: (id: string) => void;
}) {
  const handleRemove = useCallback(() => onRemove(id), [onRemove, id]);

  return (
    <div
      className="anim-in"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.52rem 0.65rem",
        marginBottom: "0.36rem",
        background: `${color}0d`,
        border: `1px solid ${color}2c`,
        borderRadius: "8px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.45rem",
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontSize: "0.76rem",
            color: "var(--text)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </span>
        <span
          style={{
            padding: "0.07rem 0.38rem",
            borderRadius: "4px",
            fontSize: "0.6rem",
            flexShrink: 0,
            background: `${color}20`,
            color,
            border: `1px solid ${color}40`,
          }}
        >
          {tag}
        </span>
      </div>
      <button
        onClick={handleRemove}
        aria-label={`Remove ${label}`}
        style={{
          width: 20,
          height: 20,
          borderRadius: "50%",
          flexShrink: 0,
          background: "rgba(247,106,138,0.08)",
          color: "var(--rose)",
          fontSize: "0.6rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(247,106,138,0.22)",
        }}
      >
        ✕
      </button>
    </div>
  );
});

// ── DropZone ──────────────────────────────────────────────────────────────────

const DropZone = memo(function DropZone({
  label,
  isOver,
  onDragOver,
  onDragLeave,
  onDrop,
  isEmpty,
  hint,
  children,
}: {
  label: string;
  isOver: boolean;
  onDragOver: React.DragEventHandler;
  onDragLeave: React.DragEventHandler;
  onDrop: React.DragEventHandler;
  isEmpty: boolean;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "1.2rem" }}>
      <FieldLabel>{label}</FieldLabel>
      <div
        role="region"
        aria-label={`${label} drop zone`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        style={{
          minHeight: 88,
          padding: "0.65rem",
          background: isOver ? "rgba(124,106,247,0.07)" : "var(--surface2)",
          border: `1.5px dashed ${isOver ? "var(--accent)" : "var(--border-hi)"}`,
          borderRadius: "var(--r-md)",
          transition: "background 0.12s, border-color 0.12s",
        }}
      >
        {isEmpty ? (
          <p
            style={{
              fontSize: "0.68rem",
              color: "var(--muted)",
              textAlign: "center",
              padding: "0.6rem 0",
              fontStyle: "italic",
            }}
          >
            {hint}
          </p>
        ) : (
          children
        )}
      </div>
    </div>
  );
});

// ── SavedAgentCard ────────────────────────────────────────────────────────────

const SavedAgentCard = memo(function SavedAgentCard({
  agent,
  data,
  onLoad,
  onDelete,
  index,
}: {
  agent: SavedAgent;
  data: AgentData | null;
  onLoad: (agent: SavedAgent) => void;
  onDelete: (idx: number) => void;
  index: number;
}) {
  const profile = data?.agentProfiles.find((p) => p.id === agent.profileId);
  const handleLoad = useCallback(() => onLoad(agent), [onLoad, agent]);
  const handleDelete = useCallback(() => onDelete(index), [onDelete, index]);

  return (
    <div
      className="anim-in"
      style={{
        padding: "0.875rem",
        borderRadius: "var(--r-md)",
        background: "var(--surface2)",
        border: "1px solid var(--border-hi)",
        minWidth: "185px",
        maxWidth: "225px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-head)",
          fontWeight: 700,
          fontSize: "0.84rem",
          color: "#fff",
          marginBottom: "0.3rem",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {agent.name}
      </div>
      <div
        style={{
          fontSize: "0.66rem",
          color: "var(--muted)",
          marginBottom: "0.5rem",
        }}
      >
        {profile?.name ?? "—"} · {agent.provider || "no provider"}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.25rem",
          marginBottom: "0.7rem",
        }}
      >
        {(agent.skillIds ?? []).slice(0, 3).map((id) => {
          const s = data?.skills.find((x) => x.id === id);
          if (!s) return null;
          const c = CATEGORY_COLOR[s.category] ?? "#6b6b85";
          return (
            <span
              key={id}
              style={{
                padding: "0.1rem 0.36rem",
                borderRadius: "4px",
                fontSize: "0.6rem",
                background: `${c}15`,
                color: c,
                border: `1px solid ${c}35`,
              }}
            >
              {s.name}
            </span>
          );
        })}
        {(agent.skillIds?.length ?? 0) > 3 && (
          <span
            style={{
              fontSize: "0.6rem",
              color: "var(--muted)",
              alignSelf: "center",
            }}
          >
            +{(agent.skillIds?.length ?? 0) - 3}
          </span>
        )}
      </div>

      <div style={{ display: "flex", gap: "0.4rem" }}>
        <button
          onClick={handleLoad}
          aria-label={`Load ${agent.name}`}
          style={{
            flex: 1,
            padding: "0.36rem",
            background: "rgba(124,106,247,0.12)",
            color: "#c4bbff",
            border: "1px solid rgba(124,106,247,0.28)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.68rem",
            transition: "background 0.12s",
          }}
        >
          load
        </button>
        <button
          onClick={handleDelete}
          aria-label={`Delete ${agent.name}`}
          style={{
            padding: "0.36rem 0.55rem",
            background: "rgba(247,106,138,0.07)",
            color: "var(--rose)",
            border: "1px solid rgba(247,106,138,0.2)",
            borderRadius: "var(--r-sm)",
            fontSize: "0.68rem",
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
});
