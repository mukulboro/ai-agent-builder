# AI Agent Profile Builder

Live Preview: https://ai-agent-builder-murex.vercel.app/

## Summary

This PR upgrades the initial scaffold into a polished, responsive AI Agent Builder with improved React state handling, drag-and-drop prioritization, safer persistence logic, and stronger UX feedback.

## Bugs and Anti-Patterns Fixed

1. Fixed direct state mutation issue.
   Before: list updates relied on mutation-style patterns (for example push + set same array reference).
   After: all list updates use immutable patterns (spread, filter, arrayMove), which guarantees React detects changes reliably.

2. Fixed unnecessary repeated data fetch behavior.
   Before: API-like loading was being triggered from interaction handlers that should only update local UI state.
   After: data fetching is isolated in useAgentData and runs once at mount, reducing redundant network calls and improving responsiveness.

3. Fixed monolithic component anti-pattern.
   Before: data loading, storage, rendering, and interaction logic were tightly coupled.
   After: responsibilities are split into focused hooks and components, improving readability, testability, and maintenance.

4. Fixed weak form validation flow.
   Before: save actions could proceed with missing required fields.
   After: save is validated for agent name, profile, and provider, with inline user feedback.

5. Fixed unsafe persisted state bootstrap risk.
   Before: corrupted local storage payloads could break saved state initialization.
   After: guarded JSON parsing with fallback behavior prevents runtime crash on malformed storage values.

6. Fixed destructive action UX risk.
   Before: users could lose edits while switching loaded blueprints.
   After: unsaved-change detection and confirmation dialog protect against accidental state loss.

## Architecture Improvements

1. Data fetching extracted to src/hooks/useAgentData.ts.
2. Saved blueprint persistence extracted to src/hooks/useSavedAgents.ts.
3. Main flows decomposed into reusable components:
   src/components/DragDropBuilder.tsx
   src/components/PreviewPanel.tsx
   src/components/SavedAgentsPanel.tsx
   src/components/NavigationBar.tsx
   src/components/AboutMeSection.tsx
   src/components/AppLayout.tsx
   src/components/Toast.tsx
4. Types centralized in src/types.ts for safer contracts.

## UI and UX Enhancements

1. Implemented drag-and-drop ordering using dnd-kit for skills and layers.
2. Added colorful badges for skill category and layer type to improve scanability.
3. Added live preview with quick remove actions.
4. Added responsive top navigation with section scrolling.
5. Added session runtime and saved blueprint counters.
6. Added About Me section with portfolio links, CV preview, and CV download.
7. Added confirmation modal and toast feedback for key actions.

## Validation

1. npm run lint passed.
2. npm run build passed.
3. npm run dev passed.

## AI Tool Usage

1. GitHub Copilot: refactoring support, component extraction, TypeScript-safe edits.
2. LLM assistance: review checklisting, requirement mapping, PR wording.

## Required Challenge Artifacts

1. CV PDF added in public/cv.pdf.
2. Live preview link included above.

## Checklist

1. React bugs and anti-patterns fixed.
2. Drag-and-drop builder implemented.
3. Code structure and readability improved.
4. Responsive and modern UI delivered.
5. Lint and build passing.
6. CV included in public folder.
