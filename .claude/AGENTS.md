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
├── components/          # Reusable UI components
│   ├── AgentBuilder/    # Main builder component
│   ├── DraggableItem/   # Drag-and-drop items
│   ├── DropZone/        # Target areas for drops
│   └── SavedAgents/     # Saved agent cards
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
├── utils/               # Helper functions
├── App.tsx              # Main app entry
└── index.css            # Global styles (Tailwind)
```

## Dependencies to Add

For drag-and-drop interface:
- `@dnd-kit/core` - Core drag-and-drop
- `@dnd-kit/sortable` - Sortable lists
- `@dnd-kit/utilities` - DnD helpers
- `tailwindcss` - Styling framework
- `@tailwindcss/vite` - Vite plugin for Tailwind v4

## Commit Guidelines

- Each bug fix should be a separate logical commit
- UI redesign can be a larger commit after bugs are fixed
- Write clear commit messages explaining what was fixed/changed