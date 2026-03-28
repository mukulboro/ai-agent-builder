---
name: project-plan
description: Master plan tracking all phases of the AI Agent Builder transformation
type: project
---

# AI Agent Builder - Master Plan

## Project Goal

Transform a buggy, unstyled React scaffold into a polished, performant, visually striking AI Agent Builder with drag-and-drop interface.

---

## Phase 1: Bug Analysis & Documentation ✅

**Status**: Complete

Documented all intentional bugs and performance issues found in the original codebase. See BUGS.md for details.

---

## Phase 2: Bug Fixes

**Status**: Pending

Fix each documented bug systematically:

| Bug | Status | Description |
|-----|--------|-------------|
| #1 - State Mutation | ⬜ Pending | Direct mutation of selectedLayers array |
| #2 - Unnecessary Refetch | ⬜ Pending | fetchAPI() called on every selection |
| #3 - Stale Closure | ⬜ Pending | Analytics interval captures stale agentName |
| #4 - Missing Dependencies | ⬜ Pending | useEffect dependency arrays incorrect |
| #5 - Inefficient Finds | ⬜ Pending | Multiple .find() calls for same item |

---

## Phase 3: Architecture Refactor

**Status**: Pending

Extract components and establish proper file structure:

- Create `src/components/` directory structure
- Create `src/hooks/` for custom hooks (useAgentData, useLocalStorage)
- Create `src/types/` for centralized type definitions
- Create `src/utils/` for helper functions

---

## Phase 4: Install Dependencies

**Status**: Pending

Add required packages for redesign:

```bash
bun add @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities tailwindcss
bun add -d @tailwindcss/vite
```

---

## Phase 5: UI Design & Implementation

**Status**: Pending

Design a distinctive, memorable drag-and-drop interface:

### Design Direction
**Aesthetic**: Industrial/utilitarian with refined edges - think "configuration terminal" meets modern dashboard

**Key Features**:
- Drag-and-drop canvas for assembling agent components
- Visual "building blocks" metaphor - skills/layers as draggable chips
- Real-time preview panel showing assembled agent
- Smooth animations on drag operations
- Responsive layout for mobile/desktop

**Typography**: Distinctive geometric/technical fonts
- Display: JetBrains Mono or IBM Plex Mono (code-like feel)
- Body: DM Sans or Outfit (clean, modern)

**Color Palette**:
- Dark theme with neon accent (cyberpunk-lite)
- Primary: Deep charcoal backgrounds
- Accent: Electric cyan or vivid green for interactions
- Cards: Slightly elevated dark surfaces

---

## Phase 6: Final Polish

**Status**: Pending

- Add micro-interactions and animations
- Ensure accessibility (keyboard navigation, screen reader)
- Test responsive behavior
- Add CV.pdf to public folder
- Final performance audit

---

## How to Apply

When working on this project:
1. Always reference BUGS.md before making code changes
2. Update this plan after completing each phase
3. Mark individual tasks as complete when done
4. Follow AGENTS.md conventions for code structure