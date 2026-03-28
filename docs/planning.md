# Build plan (reference)

Stack: Vite + React + TS, **Tailwind**, **@dnd-kit**. Package manager: **Bun** (`bun install`, `bun run dev`, `bun run build`). Cursor rules: `.cursor/rules/agent-builder.mdc`.

## Goal

Fix perf/React bugs → stable data layer → DnD builder → polish → PR + `public/cv.pdf`.

## Flow (order of work)

1. **Tailwind** — wire Vite/Tailwind; global base styles; replace layout shell.
2. **Catalog load** — fetch `/data.json` once (+ optional **Reload** button). Remove fetch from selection handlers.
3. **State fixes** — immutable skill/layer arrays; correct `useEffect` deps (e.g. heartbeat if kept); isolate session timer in a small child to cut re-renders.
4. **Hooks** — `useAgentCatalog` (load/error/refresh), `useSavedAgents` (CRUD + `localStorage`). Add `version` + per-agent `id` in saved JSON if migrating.
5. **DnD** — palette (catalog) → drop targets; dedupe on add; **sortable** lists for build order; remove via button and/or trash zone; keyboard-friendly sensors.
6. **Save / load** — same `SavedAgent` fields (`name`, `profileId`, `skillIds`, `layerIds`, `provider`); load into form state; stable list keys.
7. **Polish** — responsive layout, loading/error/empty states, `bun run build` + `bun run lint` clean.
8. **PR** — bugs fixed table, architecture 5 lines, AI tools line, screenshots optional.

## Saved data (browser)

- Key: `savedAgents`
- Value: JSON array of `{ id?, name, profileId, skillIds, layerIds, provider?, version? }`

## Maintenance

- Update this file when scope or storage shape changes.
- Keep commits one theme each (tooling → fixes → hooks → DnD → polish).

