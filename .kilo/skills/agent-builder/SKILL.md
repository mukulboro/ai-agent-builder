---
name: agent-builder
description: Guide for building and maintaining the AI Agent Builder React app. Use when adding new components, fixing React bugs, or working with Tailwind CSS in this project.
---

# AI Agent Builder — Development Guide

## Project Stack
- React 19 + TypeScript
- Vite 8 (build tool)
- Tailwind CSS v4 (via @tailwindcss/vite plugin)

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Type-check + production build
- `npm run lint` — ESLint check

## File Structure
```
src/
├── types/index.ts              — All TypeScript interfaces
├── components/
│   ├── Toast.tsx               — Toast notifications
│   ├── Header.tsx              — App header
│   ├── ConfigurationPanel.tsx  — Left pane dropdowns
│   ├── AgentPreview.tsx        — Right pane preview + save
│   └── SavedAgents.tsx         — Bottom saved agents panel
└── App.tsx                     — Main orchestrator
```

## Conventions
1. All types go in `src/types/index.ts`
2. Use `import type` for type-only imports (verbatimModuleSyntax enabled)
3. Use Tailwind classes, no inline `style={{}}`
4. Use `useCallback` for event handlers passed as props
5. Always create new arrays/objects when updating state (no mutation)
6. Use `crypto.randomUUID()` for unique IDs
7. Use `useRef` for values that shouldn't trigger re-renders

## Adding a New Component
1. Create `src/components/YourComponent.tsx`
2. Define a props interface above the function
3. Export a named function component (not default)
4. Use Tailwind classes for styling
5. Import and use in `App.tsx` or parent component

## Data Model
- `AgentData` — loaded from `/data.json` (profiles, skills, layers)
- `SavedAgent` — persisted to `localStorage` under key `savedAgents`
