# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

bloch-viewer - A visualization tool for Bloch spheres (quantum state representation).

**Note**: This is a new project. This file will be updated as the codebase develops.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (with HMR)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Architecture

### Phase 0 Complete ✓

**Design System**
- `src/design/tokens.ts` - Semantic design tokens (colors, typography, spacing, animations)
- `src/design/components.css` - Base styles, fonts, paper texture
- `tailwind.config.ts` - Tailwind configuration extending design tokens

**Component Library**
- `src/components/ui/Button.tsx` - Base button component with Framer Motion animations

**Tech Stack**
- React 18.3+ with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Framer Motion for animations
- React Three Fiber for 3D rendering (ready for Phase 1)
- Zustand for state management (ready for Phase 1)

**Design Principles**
- All components use semantic tokens from `@/design/tokens`
- 60fps animations with physics-based easing
- Paper-like aesthetic with subtle texture overlay
- Accessible and responsive
