# AI Agent Builder

A polished, performant, and visually rich web application for designing custom AI agent personalities and capability sets. Built with React 19, TypeScript, Tailwind CSS v4, and drag-and-drop powered by `@dnd-kit/core`.

---

## Live Preview

> Run `npm run dev` and open [http://localhost:5173](http://localhost:5173)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Architecture Deep Dive](#architecture-deep-dive)
  - [State Management](#state-management)
  - [Data Flow](#data-flow)
  - [Drag and Drop](#drag-and-drop)
  - [Component Breakdown](#component-breakdown)
- [Bug Fixes from Original Scaffold](#bug-fixes-from-original-scaffold)
- [AI Use](#ai-use)

---

## Features

- **Drag & Drop** — Drag any profile, skill, layer, or provider card from the left library and drop it onto the matching zone in the workspace. Full-card drag surface (no grip handle required).
- **Click to Select** — Single click on any card toggles selection without needing to drag.
- **Live Search** — Filter all component categories in real time.
- **Tabbed Component Library** — Profiles, Skills, Layers, and Providers each have their own tab with role-specific icons and color coding.
- **Agent Workspace** — Visual drop zones for all four configuration slots with animated chips showing active selections.
- **Save & Load** — Named agents persist in `localStorage`. Saved agents panel supports load and delete.
- **Toast Notifications** — Non-blocking feedback replaces native `alert()`.
- **Session Timer** — Isolated in its own component to avoid full-app re-renders every second.
- **Glassmorphism UI** — Semi-transparent frosted panels over a fixed background image.
- **Fully Responsive** — Single-column on mobile, two-column on large screens.

---

## Tech Stack

| Layer        | Library / Tool                 |
| ------------ | ------------------------------ |
| UI Framework | React 19 (with React Compiler) |
| Language     | TypeScript 5.9                 |
| Styling      | Tailwind CSS v4 (Vite plugin)  |
| Drag & Drop  | @dnd-kit/core                  |
| Icons        | lucide-react                   |
| Build Tool   | Vite 8                         |
| Linting      | ESLint 9 + typescript-eslint   |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check
npx tsc --noEmit

# Production build
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
ai-agent-builder/
├── public/
│   ├── bg.png               # Background image (Gemini-generated)
│   ├── data.json            # Static config data (profiles, skills, layers)
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── main.tsx             # React root — mounts App inside StrictMode
│   ├── App.tsx              # DnD coordinator, routing between load/error/app states
│   ├── index.css            # Tailwind v4 @theme tokens + global glass utilities
│   ├── types.ts             # All TypeScript interfaces + AI_PROVIDERS constant
│   │
│   ├── context/
│   │   └── AgentBuilderContext.tsx   # useReducer store + useAgentBuilder hook
│   │
│   ├── hooks/
│   │   └── useAgentData.ts           # Data fetching hook (fetch + loading + error)
│   │
│   └── components/
│       ├── Header.tsx          # Sticky nav bar — brand, session timer, refresh
│       ├── ComponentLibrary.tsx # Left panel — tabbed library of draggable cards
│       ├── DraggableCard.tsx   # Reusable drag card for skills and layers
│       ├── DropZone.tsx        # Droppable area with visual active state
│       ├── AgentWorkspace.tsx  # Right panel — four drop zones + save bar
│       ├── SavedAgents.tsx     # Collapsible bottom strip of persisted agents
│       └── Toast.tsx           # Floating notification stack
│
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## Architecture Deep Dive

### State Management

All mutable state lives in a single **`useReducer`** inside `AgentBuilderContext`. Components read state and dispatch actions via the `useAgentBuilder()` hook — no prop drilling.

```
AgentState {
  selectedProfile: string          ← ID of the active base profile
  selectedSkills: string[]         ← ordered list of selected skill IDs
  selectedLayers: string[]         ← ordered list of selected layer IDs
  selectedProvider: string         ← ID of the selected AI provider
  agentName: string                ← name input for saving
  savedAgents: SavedAgent[]        ← persisted to localStorage
  toasts: Toast[]                  ← ephemeral notification queue
}
```

**Actions dispatched:**

| Action                       | Effect                                       |
| ---------------------------- | -------------------------------------------- |
| `SET_PROFILE`                | Replace active profile (or clear with `''`)  |
| `ADD_SKILL` / `REMOVE_SKILL` | Immutably add/remove from skills array       |
| `ADD_LAYER` / `REMOVE_LAYER` | Immutably add/remove from layers array       |
| `SET_PROVIDER`               | Replace active provider (or clear with `''`) |
| `SET_NAME`                   | Update agent name input                      |
| `SAVE_AGENT`                 | Snapshot current config into `savedAgents`   |
| `LOAD_AGENT`                 | Hydrate workspace from a saved agent         |
| `DELETE_AGENT`               | Remove by index from `savedAgents`           |
| `CLEAR_AGENTS`               | Empty the saved agents list                  |
| `RESET_CONFIG`               | Clear all selections and name                |
| `ADD_TOAST` / `REMOVE_TOAST` | Queue/dequeue notifications                  |

`localStorage` is synced via a single `useEffect` watching `state.savedAgents` — no side effects inside the reducer itself.

---

### Data Flow

```
public/data.json
      │
      ▼
useAgentData()          ← custom hook in src/hooks/useAgentData.ts
  fetch on mount
  loading / error / data states
      │
      ▼
AppContent              ← passes `data` as prop to children
  ├── ComponentLibrary(data)
  └── AgentWorkspace(data)
         │
         ▼
  useAgentBuilder()     ← reads/writes AgentBuilderContext
```

Data is fetched **once** on mount. Manual refresh is available via the header button. No re-fetch on selection changes (original bug fixed).

---

### Drag and Drop

Powered by **`@dnd-kit/core`** with a `PointerSensor` configured with `activationConstraint: { distance: 8 }`.

The 8px threshold is the key to coexistence between clicking and dragging:

- Move **< 8px** → pointer event is a **click** → `onClick` fires, selection toggles.
- Move **≥ 8px** → pointer event is a **drag** → `useDraggable` takes over, `onClick` is suppressed.

**Drag sources** (all use full-card `{...listeners}` on the outer `div`):

| Component               | `type` in `data.current` | Drop target       |
| ----------------------- | ------------------------ | ----------------- |
| `DraggableProfileCard`  | `"profile"`              | `"profile-zone"`  |
| `DraggableCard` (skill) | `"skill"`                | `"skills-zone"`   |
| `DraggableCard` (layer) | `"layer"`                | `"layers-zone"`   |
| `DraggableProviderCard` | `"provider"`             | `"provider-zone"` |

**Drop logic in `App.tsx` `handleDragEnd`:**

```ts
if (over.id === "profile-zone" && itemType === "profile")
  dispatch({ type: "SET_PROFILE", payload: itemId });
if (over.id === "skills-zone" && itemType === "skill")
  dispatch({ type: "ADD_SKILL", payload: itemId });
if (over.id === "layers-zone" && itemType === "layer")
  dispatch({ type: "ADD_LAYER", payload: itemId });
if (over.id === "provider-zone" && itemType === "provider")
  dispatch({ type: "SET_PROVIDER", payload: itemId });
```

The `DragOverlay` renders a floating ghost card matching the item type and its accent color while dragging.

---

### Component Breakdown

#### `Header.tsx`

- Sticky glassmorphism navigation bar.
- `SessionTimer` is its own sub-component with its own `setInterval` so the 1-second tick does **not** re-render the rest of the app.

#### `ComponentLibrary.tsx`

- Left panel with search, 4 tabs, and scrollable card list.
- `DraggableProfileCard` — full card draggable, 2-column grid, role-specific icon and accent color.
- `DraggableProviderCard` — full card draggable, provider color branding.
- Uses `useMemo` for filtered results to avoid re-filtering on every keystroke unrelated state change.

#### `DraggableCard.tsx`

- Reusable card for both skills and layers.
- Full card is the drag surface (`{...listeners}` on outer `div`).
- Visual states: default → hover → selected → dragging.

#### `DropZone.tsx`

- Wraps `useDroppable` from `@dnd-kit/core`.
- Shows dashed border when empty, glows purple when a compatible item is dragged over, shows chips when populated.

#### `AgentWorkspace.tsx`

- Right panel with four `DropZone` sections: Base Profile, Skills, Layers, AI Provider.
- `SelectedChip` component renders each active item with a color-coded remove button.
- Save bar at the bottom with name input and save button; supports `Enter` key.

#### `AgentBuilderContext.tsx`

- Single source of truth via `useReducer`.
- `addToast()` helper auto-removes toasts after 3.5 seconds via `setTimeout`.
- `useAgentBuilder()` hook co-located in the same file (eslint rule disabled with justification comment).

#### `SavedAgents.tsx`

- Collapsible bottom panel, hidden when no agents are saved.
- Responsive grid: 1 → 2 → 3 → 4 columns based on viewport width.
- Load button hydrates the workspace; delete removes by index.

#### `Toast.tsx`

- Fixed bottom-right stack of up to N toast messages.
- Three variants: `success` (green), `error` (red), `info` (cyan).
- Slide-in animation, manual dismiss button, auto-dismisses after 3.5s.

---

## Bug Fixes from Original Scaffold

The original scaffold (`App.tsx`, 411 lines monolithic) contained 9 identified anti-patterns. All were fixed during the refactor:

| #   | Bug                                                      | Fix                                                        |
| --- | -------------------------------------------------------- | ---------------------------------------------------------- |
| 1   | `selectedLayers.push(layerId)` — direct state mutation   | Replaced with immutable spread in reducer                  |
| 2   | `fetchAPI()` called on every dropdown change             | Data fetched once on mount; manual refresh via button only |
| 3   | Artificial 1–3s network delay in fetch                   | Removed; real fetch latency is the only delay              |
| 4   | Stale closure in analytics `useEffect` (empty `[]`)      | Removed the unnecessary analytics heartbeat entirely       |
| 5   | `setSessionTime` every second re-rendered entire `App`   | `SessionTimer` extracted as its own isolated component     |
| 6   | `e.target.value = ""` — direct DOM mutation              | Removed; replaced selects with click/drag cards            |
| 7   | `loading` initialized as `false` causing "No data" flash | `useAgentData` initializes `loading: true`                 |
| 8   | `alert()` for user feedback                              | Replaced with `ToastContainer` notification system         |
| 9   | `err: any` unsafe catch type                             | Changed to `err: unknown` with `instanceof Error` guard    |

---

## AI Use

This project was developed with assistance from multiple AI tools, each used for specific tasks:

### Google Gemini — Background Image Generation

The background image (`public/bg.png`) was generated using **Google Gemini's image generation** capabilities. The prompt described an isometric tech scene — layered translucent blocks, a network of glowing node connections, and a dark teal-to-purple gradient — matching the visual language of an "AI agent builder" product. The resulting image was used as a fixed full-screen background, with all UI panels rendered as frosted-glass overlays on top.

### Claude (Anthropic) — HTML Structure, Card Design & Project Architecture

**Claude** was the primary AI coding assistant used throughout development:

- **Initial project structure** — Claude proposed decomposing the original monolithic 411-line `App.tsx` into the current folder structure (`context/`, `hooks/`, `components/`), identified all 9 React anti-patterns in the scaffold, and outlined the `useReducer`-based state management approach before a single line was written.

- **HTML structure & layout** — The two-column `<main>` layout (fixed-width left library + flex-1 right workspace), the sticky header, and the collapsible saved-agents strip were all designed in HTML/JSX with Claude's guidance.

- **Card design** — All four draggable card variants (profile grid cards, skill/layer cards, provider cards) were designed collaboratively. This includes the glassmorphism CSS (`backdrop-filter`, layered `rgba` backgrounds), the color-coded badge system, selected-state indicator rings, hover lift effects, and the drag-state visual feedback (opacity fade, glow shadow).

---

## License

MIT — feel free to use, modify, and distribute.
