# AI Agent Builder - Design Reference

> This document reflects the implemented UI. Treat this as the single source of truth for the current design.

---

## 1. Concept & Aesthetic

**Theme:** Terminal-meets-motherboard. A developer power tool, not a consumer app.

**Personality:** Precise, minimal, monospaced. The feeling of a circuit board schematic or a CLI dashboard.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, @dnd-kit

---

## 2. Typography

**Font Family:**

```
JetBrains Mono, monospace
```

**Type Scale:**
| Role | Size | Usage |
| ----------------- | --------- | ---------------------------------------- |
| App title | text-base | Header: AI_AGENT_BUILDER |
| Section label | text-xs | PROFILES, SKILLS, SAVED AGENTS |
| Chip text | text-xs | Draggable chips in library and canvas |
| Preview label | text-xs | NAME, PROFILE, PROVIDER |
| Preview tag | text-[10px] | Skills/layers tags in preview |
| Save button | text-sm | [ SAVE_AGENT ] |
| Saved agent name | text-sm | Agent card title |
| Loading text | text-base | [FETCHING_CONFIGURATION...] |

---

## 3. Color System

### Base Palette (Light Mode)

```css
--bg-primary: #ffffff /* panel backgrounds */ --bg-secondary: #f5f4f0
  /* header, gallery, sidebar accents */ --bg-tertiary: #eeede8 /* canvas background */
  --text-primary: #1a1a18 --text-secondary: #5f5e5a --text-tertiary: #888780
  --border-tertiary: rgba(0, 0, 0, 0.1) --border-secondary: rgba(0, 0, 0, 0.18);
```

### Component Type Colors

| Type     | Background | Border  | Text        |
| -------- | ---------- | ------- | ----------- |
| Profile  | #e6f1fb    | #85b7eb | #0c447c     |
| Skill    | #e1f5ee    | #5dcaa5 | #085041     |
| Layer    | #eeedfe    | #afa9ec | #3c3489     |
| Provider | #ef9f27    | -       | (amber dot) |

### Status Colors

- **Green (success/save):** #639922
- **Red (reject/delete):** #E24B4A

---

## 4. Layout

### Structure

```
┌────────────────────────────────────────────────────┐
│  HEADER  (40px)                                    │
├──────────┬─────────────────────────┬───────────────┤
│  LEFT    │      CANVAS             │  RIGHT        │
│  1fr     │      2fr                │  1fr          │
├──────────┴─────────────────────────┴───────────────┤
│  SAVED AGENTS GALLERY (collapsible)               │
└────────────────────────────────────────────────────┘
```

### Responsive Breakpoints

| Breakpoint | Behavior                                |
| ---------- | --------------------------------------- |
| ≥ 960px    | 3-panel horizontal layout               |
| 768-959px  | Canvas full width, panels stacked below |
| < 768px    | Single column stack                     |

---

## 5. Components

### 5.1 Header

- Height: 40px
- Background: bg-secondary
- Left: Title `AI_AGENT_BUILDER` with green underscore
- Right: Timer badge with ⏱ icon (mm:ss format)

### 5.2 ComponentLibrary (Left Panel)

- Section labels: `text-xs`, uppercase, tracking-wide
- Chips: Pill-shaped, type-specific colors, `text-xs`
- Provider: Dropdown select
- Items disappear from library when dropped in canvas

### 5.3 AssemblyCanvas (Middle Panel)

- Background: Dot-grid pattern
- Slots for PROFILE, SKILLS, LAYERS, PROVIDER
- Profile slot: Solid border, shows avatar when filled
- Skills/Layers slots: Dashed border, chips with "+ drop here" placeholder
- Provider: Amber rounded square indicator
- Click chip to remove (returns to library)

### 5.4 AgentPreview (Right Panel)

- Name: Input field (no border)
- Profile + Provider: Single bordered card
- Skills/Layers: Neutral tags (`text-[10px]`)
- Save button: Border only, no background fill
- Disabled when name is empty

### 5.5 SavedAgentsGallery (Bottom)

- Collapsible: Click header to toggle
- Shows agent count
- "clear all" button when expanded
- Cards: 160px width, click to load, × to delete
- "+ new agent" card clears form

---

## 6. Interactions

### Drag and Drop

- Drag chip from library → drops into matching slot
- Wrong type: Slot shakes, chip returns
- Chip in canvas: Click to remove, returns to library
- DragOverlay shows chip being dragged

### Save Flow

- Enter name → button enables
- Click save → agent appears in gallery
- Form clears after save

### Loading States

- Initial load: `[FETCHING_CONFIGURATION...]` centered, pulsing
- Error: Shows error message centered

---

## 7. State Management (Zustand)

```ts
interface AgentState {
  // Data
  data: AgentData | null
  loading: boolean
  error: string | null

  // Selections
  selectedProfile: string
  selectedSkills: string[]
  selectedLayers: string[]
  selectedProvider: string
  agentName: string

  // Persisted
  savedAgents: SavedAgent[]
}
```

- Persist middleware saves only `savedAgents` to localStorage
- Components select only needed state slices

---

## 8. File Structure

```
src/
  components/
    Header.tsx
    ComponentLibrary.tsx
    DraggableChip.tsx
    AssemblyCanvas.tsx
    DropSlot.tsx
    DropPlaceholder.tsx
    AgentPreview.tsx
    SavedAgentsGallery.tsx
  store/
    index.ts
  types/
    index.ts
  App.tsx
  main.tsx
  index.css
```

---

_Last updated: Final implementation_
