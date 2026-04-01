# AI Agent Builder - Project Rules

This document defines the rules and conventions for working on this project.

## Project Overview

This is an AI Agent Profile Builder - a React application that allows users to configure AI agents by selecting profiles, skills, personality layers, and providers. The goal is to transform a buggy, unstyled scaffold into a polished, performant, drag-and-drop interface.

## Technical Stack

- **Framework**: React 19.2.4 with TypeScript
- **Build Tool**: Vite 8.0.0
- **Package Manager**: Bun (bun.lock present)
- **Compiler**: Babel with React Compiler plugin
- **Linting**: ESLint with React Hooks plugin

## Code Conventions

### React Best Practices

- Never mutate state directly - always use spread operators or immutable patterns
- Use proper dependency arrays in useEffect hooks
- Memoize expensive computations with useMemo/useCallback
- Extract reusable components into separate files
- Use TypeScript strict mode - maintain type safety

### Performance Rules

- Avoid unnecessary API calls - cache data that doesn't change
- Use React Compiler optimizations (babel-plugin-react-compiler)
- Minimize re-renders with proper state structure
- Lazy load components where appropriate

### Styling Approach

- Will use Tailwind CSS for the redesign
- Drag-and-drop interface using @dnd-kit/core
- Modern, responsive design
- Avoid inline styles - use CSS classes/Tailwind

## Task Workflow

1. Document bugs found in BUGS.md
2. Fix bugs systematically, one at a time
3. Track progress in PLAN.md
4. Implement new UI with drag-and-drop
5. Ensure all changes are tested

## File Organization

```
src/
├── components/               # Reusable UI components
│   ├── ComponentLibrary.tsx  # Draggable chip sources
│   ├── DraggableChip.tsx     # Individual draggable item
│   ├── AssemblyCanvas.tsx    # Drop slots with dot-grid
│   ├── DropSlot.tsx          # Typed drop zones
│   ├── DropPlaceholder.tsx   # "+ drop here" placeholder
│   ├── AgentPreview.tsx      # Live read-only output
│   ├── SavedAgentsGallery.tsx # Collapsible saved agents
│   └── Header.tsx            # Terminal-style header
├── store/                    # Zustand state management
│   └── index.ts              # Agent store with persist
├── types/                    # TypeScript type definitions
│   └── index.ts              # Centralized interfaces
├── App.tsx                   # Main app with DndContext
├── main.tsx                  # Entry point
└── index.css                 # Global styles (Tailwind)
```

## Dependencies

Core dependencies (installed):

- `@dnd-kit/core` - Core drag-and-drop
- `@dnd-kit/sortable` - Sortable lists
- `@dnd-kit/utilities` - DnD helpers
- `tailwindcss` - CSS framework v4
- `@tailwindcss/vite` - Vite plugin for Tailwind
- `zustand` - State management

## Working Rules (CRITICAL)

These rules must be followed on every code change:

1. **Explain Before Changing**: Always explain WHAT you're changing and WHY before modifying any file. This includes:
   - What the current state is
   - What needs to change
   - Why this change is necessary
   - How it fits into the larger architecture

2. **One File At A Time**: Never modify multiple files in a single operation. Each file change must be:
   - Explained individually
   - Executed separately
   - Verified before moving to next file

3. **Design Reference**: Always reference DESIGN.md before making UI/styling changes to maintain aesthetic consistency.

4. **Comments Explain WHY, Not WHAT**: Code already shows what it does. Comments should explain:
   - Why this code exists (context, reasoning)
   - Why this approach was chosen (trade-offs, constraints)
   - Why this optimization is needed (performance, UX)

   Bad: `// Create a lookup map` (redundant — code shows this)
   Good: `// Pre-compute lookup maps to avoid O(n) .find() on every render`

## Commit Guidelines

Use conventional commit format with logical chunks:

```
fix: remove stale useEffect dependency arrays
fix: wrap expensive calculations in useMemo
feat: add dnd-kit drag-and-drop to canvas
feat: implement 3-panel layout with component library
feat: add agent preview panel with live updates
feat: add saved agents gallery
style: apply terminal-themed design system
chore: add CV to public folder
```

Commit rules:

- Each bug fix should be a separate logical commit
- Each feature addition should be a separate commit
- Style changes grouped together
- Write clear commit messages explaining what was fixed/changed
