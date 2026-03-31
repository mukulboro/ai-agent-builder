# AI Agent Builder

> Complete design specification. Every measurement, color, font, border, spacing, and interaction state documented. Treat this as the single source of truth for the UI.

---

## 1. Concept & Aesthetic Direction

**Theme:** Terminal-meets-motherboard. A developer power tool, not a consumer app.
**Personality:** Precise, minimal, monospaced. The feeling of a circuit board schematic or a CLI dashboard.
**Differentiator:** The dot-grid canvas and terminal chrome make the tool feel _built for engineers_, not templated for a general audience.
**Inspiration:** Retool, n8n, LangFlow — but darker, denser, more keyboard-native.

---

## 2. Typography

### Font Family

```
Primary (UI labels, chips, headers, buttons): JetBrains Mono, Fira Mono, Cascadia Code, monospace
Body / prose (PR description, readmes): system-ui, sans-serif
```

> Monospace is used everywhere in the UI. This is intentional — it reinforces the terminal aesthetic and creates visual rhythm across all text sizes.

### Type Scale

| Role              | Size | Weight | Letter Spacing | Color                      |
| ----------------- | ---- | ------ | -------------- | -------------------------- |
| App title         | 12px | 500    | 0.12em         | `--text-secondary`         |
| Section label     | 9px  | 500    | 0.14em         | `--text-tertiary`          |
| Chip text         | 10px | 400    | 0em            | type-specific (see chips)  |
| Slot name         | 9px  | 500    | 0.13em         | `--text-tertiary`          |
| Profile name      | 11px | 500    | 0em            | `--text-primary`           |
| Profile subtitle  | 9px  | 400    | 0em            | `--text-tertiary`          |
| Preview key       | 9px  | 400    | 0.10em         | `--text-tertiary`          |
| Preview value     | 10px | 400    | 0em            | `--text-primary`           |
| Save button       | 10px | 400    | 0.10em         | type-specific (see button) |
| Gallery card name | 10px | 500    | 0em            | `--text-primary`           |
| Gallery card sub  | 9px  | 400    | 0em            | `--text-tertiary`          |
| Version badge     | 10px | 400    | 0em            | `--text-tertiary`          |

### Rules

- Never use font-size below 9px
- Never use font-weight 600 or 700 — too heavy against the mono aesthetic
- All text is sentence case. No ALL CAPS except section labels (9px, 0.14em spacing only)
- Line height: 1.5 for multi-line text, 1 for single-line chips and labels

---

## 3. Color System

### Base Palette (CSS Variables)

#### Light Mode

```css
--bg-primary: #ffffff /* panel backgrounds */ --bg-secondary: #f5f4f0
  /* header, gallery, sidebar accents */ --bg-tertiary: #eeede8 /* canvas background */
  --bg-canvas: #eeede8 /* dot-grid base */ --text-primary: #1a1a18 --text-secondary: #5f5e5a
  --text-tertiary: #888780 --border-tertiary: rgba(0, 0, 0, 0.1) /* default borders */
  --border-secondary: rgba(0, 0, 0, 0.18) /* hover, emphasis */
  --border-primary: rgba(0, 0, 0, 0.28) /* active, focused */;
```

#### Dark Mode

```css
--bg-primary: #1c1c1a --bg-secondary: #242422 --bg-tertiary: #2c2c2a --bg-canvas: #222220
  --text-primary: #e8e6de --text-secondary: #9c9a92 --text-tertiary: #6a6860
  --border-tertiary: rgba(255, 255, 255, 0.08) --border-secondary: rgba(255, 255, 255, 0.14)
  --border-primary: rgba(255, 255, 255, 0.24);
```

### Component Type Colors

Each component type has a fixed color identity used consistently in the library chips, canvas chips, and preview tags.

#### Profiles — Blue

```
Light: bg #E6F1FB  border #85B7EB  text #0C447C
Dark:  bg #042C53  border #185FA5  text #B5D4F4
```

#### Skills — Teal

```
Light: bg #E1F5EE  border #5DCAA5  text #085041
Dark:  bg #04342C  border #0F6E56  text #9FE1CB
```

#### Layers — Purple

```
Light: bg #EEEDFE  border #AFA9EC  text #3C3489
Dark:  bg #26215C  border #534AB7  text #CECBF6
```

#### Provider — Amber

```
Provider dot: #EF9F27 (same in both modes)
```

#### Save button — Green

```
Light: bg #EAF3DE  border #639922  text #27500A
Dark:  bg #173404  border #3B6D11  text #C0DD97
```

#### Status dot (saved agents) — Green

```
#639922 (same in both modes)
```

#### Empty/neutral chips

```
Light: bg var(--bg-secondary)  border var(--border-secondary)  text var(--text-tertiary)
Dark:  same via CSS variables
```

---

## 4. Layout & Grid

### Overall Structure

```
┌────────────────────────────────────────────────────┐
│  HEADER  (40px tall)                               │
├──────────┬─────────────────────────┬───────────────┤
│  LEFT    │      CANVAS             │  RIGHT        │
│  200px   │      1fr (flexible)     │  200px        │
│          │      min ~460px         │               │
│  ~390px  │      ~390px             │  ~390px       │
│  tall    │      tall               │  tall         │
├──────────┴─────────────────────────┴───────────────┤
│  GALLERY  (auto height, ~110px)                    │
└────────────────────────────────────────────────────┘
```

### Breakpoints

| Breakpoint    | Behaviour                                                          |
| ------------- | ------------------------------------------------------------------ |
| ≥ 960px       | Full 3-panel layout as designed                                    |
| 768px – 959px | Canvas takes full width, left/right panels stack below             |
| < 768px       | Single column stack: header → library → canvas → preview → gallery |

> Mobile is not a priority. The layout stacks gracefully but is not optimised for touch. Document this decision in the PR.

### Spacing Scale

```
4px   — tight internal gaps (chip row gap, dot spacing)
6px   — chip gap in rows
8px   — between anno items, small padding
10px  — slot internal padding, panel padding sides
12px  — section gap within panels
14px  — between sections in left panel
16px  — canvas padding
18px  — gallery padding
20px  — between gallery cards
24px  — unused (reserved for future sections)
```

---

## 5. Component Specifications

### 5.1 Header Bar

```
Height:          40px
Background:      var(--bg-secondary)
Border bottom:   0.5px solid var(--border-tertiary)
Padding:         0 20px
Align:           flex, items-center, gap 10px
```

**Title**

```
Text:            AI_AGENT_BUILDER
Font:            monospace, 12px, weight 500
Letter spacing:  0.12em
Color:           var(--text-secondary)
Underscore (_):  color #639922 (green accent)
```

**Session timer badge**

```
Format:      mm:ss (e.g., 02:34)
Font:        10px, weight 400, monospace
Color:       var(--text-tertiary)
Border:      0.5px solid var(--border-tertiary)
Padding:     2px 7px
Radius:      4px
Position:    margin-left auto (pushed to right)
```

---

### 5.2 Left Panel — Component Library

```
Width:        200px (fixed)
Background:   var(--bg-primary)
Border right: 0.5px solid var(--border-tertiary)
Padding:      14px 12px
Gap:          18px between sections
Overflow:     scroll-y if content overflows
```

**Section label**

```
Font:            9px, weight 500, monospace
Letter spacing:  0.14em
Color:           var(--text-tertiary)
Text transform:  uppercase
Margin bottom:   6px
```

**Chip row**

```
Display:    flex, flex-wrap wrap
Gap:        5px
```

**Individual chip**

```
Font:            10px, weight 400, monospace
Padding:         3px 9px
Border radius:   20px (pill)
Border:          0.5px solid (color per type — see section 3)
Background:      color per type
Color:           color per type
Cursor:          grab
White space:     nowrap
Transition:      opacity 0.15s on hover (hover → 0.75 opacity)
Active/drag:     opacity 0.5, cursor grabbing
```

**Provider dropdown**

```
Width:        100%
Font:         10px, monospace
Padding:      5px 8px
Border:       0.5px solid var(--border-secondary)
Radius:       8px
Background:   var(--bg-secondary)
Color:        var(--text-primary)
```

---

### 5.3 Canvas — Assembly Area

```
Background:   var(--bg-tertiary)
Padding:      18px 14px
Gap:          10px between slots
Overflow:     scroll-y
Position:     relative (for dot grid)
Flex:         1 (takes remaining width)
```

**Dot grid**

```
Implementation:  CSS background-image, position absolute, inset 0
Pattern:         radial-gradient(circle, var(--border-tertiary) 1px, transparent 1px)
Size:            20px × 20px
Opacity:         0.5
Pointer events:  none
Z-index:         0
```

**Slot (base)**

```
Border:       1px dashed var(--border-secondary)
Radius:       8px
Padding:      10px 12px
Background:   var(--bg-primary)
Z-index:      1 (above dot grid)
Gap:          6px (internal)
Transition:   border-color 0.15s
```

**Slot — empty state**

```
Border:  1px dashed var(--border-tertiary)
Hint text: font 10px, color var(--text-tertiary), font-style italic
```

**Slot — filled state**

```
Border:     1px dashed var(--border-secondary)
Status dot: 5px circle, background #639922 (green)
```

**Slot — drag-over state**

```
Border:      1px dashed #639922
Background:  rgba(99, 153, 34, 0.04)
```

**Slot header row**

```
Display:         flex
Justify:         space-between
Align:           center
Margin bottom:   6px
```

**Slot name label**

```
Font:            9px, weight 500, monospace
Letter spacing:  0.13em
Color:           var(--text-tertiary)
Text transform:  uppercase
```

**Profile slot (special)**

```
Border style:   0.5px solid (not dashed) var(--border-secondary)
Background:     var(--bg-secondary)
```

**Profile block inside slot**

```
Display:  flex, align items-center, gap 9px
```

**Profile avatar circle**

```
Size:        28px × 28px
Radius:      50%
Background:  #E6F1FB (dark: #042C53)
Border:      0.5px solid #85B7EB (dark: #185FA5)
Font:        10px, weight 500
Color:       #0C447C (dark: #B5D4F4)
Content:     2-letter initials
```

**Provider block inside slot**

```
Display:  flex, align items-center, gap 7px
```

**Provider dot**

```
Size:         8px × 8px
Radius:       2px (slight square)
Background:   #EF9F27
Flex shrink:  0
```

---

### 5.4 Right Panel — Agent Preview

```
Width:        200px (fixed)
Background:   var(--bg-primary)
Border left:  0.5px solid var(--border-tertiary)
Padding:      14px 12px
Gap:          14px between sections
Overflow:     scroll-y
Display:      flex, flex-direction column
```

**Preview block (key-value card)**

```
Border:   0.5px solid var(--border-tertiary)
Radius:   8px
Padding:  9px 10px
```

**Preview row**

```
Display:        flex
Align:          baseline
Gap:            6px
Margin bottom:  5px
Last child:     margin-bottom 0
```

**Preview key**

```
Font:            9px, weight 400, monospace
Color:           var(--text-tertiary)
Text transform:  uppercase
Letter spacing:  0.10em
Min width:       52px
```

**Preview value**

```
Font:   10px, weight 400, monospace
Color:  var(--text-primary)
```

**Preview tag (skills, layers)**

```
Font:         9px, weight 400, monospace
Padding:      1px 6px
Radius:       10px
Background:   var(--bg-secondary)
Border:       0.5px solid var(--border-tertiary)
Color:        var(--text-secondary)
Margin right: 3px
Display:      inline-block
Margin top:   2px
```

**Save button**

```
Text:         [ SAVE_AGENT ]
Font:         10px, weight 400, monospace
Letter spacing: 0.10em
Padding:      7px 0
Width:        100%
Border:       0.5px solid #639922 (dark: #3B6D11)
Color:        #27500A (dark: #C0DD97)
Background:   #EAF3DE (dark: #173404)
Radius:       8px
Cursor:       pointer
Margin top:   auto (pushed to bottom of panel)

Hover:        opacity 0.85
Active:       transform scale(0.98)
Success:      border-color pulses green for 600ms
```

---

### 5.5 Bottom — Saved Agents Gallery

```
Background:    var(--bg-secondary)
Border top:    0.5px solid var(--border-tertiary)
Padding:       10px 14px
```

**Gallery label**

```
Font:            9px, weight 500, monospace
Letter spacing:  0.14em
Color:           var(--text-tertiary)
Text transform:  uppercase
Margin bottom:   8px
```

**Scroll row**

```
Display:         flex
Gap:             10px
Overflow-x:      auto
Padding bottom:  2px (prevents scroll bar overlap)
Scrollbar:       hidden (webkit) or thin (firefox)
```

**Agent card**

```
Width:        130px (fixed, flex-shrink 0)
Border:       0.5px solid var(--border-tertiary)
Radius:       8px
Padding:      8px 10px
Background:   var(--bg-primary)
Cursor:       pointer

Hover:        border-color var(--border-secondary)
Transition:   border-color 0.15s
```

**Agent card — name row**

```
Font:          10px, weight 500, monospace
Color:         var(--text-primary)
Margin bottom: 3px
```

**Status dot (in name row)**

```
Size:          5px × 5px, radius 50%
Background:    #639922
Display:       inline-block
Margin right:  4px
```

**Agent card — subtitle**

```
Font:   9px, weight 400, monospace
Color:  var(--text-tertiary)
```

**Agent card — tags row**

```
Margin top:  5px
Display:     flex, flex-wrap wrap, gap 3px
Tag style:   same as preview tag above
```

**New agent card (empty state)**

```
Border style:  dashed
Display:       flex, align center, justify center
Text:          + new agent
Font:          10px, color var(--text-tertiary)
```

---

## 6. Interaction States

### Drag and Drop

| State                    | Visual Change                                                                    |
| ------------------------ | -------------------------------------------------------------------------------- |
| Chip idle                | Normal chip style, cursor: grab                                                  |
| Chip drag start          | opacity 0.5, cursor: grabbing, slight scale(0.95)                                |
| Slot drag-over (valid)   | border → 1px dashed #639922, bg tint rgba(99,153,34,0.04)                        |
| Slot drag-over (invalid) | border → 1px dashed #E24B4A, bg tint rgba(226,75,74,0.04)                        |
| Drop success             | chip snaps into slot, preview panel updates, slot border returns to normal       |
| Drop on wrong slot       | chip animates back to origin (dnd-kit revert), slot shakes (CSS keyframe, 200ms) |

### Chip Removal (inside slot)

```
Trigger:    × icon appears on chip hover (inside slot only)
× icon:     8px, color var(--text-tertiary), position absolute top-right of chip
Click:      chip removed from slot, returned to library list
Animation:  chip fades out at 150ms, slot reflows
```

### Save Action

```
Click:         agent object serialized from store state
Gallery:       new card prepended to scroll row
Button:        border-color transitions to #639922 for 600ms then returns
Card entry:    slideIn from right, 200ms ease-out
```

---

## 7. Animation & Motion

### Principles

- CSS-only where possible. No JS animation libraries for micro-interactions.
- All animations respect `prefers-reduced-motion: reduce` — wrap in media query.
- Duration budget: 150ms for instant feedback, 200ms for transitions, 600ms max for celebration states.

### Keyframes

```css
/* Slot reject shake */
@keyframes slot-shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-4px);
  }
  75% {
    transform: translateX(4px);
  }
}

/* Card enter from gallery */
@keyframes card-slide-in {
  from {
    opacity: 0;
    transform: translateX(12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Save button pulse */
@keyframes save-pulse {
  0%,
  100% {
    border-color: #639922;
  }
  50% {
    border-color: #97c459;
  }
}
```

### Transitions

```css
/* All interactive elements */
transition:
  border-color 0.15s ease,
  opacity 0.15s ease,
  background 0.15s ease;

/* Save button */
transition:
  opacity 0.15s,
  transform 0.1s;
```

---

## 8. State Management

### Store Shape (Zustand)

```ts
interface AgentStore {
  profile: string | null
  skills: string[]
  layers: string[]
  provider: string

  setProfile: (p: string | null) => void
  addSkill: (s: string) => void
  removeSkill: (s: string) => void
  addLayer: (l: string) => void
  removeLayer: (l: string) => void
  setProvider: (p: string) => void
  saveAgent: () => void

  savedAgents: Agent[]
}

interface Agent {
  id: string // nanoid
  name: string // derived from profile + timestamp
  profile: string
  skills: string[]
  layers: string[]
  provider: string
  createdAt: number
}
```

> The preview panel subscribes directly to the store. No prop drilling. No useEffect chains.

---

## 9. Component Tree

```
<App>
  <Header />
  <main> (grid: 200px 1fr 200px)
    <ComponentLibrary>
      <Section label="Profiles">
        <DraggableChip type="profile" /> × N
      </Section>
      <Section label="Skills">
        <DraggableChip type="skill" /> × N
      </Section>
      <Section label="Layers">
        <DraggableChip type="layer" /> × N
      </Section>
      <Section label="Provider">
        <ProviderSelect />
      </Section>
    </ComponentLibrary>

    <AssemblyCanvas>  (DndContext wrapper)
      <ProfileSlot />      (accepts 1 chip, type: profile)
      <SkillsSlot />       (accepts N chips, type: skill)
      <LayersSlot />       (accepts N chips, type: layer)
      <ProviderSlot />     (mirrors select, read-only display)
    </AssemblyCanvas>

    <AgentPreview>
      <PreviewBlock />     (profile + provider)
      <TagGroup label="Skills" />
      <TagGroup label="Layers" />
      <SaveButton />
    </AgentPreview>
  </main>
  <SavedAgentsGallery>
    <AgentCard /> × N
    <NewAgentCard />
  </SavedAgentsGallery>
</App>
```

---

## 10. Accessibility

- All draggable chips have `role="button"` and `aria-label="Drag [name] chip"`
- Drop slots have `aria-dropeffect="move"` and `aria-label="[Slot name] slot"`
- Save button has `aria-label="Save current agent configuration"`
- Focus ring on all interactive elements: `outline: 2px solid #639922; outline-offset: 2px`
- Color is never the only signal — empty/filled slots also differ in border style (dashed vs solid) and status dot presence
- `prefers-reduced-motion` disables all keyframe animations, keeps transitions at 0ms

---

## 11. File Structure

```
src/
  components/
    Header.tsx
    ComponentLibrary/
      index.tsx
      DraggableChip.tsx
      ProviderSelect.tsx
    AssemblyCanvas/
      index.tsx
      ProfileSlot.tsx
      SkillsSlot.tsx
      LayersSlot.tsx
      ProviderSlot.tsx
      SlotChip.tsx       ← chip inside a slot (has × remove button)
    AgentPreview/
      index.tsx
      PreviewBlock.tsx
      TagGroup.tsx
      SaveButton.tsx
    SavedAgentsGallery/
      index.tsx
      AgentCard.tsx
  store/
    agentStore.ts        ← Zustand store
  constants/
    components.ts        ← chip data (profiles, skills, layers, providers)
  styles/
    globals.css          ← CSS variables, resets
  App.tsx
```

---

## 12. Known Bugs to Fix (from scaffold)

| #   | Bug                                   | Location         | Fix                                          |
| --- | ------------------------------------- | ---------------- | -------------------------------------------- |
| 1   | Missing dependency array in useEffect | AgentBuilder.jsx | Add correct deps or convert to event handler |
| 2   | Inline object prop causing re-render  | Canvas component | Move to useMemo or extract outside component |
| 3   | State mutation instead of new object  | Reducer/store    | Return new array/object, never push/splice   |
| 4   | Missing key prop on list renders      | Chip/card lists  | Add stable unique key (id, not index)        |
| 5   | Handler recreated every render        | Event callbacks  | Wrap in useCallback with correct deps        |

---

_Last updated: initial design pass. Version this file alongside the component if specs change._
