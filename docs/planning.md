# AI Agent Builder — What We Built

## Stack

Vite 8 · React 19 · TypeScript · Tailwind CSS v4 · @dnd-kit · Bun

## Architecture

```
src/
├── App.tsx                    — state orchestrator, toast, confirm dialog, localStorage sync
├── types.ts                   — AgentProfile, Skill, Layer, AgentData, SavedAgent
├── constants.ts               — AI_PROVIDERS, STORAGE_KEYS
├── hooks/useAgentData.ts      — single catalog fetch with simulated delay
└── components/
    ├── ConfigPanel.tsx        — dropdowns (profile, skill, layer, provider)
    ├── AgentPreview.tsx       — live preview, DnD chips, save/update form
    ├── SortableChip.tsx       — draggable skill/layer chip + ChipOverlay
    ├── SavedAgentCard.tsx     — sortable agent card + AgentCardOverlay
    ├── SavedAgentsList.tsx    — DnD-enabled card grid
    ├── ConfirmDialog.tsx      — reusable modal (delete, clear all)
    └── SessionTimer.tsx       — isolated 1s timer
```

## Data Shape

```
SavedAgent: { id (UUID), name, profileId, skillIds[], layerIds[], provider? }
localStorage key: "savedAgents"
```

---

## Completed Work

### Bug Fixes
- Fixed direct state mutation (`.push()`) on layers — used spread operator
- Fixed stale closure in analytics heartbeat — `useRef` pattern, stable interval
- Fixed stale closure in delete confirm callback — `editingAgentIdRef` reads current value
- Fixed `loading` starting `false` — changed to `true` since fetch fires on mount
- Removed `fetchAPI()` from all selection handlers — data is static, fetch once
- Replaced `key={index}` with stable `agent.id` UUID on saved agents
- Fixed duplicate `.find()` calls in profile display — extracted to variable
- Fixed `err: any` in fetch — narrowed to `err: unknown` with `instanceof Error`
- Fixed untrimmed name saved — validation and persistence both use `trimmedName`

### Performance
- Extracted `SessionTimer` into its own component — stops 1s re-render of entire app
- Analytics heartbeat uses `useRef` — no interval teardown on every keystroke
- All state mutations use functional `prev =>` updates — add, remove, save, update, delete, reorder
- No side effects inside state updaters — localStorage synced via `useEffect` on `savedAgents` change
- Save payload uses defensive spreads `[...selectedSkills]` — snapshot at save time
- Toast timer uses `useRef` — clears previous timer before new one, cleaned up on unmount
- Legacy localStorage entries without `id` are auto-migrated on first load

### Features
- **Dark ops dashboard theme** — full token system in CSS vars via Tailwind `@theme`
- **Drag-and-drop reorder** — skills, layers, and saved agent cards (via @dnd-kit)
- **Edit mode** — loading a saved agent enters edit mode, save updates it in-place
- **Cancel edit** — exits edit mode and resets form to create mode
- **Auto-exit edit mode** — deleting or clearing the agent being edited resets the form
- **Reusable ConfirmDialog** — replaces all native `confirm()` / `alert()` calls
- **Toast notifications** — non-blocking success/error, auto-dismiss 3s, no competing timeouts
- **Form validation** — name (3–20 chars, trimmed), profile required, provider required

### UI/UX
- Space Grotesk + DM Sans font pair
- Skeleton loading placeholders with shimmer animation
- Color-coded category/type chips (action, info, reasoning, personality, context, formatting)
- Sortable chips with drag handle + 24px remove button (SVG × icon)
- Saved agent cards with stat pills, provider badge, drag handle, indigo hover glow
- Load button with icon + indigo glow hover, icon-only trash button for delete
- Responsive layout — single column mobile, two-column desktop
- `cursor: pointer` on all buttons, selects, and `[role="button"]`
- `:focus-visible` ring, `aria-live` on toast, `prefers-reduced-motion` support
- `aria-label` on agent name input, drag handles, and remove/delete buttons
- `aria-describedby` on ConfirmDialog linking title and message
- Custom dark scrollbar

### Code Quality
- Zero inline `style={{}}` — 100% Tailwind
- All props typed, no `any`
- Component split for reusability and isolated render scopes
- Shared types, constants, and hooks extracted
- Side-effect-free state updaters — localStorage sync handled by `useEffect`
- TypeScript and Vite build pass with zero errors
