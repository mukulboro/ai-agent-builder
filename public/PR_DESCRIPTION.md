# AI Agent Profile Builder 

-Live Preview: https://ai-agent-builder-murex.vercel.app/

## Summary

This PR transforms the initial scaffold into a production-ready AI Agent Builder with improved React architecture, drag-and-drop capability ordering, responsive UX, and persistent blueprint management.

## What I Fixed (React bugs and anti-patterns)

1. Removed state mutation patterns and switched to immutable updates for selection changes.
2. Refactored data loading into a dedicated hook and avoided unnecessary repeated fetches tied to every field interaction.
3. Split monolithic logic into focused components and hooks to reduce render complexity and improve maintainability.
4. Added explicit validation flow for required fields before saving a blueprint.
5. Added safe handling for local storage parsing and synchronized persistence for saved blueprints.
6. Added unsaved-change detection and confirmation flow before destructive actions (load/unload switching).

## Architecture and Code Quality Improvements

1. Extracted data and persistence logic:
   - src/hooks/useAgentData.ts
   - src/hooks/useSavedAgents.ts
2. Modularized UI into reusable components:
   - src/components/DragDropBuilder.tsx
   - src/components/PreviewPanel.tsx
   - src/components/SavedAgentsPanel.tsx
   - src/components/NavigationBar.tsx
   - src/components/AppLayout.tsx
   - src/components/Toast.tsx
3. Added typed domain models in src/types.ts.
4. Kept lint/build pipeline clean and passing.

## UI/UX Enhancements

1. Implemented drag-and-drop ordering with dnd-kit for selected skills and layers.
2. Added live preview panel with quick remove actions.
3. Added responsive navigation and section-based movement for mobile and desktop.
4. Introduced polished visual system (cards, gradients, utility classes, motion) with Tailwind and custom CSS tokens.
5. Added session status and blueprint state visibility (loaded/dirty indicators).

## Testing and Validation

1. npm run lint -> pass
2. npm run build -> pass
3. npm run dev -> pass

## AI Tools Used

1. GitHub Copilot for refactoring assistance and implementation acceleration.
2. LLM support for architecture review, validation checklisting, and PR drafting.

## Checklist

- Fixed intentional React bugs and anti-patterns
- Implemented drag-and-drop based builder experience
- Improved code structure and readability
- Responsive and modern UI/UX
- Lint and build passing
- Added CV PDF inside public folder (required)
- Added/updated Live Preview Link above
