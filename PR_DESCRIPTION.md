# PR: Refactor AI Agent Builder with DnD UX, Performance Fixes, and Accessibility Polish

## Summary
This PR transforms the initial scaffold into a modular, production-ready React app with:
- bug and anti-pattern fixes
- component and hook-based architecture
- drag-and-drop builder UX (dnd-kit)
- styled-components theming and registry setup
- accessibility and keyboard interaction improvements

## DESIGN LINK
<public_url_here>

## What Was Fixed
### 1) React anti-patterns and logic bugs
- Removed repeated network refetching on every UI selection.
- Replaced mutable state updates with immutable functional updates.
- Fixed stale closure behavior in analytics heartbeat logic.
- Removed unsafe error typing and handled unknown errors safely.
- Replaced index-based list keys for saved agents with stable IDs.

### 2) Performance and state management improvements
- Extracted data loading into `useAgentData`.
- Extracted local storage persistence into `useLocalStorageState`.
- Extracted session timer into `useSessionTimer`.
- Added memoized lookup maps for profile/skill/layer resolution.
- Kept selection updates focused and cheap.

## UI/UX Upgrade
### New builder interaction
- Replaced select-driven construction with drag-and-drop agent composition.
- Added clear drop zones for:
  - base profile
  - skills (sortable)
  - personality layers (sortable)
  - provider

### Visual redesign
- Introduced styled-components theme tokens and global style system.
- Added reusable shared UI primitives (buttons, surfaces, inputs).
- Improved visual hierarchy, spacing, and mobile responsiveness.

## Accessibility Improvements
- Keyboard-friendly drag interactions via dnd-kit keyboard sensor.
- ARIA labels on draggable and removable controls.
- Semantic drop-zone regions with label/hint associations.
- Screen-reader live announcements for drag state updates.
- Global focus-visible styling and reduced-motion support.

## Architecture Changes
- Componentized UI structure:
  - `src/components/PaletteColumn.tsx`
  - `src/components/BuilderCanvas.tsx`
  - `src/components/SavedAgentsSection.tsx`
- Drag-and-drop building blocks:
  - `src/components/dnd/DraggableSourceItem.tsx`
  - `src/components/dnd/DropZone.tsx`
  - `src/components/dnd/SortableSelectionItem.tsx`
- Styling system:
  - `src/styles/theme.ts`
  - `src/styles/GlobalStyles.ts`
  - `src/styles/StyledComponentsRegistry.tsx`

## Dependencies Added
- `styled-components`
- `@dnd-kit/core`
- `@dnd-kit/sortable`
- `@dnd-kit/utilities`

## Validation
Executed locally:
- `npm run lint`
- `npm run build`

Both commands pass.

## AI Tool Usage
I used AI-assisted coding support for:
- architecture decomposition into reusable components/hooks
- identifying React anti-patterns and safe state update strategies
- refining accessibility semantics and keyboard DnD behavior
- generating and validating refactor iterations

## Notes for Submission Checklist
- [ ] Add CV PDF to `public/` (required)
- [ ] Replace DESIGN LINK placeholder with your public design URL (if available)
