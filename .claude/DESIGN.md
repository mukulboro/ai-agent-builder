---
name: design-system
description: Design reference based on provided screenshot for AI Agent Builder
type: project
---

# AI Agent Builder - Design Reference

## Design Source

Reference screenshot: `/home/limon/Pictures/screenshot-2026-03-29_10-41-08.png`

---

## Layout Structure

### 3-Panel Layout (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER                                                     │
├────────────────┬─────────────────────┬──────────────────────┤
│  COMPONENT     │   ASSEMBLY CANVAS   │   AGENT PREVIEW      │
│  LIBRARY       │   (Drop Zones)      │   (Live Output)      │
│  ~25% width    │   ~40% width        │   ~35% width         │
├────────────────┴─────────────────────┴──────────────────────┤
│  SAVED AGENTS GALLERY                                       │
└─────────────────────────────────────────────────────────────┘
```

### Left Panel: Component Library

Organized by category with section headers:
- **Profiles** - Base agent profiles (selectable cards)
- **Skills** - Capability modules (draggable chips)
- **Layers** - Personality/reasoning layers (draggable chips)
- **Providers** - AI model providers (dropdown or selectable)

Each item shows:
- Name (primary text)
- Category badge/label
- Description (secondary text or tooltip)

### Center Panel: Assembly Canvas

Vertical drop zones:
- **Profile Slot** - Single profile selection area
- **Skills Zone** - Multiple skills drop area
- **Layers Zone** - Multiple layers drop area
- **Provider Selector** - Provider selection

Visual indicators:
- Empty state prompts ("Drag here", "Select a profile")
- Dashed borders for drop areas
- Glow/highlight on drag hover

### Right Panel: Agent Preview

Live assembled configuration:
- Shows selected profile with details
- Lists added skills
- Lists added layers
- Shows selected provider
- Agent name input field
- Save button

### Bottom Panel: Saved Agents Gallery

Horizontal card layout showing saved agents:
- Agent name
- Summary of configuration
- Load/Delete actions

---

## Visual Style Notes

From screenshot analysis:
- Dark theme background
- Card-based components with subtle elevation
- Clean section separators
- Category badges on items
- Organized, scannable layout
- Modern, minimal aesthetic

---

## Component Design

### Draggable Chip/Card
- Rounded corners
- Name as primary text
- Category indicator (badge or label)
- Description visible or on hover
- Drag handle visual cue

### Drop Zone
- Clear visual boundary
- Empty state placeholder text
- Hover state when item approaches
- Accept/reject visual feedback

### Saved Agent Card
- Compact summary view
- Action buttons (Load, Delete)
- Key stats (skills count, layers count)

---

## Implementation Notes

1. Use Tailwind CSS for styling
2. Use @dnd-kit for drag-and-drop
3. Match the screenshot's visual hierarchy
4. Ensure responsive behavior for smaller screens

---

## How to Apply

When implementing:
1. Reference this screenshot for exact layout
2. Match component styling to screenshot
3. Maintain visual consistency across panels
4. Test against screenshot for accuracy