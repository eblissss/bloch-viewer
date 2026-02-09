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
- React Three Fiber for 3D rendering
- Zustand for state management

**Design Principles**
- All components use semantic tokens from `@/design/tokens`
- 60fps animations with physics-based easing
- Paper-like aesthetic with subtle texture overlay
- Accessible and responsive

### Phase 1 Complete ✓

**Quantum Gate Explorer - Core**
- `src/lib/quantum/state.ts` - Quantum state mathematics and Bloch sphere conversions
- `src/lib/quantum/gates.ts` - Quantum gate library (Pauli, Hadamard, Phase, Rotation gates)
- `src/components/gate-explorer/BlochSphere.tsx` - 3D Bloch sphere visualization with Three.js
- `src/components/gate-explorer/GateControls.tsx` - Interactive gate selection and parameter controls
- `src/store/gateExplorerStore.ts` - Zustand state management with history tracking
- `src/pages/GateExplorer.tsx` - Main Gate Explorer page with layout

**Features**
- Interactive 3D Bloch sphere with smooth animations
- Real-time gate application with visual feedback
- Support for parameterized rotation gates (Rx, Ry, Rz)
- State vector representation and Bloch coordinate display
- History tracking for undo/redo functionality
- Preset quantum states (|0⟩, |1⟩, |+⟩, |-⟩, |+i⟩, |-i⟩)

### Phase 2 Complete ✓

**Gate Explorer - Polish & Details**
- `src/components/gate-explorer/StatePanel.tsx` - Enhanced state display panel
- `src/components/gate-explorer/HistoryTimeline.tsx` - Enhanced history timeline

**StatePanel Enhancements**
- Expand/collapse functionality with smooth animation
- Comprehensive state display:
  - Statevector representation (α|0⟩ + β|1⟩)
  - Bloch coordinates (both spherical: θ, φ and Cartesian: x, y, z)
  - Measurement probabilities with animated bars
  - Density matrix display (optional, collapsible)
- Complex number formatting with intelligent display
- Live updates with smooth transitions

**HistoryTimeline Enhancements**
- Clickable position indicator to show full timeline
- Visual timeline dropdown with all gate history
- Color-coded history items (current, past, future)
- Clear history functionality
- Keyboard shortcuts (← → arrow keys for navigation)
- Smooth animations for timeline panel

**User Experience**
- All interactions feel responsive and immediate
- Physics-based animations throughout (spring transitions)
- Keyboard navigation support for power users
- Clear visual feedback for all actions
- Tooltips and hints for discoverability

### Phase 3 Complete ✓

**Hand-Drawn Notebook Aesthetic**
- `src/components/three/SketchyLine.tsx` - Hand-drawn line components with organic wobble
- `src/components/three/NotebookSphereMaterial.tsx` - Custom shader material for paper-like sphere
- `src/shaders/sketchyLine.ts` - GLSL shaders for notebook aesthetic
- `src/utils/noiseUtils.ts` - Noise functions for organic line generation
- `src/utils/textureUtils.ts` - Paper texture generation

**Visual Features**
- Sketchy, hand-drawn lines with subtle wobble (sketchiness ~0.5)
- Custom GLSL shaders for organic, notebook-style rendering
- Paper texture with warm grain and subtle fibers
- Watercolor-style sphere surface with edge darkening
- Latitude/longitude grid lines with hand-drawn appearance
- Radiating sketch marks around state point
- Hand-written font labels (Kalam) for axes
- Warm lighting scheme for desk lamp aesthetic
- Static wobble (no animation) for performance
- Optimized geometry for 60fps target

**Technical Implementation**
- Custom shader materials using THREE.ShaderMaterial
- Fractal Brownian Motion for organic variation
- Procedurally generated paper texture
- Memoized line generation for performance
- Edge darkening via Fresnel effect in fragment shader
- Consistent seeding for reproducible wobble patterns

### Phase 4 Complete ✓

**Interactive State Manipulation**
- Enhanced `src/lib/quantum/state.ts` - Added `blochToStateVector()` for bidirectional conversion
- Updated `src/store/gateExplorerStore.ts` - Added `setStateFromBloch()` for interactive updates
- Enhanced `src/components/gate-explorer/BlochSphere.tsx` - Interactive dragging with raycasting

**Dragging Features**
- Click and drag the state vector blob to manually rotate quantum state
- Real-time raycasting to project mouse position onto sphere surface
- Smooth spherical interpolation for natural movement
- Cursor changes: "grab" on hover, "grabbing" while dragging
- OrbitControls automatically disabled during drag operations
- State panel updates in real-time during drag

**Visual Enhancements**
- Glow effect on state vector line (width=10, opacity=0.2)
- Makes the vector stand out against the wireframe sphere
- Subtle and aesthetically consistent with notebook theme

**Technical Details**
- Accurate Bloch coordinate transformations (θ, φ ↔ state vector)
- Three.js coordinate system mapped correctly to Bloch sphere conventions
- Pointer capture for smooth dragging across canvas boundaries
- No trail generation during manual manipulation
- Verified with comprehensive unit tests (< 10^-10 numerical error)
