# UI Design Brief — AI Agent Builder

## Theme

Dark ops dashboard. Near-black surfaces, indigo accent, light-on-dark text.

### Token System (`src/index.css` via `@theme`)

| Token | Value | Usage |
|-------|-------|-------|
| `surface` | `#0f1117` | Card backgrounds |
| `surface-alt` | `#080a0f` | Page background |
| `surface-elevated` | `#141720` | Modals, drag overlays |
| `surface-hover` | `#1a1d27` | Interactive hover state |
| `border` | `#1e2231` | Default borders |
| `border-strong` | `#2d3348` | Active / hover borders |
| `text` | `#e2e8f0` | Primary text |
| `text-secondary` | `#cbd5e1` | Descriptions, card details |
| `text-muted` | `#94a3b8` | Labels, counts, empty states |
| `primary-50` | `#1e1b4b` | Subtle tint fills |
| `primary-100` | `#272362` | Badge backgrounds, focus rings |
| `primary-200` | `#3730a3` | Medium-dark accents |
| `primary-500` | `#818cf8` | Focus rings, text accents |
| `primary-600` | `#6366f1` | Buttons, badges |
| `primary-700` | `#4f46e5` | Button hover |
| `success` | `#34d399` | Save confirmation |
| `error` | `#f87171` | Validation, delete |
| `warning` | `#fbbf24` | Warning states |
| `glow` | `#6366f180` | Indigo hover glow (50% opacity) |

### Chip Colors

| Category | Background | Text |
|----------|-----------|------|
| action | `#172554` | `#60a5fa` |
| information | `#422006` | `#fbbf24` |
| reasoning | `#2e1065` | `#a78bfa` |
| personality | `#500724` | `#f472b6` |
| context | `#022c22` | `#34d399` |
| formatting | `#1e1b4b` | `#a5b4fc` |

### Typography

- **Display**: Space Grotesk (headings, card titles, brand mark)
- **Body**: DM Sans (UI text, labels, descriptions)

---

## Component Map

| Component | Role |
|-----------|------|
| `App.tsx` | State owner, toast, confirm dialog, localStorage sync via useEffect |
| `ConfigPanel` | 4 dropdowns with skeleton loading + error states |
| `AgentPreview` | Profile card, sortable skill/layer chips, save/update form with cancel |
| `SortableChip` | Drag handle + label + category badge + SVG remove button (24px) |
| `ChipOverlay` | Non-interactive elevated clone shown during chip drag |
| `SavedAgentCard` | Sortable card with stats, provider badge, icon load button, icon-only trash |
| `AgentCardOverlay` | Non-interactive elevated clone shown during card drag |
| `SavedAgentsList` | DnD grid with empty state + clear all (via ConfirmDialog) |
| `ConfirmDialog` | Reusable modal — backdrop, Escape key, aria-labelledby + aria-describedby |
| `SessionTimer` | Isolated 1s timer (own re-render scope) |
| `useAgentData` | Single fetch + simulated 1-3s delay, `err: unknown` narrowing |

---

## Layout

- **Desktop** (≥1024px): two-column — Config | Preview
- **Mobile** (<1024px): single column stack
- **Saved agents grid**: 1 → 2 → 3 → 4 columns by breakpoint

---

## Interactions

| Action | Behaviour |
|--------|-----------|
| Add skill/layer | Dropdown select → chip appears in preview, dropdown resets |
| Remove skill/layer | Click SVG × button on chip → removed immediately |
| Reorder skills/layers | Drag chip by grip handle → smooth reorder with overlay |
| Reorder saved agents | Drag card by grip handle → grid reorder, persisted via useEffect |
| Save agent | Validates name (3-20, trimmed), profile, provider → toast + reset form |
| Load agent | Populates form in edit mode → "Update" button + "Cancel" button appear |
| Cancel edit | Resets form to create mode |
| Update agent | Saves changes to existing agent in-place (same id) |
| Delete agent | ConfirmDialog → removes from list; auto-exits edit mode if deleting active |
| Clear all | ConfirmDialog → wipes all agents + resets edit mode |
| Rapid toasts | Previous timer cleared before new one starts, no competing timeouts |

---

## Accessibility

- `aria-label` on agent name input, all drag handles, remove buttons, delete buttons
- `aria-labelledby` + `aria-describedby` on ConfirmDialog
- `aria-live="polite"` + `role="status"` on toast
- `aria-hidden="true"` on all decorative SVG icons
- `:focus-visible` ring on all interactive elements
- `<label>` with `htmlFor` on all ConfigPanel form controls
- `prefers-reduced-motion` disables animations
- Keyboard DnD via `KeyboardSensor` + `sortableKeyboardCoordinates`

---

## Data

```
agentProfiles[].{ id, name, description }       — 10 items
skills[].{ id, name, category, description }     — 12 items (action | information)
layers[].{ id, name, type, description }         — 12 items (reasoning | personality | context | formatting)
AI_PROVIDERS: Gemini | ChatGPT | Kimi | Claude | DeepSeek

SavedAgent: { id, name, profileId, skillIds[], layerIds[], provider? }
localStorage key: "savedAgents"
```
