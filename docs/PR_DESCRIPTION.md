## AI Agent Builder — Complete Rebuild

Transform a buggy scaffold into a polished, dark-themed agent workstation with drag-and-drop, edit mode, validation, and production-grade React patterns.

**DESIGN LINK** = <public_url_here>

---

### Bugs Found & Fixed

| # | Bug | Root Cause | Fix |
|---|-----|-----------|-----|
| 1 | Layers never appeared in UI | `selectedLayers.push()` mutated state directly, same reference → React skipped re-render | Spread operator: `setSelectedLayers([...prev, layerId])` |
| 2 | Analytics heartbeat always logged empty name | Empty `useEffect` deps `[]` → `agentName` captured as `''` forever (stale closure) | `useRef` holds latest value, stable interval reads `ref.current` |
| 3 | Flash of "No data loaded" on mount | `loading` started `false` but fetch fires immediately | Changed initial state to `true` |
| 4 | 1-3s UI freeze on every dropdown selection | `fetchAPI()` called inside every selection handler — re-fetched static data with artificial delay | Removed `fetchAPI()` from all handlers; data fetched once on mount |
| 5 | Saved agent list broke on delete | `key={index}` caused incorrect DOM reuse when array items shifted | Added `id: string` (UUID) to `SavedAgent`, used `key={agent.id}` |
| 6 | Duplicate profile lookup on every render | Two identical `.find()` calls for name and description | Extracted to single variable |
| 7 | TypeScript safety defeated | `catch (err: any)` | Changed to `err: unknown` with `instanceof Error` narrowing |
| 8 | Stale closure in delete confirmation | `editingAgentId` captured at dialog open time | `editingAgentIdRef` reads current value at confirm time |
| 9 | Untrimmed agent name saved | Validation used `trimmedName` but persisted raw `agentName` | Both validation and save now use `trimmedName` |

### Performance Improvements

| Issue | Before | After |
|-------|--------|-------|
| Timer re-rendered entire app every 1s | `setSessionTime` in monolithic `App` | `SessionTimer` extracted — own re-render scope |
| Interval rebuilt on every keystroke | `useEffect([agentName])` tore down/rebuilt interval | `useRef` + stable `useEffect([])` — interval never recreates |
| State update race conditions | `setSelectedSkills([...selectedSkills, id])` read closure | All mutations use `prev =>` functional updates |
| Side effects in state updaters | `localStorage.setItem` inside `setSavedAgents(prev => ...)` | Moved to `useEffect` that syncs on `savedAgents` change |
| Toast timer leak | Bare `setTimeout` — never cleared, competed on rapid fire | `toastTimerRef` clears previous timer; cleanup on unmount |
| Legacy data migration | Old saved agents had no `id` — broken keys and delete | `migrateSavedAgents()` backfills UUID on first load |

### Architecture Decisions

**Component split** — Monolithic 410-line `App.tsx` → 10 focused files. Each component has a single responsibility and isolated re-render scope. State ownership stays in `App.tsx` (composition root); children receive data and callbacks via typed props.

**Dark theme via CSS custom properties** — 30+ design tokens defined in `@theme {}` block in `index.css`. All components use Tailwind utilities that reference these tokens. Zero inline `style={{}}` anywhere. Theme can be swapped by changing one block of values.

**DnD with @dnd-kit** — Two separate `DndContext` instances for skills and layers (prevents cross-list dragging). `SavedAgentsList` has its own `DndContext` with `rectSortingStrategy` for grid layout. `PointerSensor` uses distance constraint to prevent accidental drags on remove buttons. Keyboard accessible via `KeyboardSensor`.

**Edit mode** — `editingAgentId` tracks which saved agent is loaded. Save updates in-place (same UUID). Cancel resets to create mode. Deleting the active agent auto-exits edit mode.

**Reusable ConfirmDialog** — Single component with `title`, `message`, `variant` props replaces all native `confirm()` and `alert()`. Backdrop click, Escape key, `aria-labelledby` + `aria-describedby`.

**localStorage sync** — Side-effect-free state updaters. A single `useEffect` watches `savedAgents` and persists to `localStorage` after React commits. No `localStorage.setItem` inside `setSavedAgents(prev => ...)`.

### UI/UX Highlights

- Dark ops dashboard — Space Grotesk + DM Sans, indigo accent, near-black surfaces
- Skeleton loading with shimmer animation during 1-3s simulated fetch
- Color-coded chips — 6 category/type colors (action, info, reasoning, personality, context, formatting)
- Sortable chips with drag handle (grip dots) + 24px SVG × remove button
- Saved agent cards with stat pills, provider badge, icon load button, icon-only trash
- Toast notifications — non-blocking, auto-dismiss 3s, proper timer cleanup
- Form validation — name 3-20 chars (trimmed), profile required, provider required
- Responsive — single column mobile, two-column desktop, 1→4 column card grid
- Accessibility — `focus-visible` ring, `aria-label` on all controls, `aria-live` on toast, `prefers-reduced-motion`, keyboard DnD

### AI Tools Used

- **Claude Code (Claude Opus 4)** — Bug analysis, component architecture planning, code review, implementation across all files. Used for identifying the 9 intentional bugs, designing the dark theme token system, implementing @dnd-kit sortable, and iterating on UX details.

---

*CV is in `public/Resume of Mazharul Islam.pdf`*
