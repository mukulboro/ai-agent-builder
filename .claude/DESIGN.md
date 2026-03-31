# AI Agent Builder — STRICT DESIGN SPEC (v0.2)

## Core Principle

This UI is **NOT terminal-themed**.

It is:

- Warm neutral
- Low-noise
- Soft contrast
- Minimal + structured

The "dev/terminal vibe" is achieved ONLY through:

- copy text (e.g. `[ SAVE_AGENT ]`)
- monospace font (light usage)

❌ DO NOT use dark backgrounds
❌ DO NOT use glow effects
❌ DO NOT use neon colors

---

## Color System (LOCKED)

### Neutrals

```css
--bg-main: #e7e5e0;
--bg-panel: #f3f2ee;
--bg-card: #eceae5;

--border: #c2beb8;
--border-strong: #a8a39c;

--text-primary: #1f1f1f;
--text-secondary: #4f4b45;
--text-muted: #6b665f;
```

### Semantic Colors

#### Profiles (Blue)

```css
--blue: #5c84c9;
--blue-bg: #e3edfb;
--blue-border: #4a6fb1;
```

#### Skills (Green)

```css
--green: #5f8f4e;
--green-bg: #e6f2df;
--green-border: #4c773d;
```

#### Layers (Purple)

```css
--purple: #7e6fd1;
--purple-bg: #ece8fb;
--purple-border: #6b5bc2;
```

#### Provider (Orange)

```css
--orange: #c97a1f;
--orange-bg: #f6e7d2;
```

---

## Typography

```css
font-family: Inter, system-ui, sans-serif;
```

### Monospace (LIMITED USE ONLY)

```css
font-family: 'IBM Plex Mono', monospace;
```

Use monospace ONLY for:

- Agent preview panel
- `[ SAVE_AGENT ]` button
- small metadata text

❌ Never use monospace for full UI

---

## Layout

### Structure

- 3-column desktop layout
- Fixed proportions:

| Panel  | Width |
| ------ | ----- |
| Left   | 260px |
| Center | auto  |
| Right  | 300px |

### Spacing Scale

```css
--space-xs: 6px;
--space-sm: 10px;
--space-md: 16px;
--space-lg: 24px;
--space-xl: 32px;
```

---

## Panels

### Left + Right Panels

```css
background: var(--bg-panel);
border-right: 1px solid var(--border);
```

### Center Canvas

```css
background: var(--bg-main);
```

---

## Dot Grid (Canvas ONLY)

```css
background-image: radial-gradient(circle, rgba(0, 0, 0, 0.08) 1px, transparent 1px);
background-size: 20px 20px;
```

Opacity MUST stay subtle.

---

## Cards

```css
.card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
}
```

❌ No heavy shadows
✅ Optional very soft shadow only:

```css
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
```

---

## Chips (CRITICAL — defines visual quality)

```css
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;

  padding: 6px 12px;
  border-radius: 999px;

  font-size: 13px;
  font-weight: 500;

  border: 1px solid;
}
```

### Variants

#### Blue

```css
background: var(--blue-bg);
color: var(--blue);
border-color: var(--blue-border);
```

#### Green

```css
background: var(--green-bg);
color: var(--green);
border-color: var(--green-border);
```

#### Purple

```css
background: var(--purple-bg);
color: var(--purple);
border-color: var(--purple-border);
```

---

## Drop Slots

### Empty State

```css
border: 1px dashed var(--border);
color: var(--text-muted);
font-style: italic;
```

### Filled State

```css
border: 1px solid var(--border);
background: var(--bg-card);
```

### Active / Hover

```css
border-color: var(--border-strong);
background: #f0eee9;
```

---

## Indicators

### Status Dot (top-right of cards)

```css
width: 6px;
height: 6px;
background: var(--green);
border-radius: 50%;
```

---

## Buttons

### Primary Action (`SAVE_AGENT`)

```css
.button-primary {
  font-family: 'IBM Plex Mono', monospace;

  background: var(--bg-panel);
  border: 1px solid var(--border-strong);
  padding: 10px 16px;

  border-radius: 8px;
}
```

### Hover

```css
background: #eae8e2;
border-color: var(--text-primary);
```

---

## Interactions

### Hover (GLOBAL RULE)

```css
transition: all 0.15s ease;
```

- Slight border darkening
- Slight background shift
- NO scaling
- NO glow

---

### Dragging

- Chip opacity: 0.7
- Cursor: grabbing
- NO rotation
- NO exaggerated animation

---

### Drop Success

- Instant placement
- No bounce
- No flashy animation

---

### Wrong Drop

- Quick horizontal shake (150ms)
- Chip returns to origin

---

## Preview Panel (IMPORTANT)

Preview panel is NOT a full terminal.

```css
.preview {
  background: var(--bg-panel);
  color: var(--text-primary);
}
```

### Differences:

- Uses monospace font
- Slightly denser spacing
- Feels "output-like"

❌ No dark mode
❌ No glow
❌ No neon

---

## Saved Agents (Bottom)

- Horizontal scroll
- Same card style
- Slightly smaller padding
- Muted appearance vs active canvas

---

## Anti-Patterns (DO NOT DO)

❌ Dark theme anywhere
❌ Glassmorphism
❌ Heavy shadows
❌ Bright gradients
❌ Glow effects
❌ Over-animation
❌ Mixed color styles

---

## Final Rule

If something feels "cool" but not "calm and precise" → remove it.

This UI should feel like:

> a professional internal tool, not a marketing site
