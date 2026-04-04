# AI Agent Profile Builder & Interactive CV

A premium, glassmorphism-inspired web application built with **React 19**, **TypeScript**, and **Vite**. This project demonstrates a sophisticated implementation of drag-and-drop mechanics, real-time state synchronization, and a gamified user experience.

---

## 🚀 Core Features

### 1. Dynamic AI Agent Builder

- **Library System:** Drag components (Roles, Traits, Skills) from a categorized library.
- **Canvas Building:** Arrange components in dedicated functional zones.
- **Live Preview:** Instant feedback on the active agent configuration.
- **Persistence:** Save and manage multiple agent profiles using local storage.

### 2. Interactive CV "Guessing Game"

- **Gamified Profile:** Users must guess Sabin's professional traits, skills, and projects.
- **Strict Validation:** Real-time feedback for matched/mismatched categories.
- **Success Rewards:** Unlocks a direct CV download and a personal success message.

### 3. Developer Profile Hub

- **Tabbed Experience:** Deep dive into the developer's background, technical stack, and engineering philosophy.
- **Project Showcase:** Highlights key professional achievements.

---

## 🛠️ Technical Stack

- **Framework:** React 19 (Functional Components, Hooks)
- **Language:** TypeScript (Strict Typing)
- **Drag & Drop:** `@dnd-kit/core` (Handles complex interaction states)
- **Styling:** Vanilla CSS (Custom Design System, Glassmorphism, Advanced Animations)
- **Bundler:** Vite (Ultra-fast HMR and build performance)

---

## 🧠 Engineering Decisions

### Modular Component Architecture

Instead of a monolithic app, the project is broken down into highly focused components. The `InteractiveCV` is entirely standalone, while the `AgentBuilder` shares logic with the `LibraryPanel` and `CanvasArea` via clean props and state management.

### Performance-First Drag & Drop

By leveraging `@dnd-kit`, the application ensures that drag events are performant even on mobile devices. The state is only updated when a drop is "valid," preventing unnecessary re-renders.

### MVVM Pattern

The app follows a Model-View-ViewModel philosophy by segregating data (constants, types) from the UI logic (custom hooks like `useToast`) and the rendering layer.

### Custom UX Systems

We avoided heavy third-party UI libraries in favor of custom-built solutions:

- **Custom Toast System:** For non-intrusive feedback.
- **Confirmation Modals:** Glassmorphism-styled alternative to browser native alerts.

---

## 📦 Installation & Getting Started

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd ai-agent-builder
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run in development mode:**

   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 👤 Developer

**Sabin Manandhar**  
_Frontend Developer & AI Enthusiast_  
[View Portfolio/CV via the In-App Profile]
