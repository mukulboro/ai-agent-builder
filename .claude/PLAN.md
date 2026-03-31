---
name: project-plan
description: Master plan tracking all phases of the AI Agent Builder transformation
type: project
---

# AI Agent Builder - Master Plan

## Project Goal

Transform a buggy, unstyled React scaffold into a polished, performant, drag-and-drop AI Agent Builder with Zustand state management.

---

## Phase 1: Bug Analysis & Documentation ✅ COMPLETE

- [x] Document intentional bugs in BUGS.md
- [x] Create AGENTS.md with project rules
- [x] Create DESIGN.md with design reference
- [x] Setup husky git hooks

---

## Phase 2: Bug Fixes ✅ COMPLETE

**Status**: Complete

Fix each documented bug systematically:

- [x] #1 - State Mutation (`src/App.tsx:121-123`) — Direct mutation of selectedLayers array
- [x] #2 - Unnecessary Refetch (`src/App.tsx:126,137,209`) — fetchAPI() called on every selection
- [x] #3 - Stale Closure (`src/App.tsx:80-90`) — Analytics interval captures stale agentName
- [x] #4 - Missing Dependencies — useEffect dependency arrays incorrect (fixed via useRef)
- [x] #5 - Inefficient Finds — Multiple .find() calls for same item

---

## Phase 3: Architecture Refactor (CURRENT)

**Status**: Pending

Extract components and establish proper file structure:

- [ ] Create `src/types/index.ts` — Centralized TypeScript interfaces
- [ ] Create `src/hooks/` — Custom hooks (useAgentData)
- [ ] Create `src/store/index.ts` — Zustand store for agent state
- [ ] Create `src/utils/` — Helper functions

---

## Phase 4: Dependencies ✅ COMPLETE

- [x] Install @dnd-kit packages (core, sortable, utilities)
- [x] Install Tailwind CSS v4 + Vite plugin
- [x] Configure vite.config.ts
- [x] Add Zustand state management

---

## Phase 5: UI Implementation

**Status**: Pending

### Design Decisions (from Figma annotations)

| Decision    | Choice                     | Reason                                      |
| ----------- | -------------------------- | ------------------------------------------- |
| Layout      | Desktop-first 3-panel      | Requires min ~900px, stacks below 768px     |
| DnD Library | dnd-kit over RBD           | Actively maintained, React 18+, better a11y |
| State       | Zustand over prop drilling | Preview is 3 levels deep from Canvas        |
| Provider    | Dropdown, not chip         | Only one provider active at a time          |

### Color Encoding

- **Blue** = Profiles
- **Teal** = Skills
- **Purple** = Layers

### Implementation Tasks

- [ ] Create `src/components/ComponentLibrary.tsx` — Draggable chip sources
- [ ] Create `src/components/DraggableChip.tsx` — Individual draggable item
- [ ] Create `src/components/AssemblyCanvas.tsx` — Drop slots with dot-grid background
- [ ] Create `src/components/DropSlot.tsx` — Typed drop zones (empty/filled states)
- [ ] Create `src/components/AgentPreview.tsx` — Live read-only output panel
- [ ] Create `src/components/SavedAgentsGallery.tsx` — Horizontal scroll cards
- [ ] Create `src/components/Header.tsx` — Terminal-style header

### Interaction States to Implement

- [ ] Drag start — Chip lifts, slot highlights
- [ ] Hover slot — Border brightens, accept indicator
- [ ] Drop — Chip snaps in, preview updates instantly
- [ ] Wrong type drop — Chip returns, slot shakes
- [ ] Remove chip — × on hover, returns to library
- [ ] Save — Button pulses green, card appears in gallery

---

## Phase 6: Final Polish

**Status**: Pending

- [ ] Add CV.pdf to public folder
- [ ] Ensure accessibility (keyboard navigation, ARIA labels)
- [ ] Test responsive breakpoints
- [ ] Final performance audit
- [ ] Update documentation

---

## Commit Sequence

Follow conventional commit format in this order:

1. `fix: remove stale useEffect dependency arrays`
2. `fix: wrap expensive calculations in useMemo`
3. `feat: add Zustand store for agent state`
4. `feat: add dnd-kit drag-and-drop to canvas`
5. `feat: implement 3-panel layout with component library`
6. `feat: add agent preview panel with live updates`
7. `feat: add saved agents gallery`
8. `style: apply terminal-themed design system`
9. `chore: add CV to public folder`

---

## How to Apply

When working on this project:

1. Reference BUGS.md before making code changes
2. Reference DESIGN.md for UI/styling decisions
3. Update checkboxes in this plan after completing tasks
4. Follow AGENTS.md conventions for code structure
5. Use TaskCreate tool for active progress tracking
