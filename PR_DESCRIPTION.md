# AI Agent Profile Builder — Submission PR

## Overview

This PR transforms the scaffold into a polished, performant, and correct application. The work breaks down into three areas: **bug fixes** (the intentional anti-patterns), **architectural improvements**, and **UI/UX elevation** (including drag-and-drop, Tailwind, and layout fixes).

---

## Verification (current codebase)

The following was checked against `src/App.tsx`, `src/components/AgentBuilder.tsx`, and `src/types.ts` on the branch for this submission:

| Bug | Status | Notes |
|-----|--------|--------|
| **1** Direct state mutation (`push` + same reference) | **Fixed** | Layers/skills updates in `AgentBuilder` use new arrays (`[...]`, `filter`, `arrayMove`); no in-place mutation. |
| **2** `fetchAPI()` on every selection | **Fixed** | `fetchAPI` runs on mount (`useEffect` + `[fetchAPI]`) and when the user clicks **Reload data** only. |
| **3** Stale closure in analytics `useEffect` | **Fixed** | Dependency array includes `[agentName]`. Heartbeat is additionally gated with `import.meta.env.DEV` so production builds do not log every 8s. |
| **4** Session timer `useState` re-rendering every second | **Fixed** | `sessionTimeRef` + `sessionTimerDisplayRef`; DOM `textContent` updated imperatively. |
| **5** Index as `key` in saved agents | **Fixed** | `key={agent.id}`; `SavedAgent` requires stable `id`. |
| **6** Delete by index | **Fixed** | `handleDeleteAgent(id: string)` with `prev.filter(a => a.id !== idToRemove)` + `localStorage` in the same updater. |
| **7** Double `.find()` for profile in render | **Fixed** | `profileById` `Map` via `useMemo` for saved-agent cards; builder uses memoized maps in `AgentBuilder`. |

**Additional fixes present in code:** `normalizeSavedAgents()` assigns `crypto.randomUUID()` when legacy JSON lacks `id`; save/delete use functional `setSavedAgents`; toasts replace blocking `alert()` for save/load feedback; `err instanceof Error` narrowing in `fetchAPI`.

---

## Bug Fixes (detailed)

### Bug 1 — Direct state mutation in layer/skill handlers *(Critical)*

**What was wrong:** Using `selectedLayers.push(layerId)` and passing the same array reference to `setSelectedLayers` meant React often saw **no reference change** and skipped updates.

**Fix:** Always produce a new array, e.g. `setSelectedLayers(prev => [...prev, layerId])` (same idea for skills). In the current app, updates are centralized in `AgentBuilder` via `onLayersChange` / `onSkillsChange` with immutable patterns.

---

### Bug 2 — `fetchAPI()` called on every selection *(Critical — UX & performance)*

**What was wrong:** Re-fetching static `data.json` after each pick caused artificial delay, loading spinners, and unnecessary re-renders.

**Fix:** Removed selection-triggered fetches. Data loads once on mount and on explicit **Reload data**.

---

### Bug 3 — Stale closure in analytics `useEffect` *(Logic bug)*

**What was wrong:** `useEffect(..., [])` captured the initial `agentName` forever.

**Fix:** `}, [agentName])`. Optional: run analytics only in development (`import.meta.env.DEV`) to avoid noise in production.

---

### Bug 4 — Session timer caused full re-renders every second *(Performance)*

**What was wrong:** `setState` every second re-rendered the entire `App`.

**Fix:** Ref-based counter + update `textContent` on a `<span ref={...}>` so React state is not touched on each tick.

---

### Bug 5 — Array index used as `key` in saved agents *(React anti-pattern)*

**What was wrong:** `key={index}` breaks when items are deleted or reordered.

**Fix:** Stable `id` on `SavedAgent` (`crypto.randomUUID()` on save) and `key={agent.id}`.

---

### Bug 6 — Delete handler used index *(Fragile)*

**What was wrong:** Index-based delete + index keys is error-prone under reconciliation.

**Fix:** Delete by `id` and use functional `setSavedAgents` so storage and React state stay consistent.

---

### Bug 7 — Redundant `.find()` in render *(Performance / readability)*

**What was wrong:** Multiple `.find()` calls for the same profile in one render.

**Fix:** Single memoized lookup — e.g. `profileById` `Map` for saved agents; `AgentBuilder` uses memoized `Map`s for profiles, skills, and layers.

---

## Architecture & code quality

- **Functional updater forms** for `setSavedAgents` on save/delete to avoid stale closures under rapid clicks.
- **`useCallback`** on `fetchAPI`, `showToast`, and handlers where appropriate.
- **`SavedAgent.id`** as canonical identity; **legacy localStorage** normalized on load if `id` is missing.
- **`localStorage`** written inside the same functional updater as `setSavedAgents` when mutating the list.
- **Type-safe errors** in `fetchAPI` with `err instanceof Error`.
- **Split UI:** `AgentBuilder` owns drag-and-drop; `App` owns data loading, saved agents, and shell.

---

## UI/UX improvements

The skeleton UI (basic `<select>`s and inline styles) was replaced with a structured, colorful, responsive experience:

- **Drag-and-drop** via `@dnd-kit/core` and `@dnd-kit/sortable`: draggable library items, droppable profile slot, droppable skill/layer stacks, reorder within stacks.
- **Two-zone layout (desktop):** **Library** — fixed-width violet/indigo gradient column for parts; **Workspace** — warm amber/orange/rose gradient for assembly (not a bland 50/50 split; sidebar ~400px, canvas flexes).
- **Mobile:** Segmented **Library | Workspace** tabs so users are not stuck scrolling one endless column.
- **Cards & badges:** Profiles, skills (emerald accents), and layers (fuchsia accents) with category/type chips; SVG-style grip affordance for dragging.
- **Search** filters for skills and layers in the library.
- **Provider selection** as pills plus **Not set** instead of a lone dropdown.
- **Toasts** for save/load feedback instead of `alert()`.
- **Tailwind CSS v4** with `@tailwindcss/vite`, global background gradients, and utility-first components.
- **Micro-interactions:** Drag overlay, dashed drop zones, hover/focus states, loading spinner, gradient primary actions.
- **Layout fix:** Library column **stretches** to match workspace height (`items-stretch`, no `max-height` that left a blank dark band); long library content scrolls **inside** the purple column so the gradient always fills the column.

---

## AI tool usage

### Claude (claude.ai / Claude Sonnet)

Used to:

- Audit the codebase for React anti-patterns and performance issues
- Draft and refine explanatory text (including early PR descriptions)
- Suggest idiomatic patterns (functional updaters, `useRef` for display-only timers, stable keys)

All code was reviewed and validated by the author before committing.

### Cursor (Cursor IDE — AI-assisted editing)

Used to:

- Implement and iterate on `AgentBuilder`, `App.tsx`, and styling
- Refactor layout (sidebar/workspace, mobile tabs, library column height)
- Run builds/lints and apply fixes during development

---

## Checklist

- [x] Identified scaffold bugs addressed (mutation, fetch spam, stale analytics, timer re-renders, keys, delete-by-id, redundant lookups)
- [x] ESLint passes (`npm run lint`)
- [x] Production build passes (`npm run build`)
- [x] `localStorage` and React state aligned on save/delete/clear
- [x] CV added to `/public/` as PDF (e.g. `Dikshya_Thapa_CV.pdf`)
- [x] Responsive: mobile tabs + desktop two-column builder
- [x] PR description documents bugs, fixes, UI, and AI usage

---

## How to test

1. `npm install` → `npm run dev`
2. Load data; drag profile, skills, layers; reorder; choose provider; save.
3. Reload page — saved agents persist; **Load** / **Delete** behave correctly.
4. Resize to mobile — switch **Library** / **Workspace** tabs; confirm no blank sidebar column when scrolling (desktop).
