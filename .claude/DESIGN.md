---
name: design-system
description: Figma annotation reference for AI Agent Builder UI implementation
type: project
---

# AI Agent Builder - Design Reference

## Design Source

Figma annotation layer: `ai_agent_builder v0.1`
Screenshot reference: `/home/limon/Pictures/screenshot-2026-03-29_10-41-08.png`

---

## Layout Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER                                                     │
├────────────────┬─────────────────────┬──────────────────────┤
│  COMPONENT     │   ASSEMBLY CANVAS   │   AGENT PREVIEW      │
│  LIBRARY       │   (motherboard)     │   (live output)      │
│  (left panel)  │   (center panel)    │   (right panel)      │
├────────────────┴─────────────────────┴──────────────────────┤
│  SAVED AGENTS GALLERY                                       │
└─────────────────────────────────────────────────────────────┘
```

**Desktop-first**: 3-panel layout requires min ~900px. Stacks vertically below 768px. Mobile not prioritized.

---

## Component Library (Left Panel)

### 1. Draggable Chip Sources
Each chip is a dnd-kit `<Draggable>`. Source for all drag operations.

### 2. Color Encoding
Color = component type. Consistent across library + canvas:

| Component | Color | CSS Class |
|-----------|-------|-----------|
| Profiles | Blue | `.chip-profile` |
| Skills | Teal | `.chip-skill` |
| Layers | Purple | `.chip-layer` |

### 3. Provider as Select
Only one provider active at a time — dropdown, NOT draggable chip.

---

## Assembly Canvas (Center Panel)

### 4. Dot-grid Background
Signals "workspace" to user. Implementation:
```css
background-image: radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px);
background-size: 20px 20px;
```
No JavaScript required. Same visual language as Figma/Retool.

### 5. Typed Drop Slots
- Profile slot = 1 chip max (single slot)
- Skills slot = multiple chips
- Layers slot = multiple chips
- Slots reject wrong type via dnd-kit `data` attribute

### 6. Slot State: Empty vs Filled

| State | Visual |
|-------|--------|
| Empty | Dashed border + italic hint text ("Drag profile here") |
| Filled | Solid border + green dot indicator |

### 7. Chip Removal
Click × on a chip inside a slot to remove it. Chip returns to library (no delete, no permanent removal).

---

## Agent Preview (Right Panel)

### 8. Live Read-only Output
Updates on every drop event via shared Zustand store. No save needed to preview.

### 9. Save Button
Serializes store → appends to saved agents array → triggers gallery update.

### 10. Terminal Aesthetic
- Monospace font (VT323 or IBM Plex Mono)
- `[ SAVE_AGENT ]` button label
- Dev-tool personality — intentional, not default
- Dark theme with subtle glow effects

---

## Key Interaction States

| State | Behavior |
|-------|----------|
| Drag start | Chip lifts, slot highlights as valid target |
| Hover slot | Slot border brightens, accepts indicator shown |
| Drop | Chip snaps in, preview panel updates instantly |
| Wrong type drop | Chip returns to origin, slot shakes |
| Remove chip | × appears on hover, click returns to library |
| Save | Button pulses green, card appears in gallery |

---

## Design Decisions for PR

### A. Desktop-first
3-panel layout requires min ~900px. Stacks vertically below 768px but mobile not prioritized.

### B. dnd-kit over React Beautiful DnD
- Actively maintained
- React 18+ compatible
- Better accessibility primitives

### C. Zustand over Prop Drilling
Preview panel is 3 levels from Canvas — context or Zustand justified.

**State structure**:
```typescript
// Zustand store
selectedProfile: string | null
selectedSkills: string[]
selectedLayers: string[]
selectedProvider: string | null
agentName: string
savedAgents: SavedAgent[]
```

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Library → chips | dnd-kit Draggable |
| Canvas → slots | dnd-kit DropTarget |
| Preview → live | Zustand subscription |
| Gallery → cards | Horizontal scroll |
| State | Zustand store |
| DnD | @dnd-kit/core + sortable |
| Style | Tailwind + CSS variables |

---

## How to Apply

When implementing UI:
1. Use color encoding exactly as specified (Blue/Teal/Purple)
2. Implement dot-grid background with CSS radial-gradient
3. Typed slots must reject wrong component types
4. Terminal aesthetic on preview panel (monospace, [ SAVE_AGENT ])
5. Chip removal returns to library, never deletes
6. All interaction states from table must be implemented