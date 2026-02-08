# Quantum Toolkit - Bloch Viewer

A beautiful, interactive visualization tool for Bloch spheres and quantum state representation.

## ✨ Features

- **Design System First**: Semantic design tokens for consistent, maintainable styling
- **Smooth Animations**: 60fps physics-based animations using Framer Motion
- **Paper-like Aesthetic**: Subtle texture and carefully crafted typography
- **Modern Stack**: React 18 + TypeScript + Vite + Tailwind CSS
- **3D Ready**: React Three Fiber integration for quantum visualizations

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` to see the app.

## 📁 Project Structure

```
src/
├── design/
│   ├── tokens.ts          # Design system tokens (colors, spacing, etc.)
│   └── components.css     # Base styles and fonts
├── components/
│   └── ui/
│       └── Button.tsx     # UI components
├── App.tsx                # Main app component
└── main.tsx              # App entry point
```

## 🎨 Design System

All components use semantic tokens from `src/design/tokens.ts`:

```typescript
import { colors, spacing, borderRadius } from '@/design/tokens'

// Use tokens in components
<div style={{
  backgroundColor: colors.surface.primary,
  padding: spacing.lg,
  borderRadius: borderRadius.xl
}} />
```

**Never hard-code values!** Always use design tokens for:
- Colors (`colors.*`)
- Spacing (`spacing.*`)
- Border radius (`borderRadius.*`)
- Typography (`typography.*`)
- Animations (`animation.*`)
- Effects (`effects.*`)

## 🏗️ Implementation Status

### Phase 0: Foundation ✓ Complete

- [x] Vite + React + TypeScript setup
- [x] Design system with semantic tokens
- [x] Tailwind CSS configuration
- [x] Base component library (Button)
- [x] Paper texture and typography
- [x] 60fps animations

### Phase 1: Quantum Gate Explorer (Next)

Coming soon: Interactive Bloch sphere visualization and gate explorer.

## 📚 Tech Stack

- **Framework**: React 18.3+ with TypeScript
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11.0
- **3D Graphics**: React Three Fiber 8.15 + Three.js
- **State Management**: Zustand 4.5
- **Math**: mathjs 12.3

## 🎯 Philosophy

> "The tools should feel less like 'software' and more like 'thinking aids'—transparent, immediate, delightful."

This project prioritizes **feeling first, features second**:
- Opening the app should feel like opening a quality notebook
- Interactions should be smooth and satisfying
- Visual design should enhance understanding, not distract

## 📖 Documentation

- [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) - Detailed implementation roadmap
- [CLAUDE.md](./CLAUDE.md) - Development guidance and architecture

## 📝 License

MIT
