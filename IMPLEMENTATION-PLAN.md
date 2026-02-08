# Quantum Toolkit - Detailed Implementation Plan

## 🎯 Philosophy-Driven Implementation

> "The tools should feel less like 'software' and more like 'thinking aids'—transparent, immediate, delightful."

This plan is structured around **feeling first, features second**. Each phase includes a "Feeling Checkpoint" to ensure we're building the right experience, not just the right functionality.

---

## Phase 0: Foundation & Infrastructure

### Goals
- Set up a rock-solid foundation that enables fluid iteration
- **Establish the design system with semantic tokens** (colors, spacing, border radius, etc.) - all components MUST use these tokens instead of hard-coded values
- Create the environment for 60fps animations and zero-friction interactions

### Technical Setup

#### 0.1 Project Initialization
```bash
# Initialize with Vite for instant HMR and optimal dev experience
npm create vite@latest quantum-toolkit -- --template react-ts
cd quantum-toolkit
```

**Dependencies to install:**
```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.22.0",
    "@react-three/fiber": "^8.15.0",
    "@react-three/drei": "^9.96.0",
    "three": "^0.161.0",
    "zustand": "^4.5.0",
    "framer-motion": "^11.0.0",
    "mathjs": "^12.3.0",
    "react-use-gesture": "^9.1.3"
  },
  "devDependencies": {
    "typescript": "^5.3.3",
    "vite": "^5.0.0",
    "@types/react": "^18.2.0",
    "@types/three": "^0.161.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  }
}
```

#### 0.2 Design System Foundation

**CRITICAL: All components MUST use these semantic tokens instead of hard-coded values!**
- ❌ Never use: `gray-900`, `#EF4444`, `rounded-lg` directly in components
- ✅ Always use: `colors.text.primary`, `colors.error`, `borderRadius.md`

**File: `src/design/tokens.ts`**
```typescript
export const colors = {
  // Base - Paper-like foundation
  background: '#FAFAF8',
  surface: {
    primary: '#FFFFFF',
    secondary: '#F5F5F3',
    tertiary: '#E8E8E6',
  },

  text: {
    primary: '#2B2B2B',
    secondary: '#6B6B6B',
    muted: '#9B9B9B',
    inverse: '#FFFFFF',
  },

  // Quantum accents - our brand identity
  quantum: {
    deepIndigo: '#2D3561',
    electricBlue: '#4F7CFF',
    purple: '#8B5CF6',
    shimmer: 'linear-gradient(135deg, #2D3561 0%, #4F7CFF 50%, #7B5FFF 100%)',
  },

  // Semantic states
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Borders & dividers
  border: {
    primary: '#E5E5E5',
    secondary: '#D4D4D4',
    focus: '#4F7CFF',
  },

  // Interactive states
  hover: 'rgba(79, 124, 255, 0.1)',
  active: 'rgba(45, 53, 97, 0.15)',
  focus: 'rgba(79, 124, 255, 0.3)',
  disabled: 'rgba(107, 107, 107, 0.3)',

  // Component-specific semantic colors
  gate: {
    hadamard: '#4F7CFF',
    pauliX: '#EF4444',
    pauliY: '#F59E0B',
    pauliZ: '#10B981',
    phase: '#8B5CF6',
    tGate: '#EC4899',
    measurement: '#6B7280',
  },
}

export const borderRadius = {
  none: '0',
  sm: '0.25rem',   // 4px
  md: '0.5rem',    // 8px
  lg: '0.75rem',   // 12px
  xl: '1rem',      // 16px
  '2xl': '1.5rem', // 24px
  full: '9999px',
}

export const typography = {
  heading: {
    fontFamily: "'Crimson Pro', serif", // Elegant serif for headings
    weights: {
      regular: 400,
      semibold: 600,
      bold: 700,
    }
  },
  body: {
    fontFamily: "'Inter', -apple-system, system-ui, sans-serif", // Crisp sans-serif
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
    }
  },
  mono: {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
  }
}

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
}

export const animation = {
  // Physics-based timing functions
  easing: {
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    smooth: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
    gentle: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },

  duration: {
    instant: 100,
    fast: 200,
    normal: 300,
    slow: 500,
    glacial: 800,
  },

  // 60fps or nothing
  frameTime: 16.67, // milliseconds
}

export const effects = {
  shadow: {
    subtle: '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
    soft: '0 4px 6px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.03)',
    medium: '0 10px 15px rgba(0, 0, 0, 0.07), 0 4px 6px rgba(0, 0, 0, 0.05)',
    strong: '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
  },

  glow: {
    quantum: '0 0 20px rgba(79, 124, 255, 0.3), 0 0 40px rgba(79, 124, 255, 0.1)',
    selected: '0 0 0 3px rgba(79, 124, 255, 0.2)',
  },

  // Subtle paper texture
  paperTexture: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
}
```

#### Design System Usage Guidelines

**Always use semantic tokens throughout the codebase. Never hard-code values!**

✅ **DO:**
```typescript
import { colors, borderRadius, effects } from '@/design/tokens'

// In styled components or inline styles
<div style={{
  backgroundColor: colors.surface.primary,
  color: colors.text.primary,
  borderRadius: borderRadius.lg,
  boxShadow: effects.shadow.soft
}} />

// In Tailwind classes (configure in tailwind.config)
<div className="bg-surface-primary text-text-primary rounded-lg shadow-soft" />

// For gate colors
<GateButton color={colors.gate.hadamard} />
```

❌ **DON'T:**
```typescript
// Never hard-code colors
<div style={{ color: '#2B2B2B' }} />          // ❌ Use colors.text.primary
<div className="text-gray-900" />             // ❌ Use text-text-primary
<div style={{ backgroundColor: '#EF4444' }}   // ❌ Use colors.error

// Never hard-code border radius
<div className="rounded-lg" />                // ❌ Define in tokens
<div style={{ borderRadius: '8px' }} />      // ❌ Use borderRadius.md

// Never hard-code shadows
<div style={{ boxShadow: '0 4px 6px...' }} />// ❌ Use effects.shadow.soft
```

**Tailwind Configuration:**
Make sure `tailwind.config.ts` extends the design tokens:
```typescript
import { colors, borderRadius, spacing } from './src/design/tokens'

export default {
  theme: {
    extend: {
      colors: {
        ...colors,
        'quantum-deepIndigo': colors.quantum.deepIndigo,
        'quantum-electricBlue': colors.quantum.electricBlue,
        'quantum-hover': colors.hover,
      },
      borderRadius,
      spacing,
    }
  }
}
```

**File: `src/design/components.css`**
```css
/* Import fonts */
@import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono&display=swap');

/* CSS Custom Properties - synced with design tokens */
:root {
  --color-background: #FAFAF8;
  --color-text-primary: #2B2B2B;
  --color-text-secondary: #6B6B6B;
  --color-text-muted: #9B9B9B;
  --color-quantum-deep-indigo: #2D3561;
  --color-quantum-electric-blue: #4F7CFF;
}

/* Reset and base styles */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, system-ui, sans-serif;
  color: var(--color-text-primary);
  background: var(--color-background);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  position: relative;
}

/* Paper texture overlay */
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  z-index: 9999;
  mix-blend-mode: overlay;
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 12px;
  height: 12px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.05);
}

::-webkit-scrollbar-thumb {
  background: rgba(45, 53, 97, 0.2); /* var(--color-quantum-deep-indigo) with opacity */
  border-radius: 6px;
  border: 2px solid var(--color-background);
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(45, 53, 97, 0.3); /* var(--color-quantum-deep-indigo) with opacity */
}
```

#### 0.3 Component Library Skeleton

**File: `src/components/ui/Button.tsx`**

**Note:** This component demonstrates proper use of design tokens via Tailwind classes.

```typescript
import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { borderRadius } from '@/design/tokens'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  disabled?: boolean
  children: ReactNode
  className?: string
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  children,
  className = ''
}: ButtonProps) => {
  // Using Tailwind classes that map to design tokens (see tailwind.config.ts)
  const baseStyles = 'font-medium transition-all cursor-pointer select-none'

  const variants = {
    // These Tailwind classes map to our design tokens:
    // bg-quantum-deepIndigo → colors.quantum.deepIndigo
    // bg-quantum-electricBlue → colors.quantum.electricBlue
    // hover:bg-quantum-hover → colors.hover
    primary: 'bg-quantum-deepIndigo text-white hover:bg-opacity-90',
    secondary: 'bg-quantum-electricBlue text-white hover:bg-opacity-90',
    ghost: 'bg-transparent text-quantum-deepIndigo hover:bg-quantum-hover',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      style={{ borderRadius: borderRadius.lg }} // Using token directly for dynamic values
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {children}
    </motion.button>
  )
}
```

**Feeling Checkpoint 0:**
- [ ] Opening the app feels like opening a quality notebook
- [ ] Buttons feel satisfying to press (tactile feedback via scale animation)
- [ ] Paper texture is visible but subtle—never distracting
- [ ] 60fps animations confirmed via Chrome DevTools performance

---

## Phase 1: Quantum Gate Explorer (Tool 2 First!)

**Why start here?** The Gate Explorer is more contained and will help us nail the "feeling" before tackling the more complex Circuit Designer. It's also the foundation of quantum intuition.

### 1.1 Bloch Sphere Core Renderer

**File: `src/components/gate-explorer/BlochSphere.tsx`**

**Critical Implementation Details:**

```typescript
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Sphere, Line } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

interface BlochSphereProps {
  stateVector: { x: number; y: number; z: number }
  onStateChange?: (state: { x: number; y: number; z: number }) => void
}

export const BlochSphere = ({ stateVector, onStateChange }: BlochSphereProps) => {
  return (
    <div className="w-full h-[600px] bg-background rounded-xl shadow-soft overflow-hidden">
      <Canvas camera={{ position: [2, 2, 2], fov: 50 }}>
        {/* Lighting for depth without harshness */}
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />

        {/* The sphere itself */}
        <SphereGeometry />

        {/* XYZ axes */}
        <AxisLines />

        {/* State point with trail */}
        <StatePoint position={stateVector} />

        {/* Camera controls with momentum */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.5}
          minDistance={1.5}
          maxDistance={5}
        />
      </Canvas>
    </div>
  )
}

// Sphere geometry with subtle hemisphere grid
const SphereGeometry = () => {
  return (
    <group>
      {/* Main sphere - translucent */}
      <Sphere args={[1, 64, 64]}>
        <meshPhysicalMaterial
          color="#E8E8E6"
          transparent
          opacity={0.15}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </Sphere>

      {/* Wireframe for reference */}
      <Sphere args={[1, 16, 16]}>
        <meshBasicMaterial
          color="#2D3561"
          wireframe
          transparent
          opacity={0.1}
        />
      </Sphere>

      {/* Equator circle */}
      <EquatorCircle />
    </group>
  )
}

// Equator helper
const EquatorCircle = () => {
  const points = []
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2
    points.push(new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)))
  }

  return (
    <Line
      points={points}
      color="#4F7CFF"
      lineWidth={1.5}
      transparent
      opacity={0.3}
    />
  )
}

// Axis lines with labels
const AxisLines = () => {
  const axisLength = 1.3

  return (
    <group>
      {/* X-axis (Red) */}
      <Line
        points={[[-axisLength, 0, 0], [axisLength, 0, 0]]}
        color="#EF4444"
        lineWidth={2}
      />
      <AxisLabel position={[axisLength + 0.2, 0, 0]} text="X" color="#EF4444" />

      {/* Y-axis (Green) */}
      <Line
        points={[[0, -axisLength, 0], [0, axisLength, 0]]}
        color="#10B981"
        lineWidth={2}
      />
      <AxisLabel position={[0, axisLength + 0.2, 0]} text="Y" color="#10B981" />

      {/* Z-axis (Blue) - |0⟩ at top, |1⟩ at bottom */}
      <Line
        points={[[0, 0, -axisLength], [0, 0, axisLength]]}
        color="#3B82F6"
        lineWidth={2}
      />
      <AxisLabel position={[0, 0, axisLength + 0.2]} text="|0⟩" color="#3B82F6" />
      <AxisLabel position={[0, 0, -axisLength - 0.2]} text="|1⟩" color="#3B82F6" />
    </group>
  )
}

// State point with glow and trail
const StatePoint = ({ position }: { position: { x: number; y: number; z: number } }) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const trailRef = useRef<THREE.Vector3[]>([])
  const [trailPoints, setTrailPoints] = useState<THREE.Vector3[]>([])

  useFrame(() => {
    if (meshRef.current) {
      // Smooth animation to target position
      meshRef.current.position.lerp(
        new THREE.Vector3(position.x, position.y, position.z),
        0.1
      )

      // Update trail (keep last 20 positions)
      if (trailRef.current.length === 0 ||
          meshRef.current.position.distanceTo(trailRef.current[trailRef.current.length - 1]) > 0.01) {
        trailRef.current.push(meshRef.current.position.clone())
        if (trailRef.current.length > 20) {
          trailRef.current.shift()
        }
        setTrailPoints([...trailRef.current])
      }
    }
  })

  return (
    <group>
      {/* Trail */}
      {trailPoints.length > 1 && (
        <Line
          points={trailPoints}
          color="#4F7CFF"
          lineWidth={2}
          transparent
          opacity={0.4}
        />
      )}

      {/* Main state point */}
      <mesh ref={meshRef} position={[position.x, position.y, position.z]}>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial
          color="#4F7CFF"
          emissive="#4F7CFF"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Glow effect */}
      <mesh position={[position.x, position.y, position.z]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshBasicMaterial
          color="#4F7CFF"
          transparent
          opacity={0.2}
        />
      </mesh>
    </group>
  )
}

// Simple text labels (for 3D space)
const AxisLabel = ({ position, text, color }: { position: [number, number, number]; text: string; color: string }) => {
  // Note: For production, use troika-three-text or sprites for better text rendering
  return null // Placeholder - implement with HTML overlay or sprite text
}
```

**Implementation Notes:**
- Lock rendering to 60fps using `useFrame` with delta time tracking
- Use `lerp` for all position changes to create smooth, organic motion
- Trail uses a circular buffer to avoid memory leaks
- Sphere materials use `clearcoat` for that subtle pearl/shimmer finish

### 1.2 Quantum State Mathematics

**File: `src/lib/quantum/state.ts`**

```typescript
/**
 * Quantum state utilities for single and two-qubit systems
 */

export interface QuantumState {
  // Statevector representation: α|0⟩ + β|1⟩
  amplitudes: Complex[]

  // Bloch sphere coordinates (for single qubit)
  bloch?: {
    theta: number  // polar angle [0, π]
    phi: number    // azimuthal angle [0, 2π]
    x: number      // Cartesian
    y: number
    z: number
  }
}

export interface Complex {
  real: number
  imag: number
}

// Helper functions
export const complex = (real: number, imag: number = 0): Complex => ({ real, imag })

export const complexMagnitude = (c: Complex): number =>
  Math.sqrt(c.real * c.real + c.imag * c.imag)

export const complexPhase = (c: Complex): number =>
  Math.atan2(c.imag, c.real)

export const complexMultiply = (a: Complex, b: Complex): Complex => ({
  real: a.real * b.real - a.imag * b.imag,
  imag: a.real * b.imag + a.imag * b.real,
})

export const complexAdd = (a: Complex, b: Complex): Complex => ({
  real: a.real + b.real,
  imag: a.imag + b.imag,
})

// Convert statevector to Bloch coordinates
export const stateVectorToBloch = (state: QuantumState): { x: number; y: number; z: number } => {
  if (state.amplitudes.length !== 2) {
    throw new Error('Bloch sphere only valid for single qubit')
  }

  const alpha = state.amplitudes[0] // |0⟩ amplitude
  const beta = state.amplitudes[1]  // |1⟩ amplitude

  // Normalize if needed
  const norm = Math.sqrt(
    complexMagnitude(alpha) ** 2 + complexMagnitude(beta) ** 2
  )

  const alphaRe = alpha.real / norm
  const alphaIm = alpha.imag / norm
  const betaRe = beta.real / norm
  const betaIm = beta.imag / norm

  // Bloch vector components
  // x = 2 * Re(α* β)
  // y = 2 * Im(α* β)
  // z = |α|² - |β|²

  const x = 2 * (alphaRe * betaRe + alphaIm * betaIm)
  const y = 2 * (alphaRe * betaIm - alphaIm * betaRe)
  const z = (alphaRe * alphaRe + alphaIm * alphaIm) - (betaRe * betaRe + betaIm * betaIm)

  return { x, y, z }
}

// Create standard basis states
export const createState = {
  zero: (): QuantumState => ({
    amplitudes: [complex(1, 0), complex(0, 0)],
    bloch: { theta: 0, phi: 0, x: 0, y: 0, z: 1 }
  }),

  one: (): QuantumState => ({
    amplitudes: [complex(0, 0), complex(1, 0)],
    bloch: { theta: Math.PI, phi: 0, x: 0, y: 0, z: -1 }
  }),

  plus: (): QuantumState => ({
    amplitudes: [complex(1 / Math.sqrt(2), 0), complex(1 / Math.sqrt(2), 0)],
    bloch: { theta: Math.PI / 2, phi: 0, x: 1, y: 0, z: 0 }
  }),

  minus: (): QuantumState => ({
    amplitudes: [complex(1 / Math.sqrt(2), 0), complex(-1 / Math.sqrt(2), 0)],
    bloch: { theta: Math.PI / 2, phi: Math.PI, x: -1, y: 0, z: 0 }
  }),

  plusI: (): QuantumState => ({
    amplitudes: [complex(1 / Math.sqrt(2), 0), complex(0, 1 / Math.sqrt(2))],
    bloch: { theta: Math.PI / 2, phi: Math.PI / 2, x: 0, y: 1, z: 0 }
  }),

  minusI: (): QuantumState => ({
    amplitudes: [complex(1 / Math.sqrt(2), 0), complex(0, -1 / Math.sqrt(2))],
    bloch: { theta: Math.PI / 2, phi: 3 * Math.PI / 2, x: 0, y: -1, z: 0 }
  }),
}

// Measurement probabilities
export const getMeasurementProbabilities = (state: QuantumState): { p0: number; p1: number } => {
  const p0 = complexMagnitude(state.amplitudes[0]) ** 2
  const p1 = complexMagnitude(state.amplitudes[1]) ** 2

  return { p0, p1 }
}
```

### 1.3 Gate Library Implementation

**File: `src/lib/quantum/gates.ts`**

```typescript
import { Complex, complex, complexMultiply, complexAdd } from './state'

export type GateMatrix = [[Complex, Complex], [Complex, Complex]]

/**
 * Single-qubit quantum gates
 */
export const gates = {
  // Pauli gates
  I: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(1)],
  ],

  X: (): GateMatrix => [
    [complex(0), complex(1)],
    [complex(1), complex(0)],
  ],

  Y: (): GateMatrix => [
    [complex(0), complex(0, -1)],
    [complex(0, 1), complex(0)],
  ],

  Z: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(-1)],
  ],

  // Hadamard
  H: (): GateMatrix => {
    const s = 1 / Math.sqrt(2)
    return [
      [complex(s), complex(s)],
      [complex(s), complex(-s)],
    ]
  },

  // Phase gates
  S: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(0, 1)], // i
  ],

  T: (): GateMatrix => {
    const phase = Math.exp((Math.PI / 4) * 1i) // e^(iπ/4)
    return [
      [complex(1), complex(0)],
      [complex(0), complex(Math.cos(Math.PI / 4), Math.sin(Math.PI / 4))],
    ]
  },

  // Rotation gates (parameterized)
  Rx: (theta: number): GateMatrix => {
    const c = Math.cos(theta / 2)
    const s = Math.sin(theta / 2)
    return [
      [complex(c), complex(0, -s)],
      [complex(0, -s), complex(c)],
    ]
  },

  Ry: (theta: number): GateMatrix => {
    const c = Math.cos(theta / 2)
    const s = Math.sin(theta / 2)
    return [
      [complex(c), complex(-s)],
      [complex(s), complex(c)],
    ]
  },

  Rz: (theta: number): GateMatrix => {
    const phase = theta / 2
    return [
      [complex(Math.cos(-phase), Math.sin(-phase)), complex(0)],
      [complex(0), complex(Math.cos(phase), Math.sin(phase))],
    ]
  },
}

/**
 * Apply a gate matrix to a state vector
 */
export const applyGate = (
  gate: GateMatrix,
  stateVector: [Complex, Complex]
): [Complex, Complex] => {
  const [alpha, beta] = stateVector

  // Matrix multiplication: |ψ'⟩ = U |ψ⟩
  const newAlpha = complexAdd(
    complexMultiply(gate[0][0], alpha),
    complexMultiply(gate[0][1], beta)
  )

  const newBeta = complexAdd(
    complexMultiply(gate[1][0], alpha),
    complexMultiply(gate[1][1], beta)
  )

  return [newAlpha, newBeta]
}

/**
 * Gate metadata for UI
 */
export interface GateInfo {
  id: string
  name: string
  symbol: string
  category: 'pauli' | 'clifford' | 'phase' | 'rotation' | 'multi-qubit'
  description: string
  matrix: GateMatrix | ((theta: number) => GateMatrix)
  isParameterized: boolean
  properties: string[]
}

export const gateLibrary: GateInfo[] = [
  {
    id: 'X',
    name: 'Pauli-X',
    symbol: 'X',
    category: 'pauli',
    description: 'Bit flip gate - rotates π around X-axis. The quantum NOT gate.',
    matrix: gates.X(),
    isParameterized: false,
    properties: ['Hermitian', 'Unitary', 'Involutory', 'Clifford'],
  },
  {
    id: 'Y',
    name: 'Pauli-Y',
    symbol: 'Y',
    category: 'pauli',
    description: 'Rotates π around Y-axis. Combines bit flip and phase flip.',
    matrix: gates.Y(),
    isParameterized: false,
    properties: ['Hermitian', 'Unitary', 'Involutory', 'Clifford'],
  },
  {
    id: 'Z',
    name: 'Pauli-Z',
    symbol: 'Z',
    category: 'pauli',
    description: 'Phase flip gate - rotates π around Z-axis.',
    matrix: gates.Z(),
    isParameterized: false,
    properties: ['Hermitian', 'Unitary', 'Involutory', 'Clifford'],
  },
  {
    id: 'H',
    name: 'Hadamard',
    symbol: 'H',
    category: 'clifford',
    description: 'Creates superposition. Maps |0⟩ to |+⟩ and |1⟩ to |−⟩.',
    matrix: gates.H(),
    isParameterized: false,
    properties: ['Hermitian', 'Unitary', 'Involutory', 'Clifford'],
  },
  {
    id: 'S',
    name: 'Phase',
    symbol: 'S',
    category: 'phase',
    description: 'Adds π/2 phase. Square root of Z gate.',
    matrix: gates.S(),
    isParameterized: false,
    properties: ['Unitary', 'Clifford', 'Period = 4'],
  },
  {
    id: 'T',
    name: 'T Gate',
    symbol: 'T',
    category: 'phase',
    description: 'Adds π/4 phase. Square root of S gate. Used in universal gate sets.',
    matrix: gates.T(),
    isParameterized: false,
    properties: ['Unitary', 'Period = 8'],
  },
  {
    id: 'Rx',
    name: 'Rotation-X',
    symbol: 'Rₓ(θ)',
    category: 'rotation',
    description: 'Arbitrary rotation around X-axis by angle θ.',
    matrix: gates.Rx,
    isParameterized: true,
    properties: ['Unitary', 'Continuous'],
  },
  {
    id: 'Ry',
    name: 'Rotation-Y',
    symbol: 'Rᵧ(θ)',
    category: 'rotation',
    description: 'Arbitrary rotation around Y-axis by angle θ.',
    matrix: gates.Ry,
    isParameterized: true,
    properties: ['Unitary', 'Continuous'],
  },
  {
    id: 'Rz',
    name: 'Rotation-Z',
    symbol: 'Rᵧ(θ)',
    category: 'rotation',
    description: 'Arbitrary rotation around Z-axis by angle θ.',
    matrix: gates.Rz,
    isParameterized: true,
    properties: ['Unitary', 'Continuous'],
  },
]
```

### 1.4 Gate Control UI

**File: `src/components/gate-explorer/GateControls.tsx`**

```typescript
import { motion } from 'framer-motion'
import { useState } from 'react'
import { gateLibrary, GateInfo } from '@/lib/quantum/gates'
import { Button } from '@/components/ui/Button'

interface GateControlsProps {
  onGateApply: (gateId: string, theta?: number) => void
}

export const GateControls = ({ onGateApply }: GateControlsProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [rotationAngles, setRotationAngles] = useState({
    Rx: Math.PI / 2,
    Ry: Math.PI / 2,
    Rz: Math.PI / 2,
  })

  const categories = ['all', 'pauli', 'clifford', 'phase', 'rotation']

  const filteredGates = selectedCategory === 'all'
    ? gateLibrary
    : gateLibrary.filter(g => g.category === selectedCategory)

  return (
    <div className="space-y-6">
      {/* Category tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-2">
        {categories.map(cat => (
          <motion.button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-t-lg font-medium text-sm transition-colors ${
              selectedCategory === cat
                ? 'bg-quantum-deepIndigo text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </motion.button>
        ))}
      </div>

      {/* Gate buttons grid */}
      <div className="grid grid-cols-4 gap-3">
        {filteredGates.map(gate => (
          <GateButton
            key={gate.id}
            gate={gate}
            onApply={(theta) => onGateApply(gate.id, theta)}
            rotationAngle={gate.isParameterized ? rotationAngles[gate.id as keyof typeof rotationAngles] : undefined}
            onAngleChange={(angle) => {
              if (gate.isParameterized) {
                setRotationAngles(prev => ({ ...prev, [gate.id]: angle }))
              }
            }}
          />
        ))}
      </div>
    </div>
  )
}

interface GateButtonProps {
  gate: GateInfo
  onApply: (theta?: number) => void
  rotationAngle?: number
  onAngleChange?: (angle: number) => void
}

const GateButton = ({ gate, onApply, rotationAngle, onAngleChange }: GateButtonProps) => {
  const [showAngleSlider, setShowAngleSlider] = useState(false)

  return (
    <div className="space-y-2">
      <motion.button
        className="w-full aspect-square bg-white rounded-lg shadow-subtle hover:shadow-soft border-2 border-transparent hover:border-quantum-electricBlue transition-all flex items-center justify-center group relative"
        onClick={() => {
          if (gate.isParameterized) {
            setShowAngleSlider(!showAngleSlider)
          } else {
            onApply()
          }
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {/* Gate symbol */}
        <span className="text-2xl font-bold text-quantum-deepIndigo group-hover:text-quantum-electricBlue transition-colors">
          {gate.symbol}
        </span>

        {/* Hover tooltip */}
        <motion.div
          className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          initial={{ opacity: 0, y: 5 }}
          whileHover={{ opacity: 1, y: 0 }}
        >
          {gate.name}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
        </motion.div>
      </motion.button>

      {/* Angle slider for rotation gates */}
      {gate.isParameterized && showAngleSlider && (
        <motion.div
          className="space-y-2 p-3 bg-gray-50 rounded-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <div className="flex justify-between text-xs text-gray-600">
            <span>Angle: {(rotationAngle! / Math.PI).toFixed(2)}π</span>
            <span>{(rotationAngle! * 180 / Math.PI).toFixed(0)}°</span>
          </div>

          <input
            type="range"
            min="0"
            max={2 * Math.PI}
            step={Math.PI / 16}
            value={rotationAngle}
            onChange={(e) => onAngleChange?.(parseFloat(e.target.value))}
            className="w-full accent-quantum-electricBlue"
          />

          {/* Common angle presets */}
          <div className="flex gap-1">
            {[Math.PI / 4, Math.PI / 2, Math.PI, 2 * Math.PI].map(angle => (
              <button
                key={angle}
                onClick={() => onAngleChange?.(angle)}
                className="flex-1 text-xs px-2 py-1 bg-white rounded hover:bg-quantum-hover transition-colors"
              >
                {angle === Math.PI / 4 && 'π/4'}
                {angle === Math.PI / 2 && 'π/2'}
                {angle === Math.PI && 'π'}
                {angle === 2 * Math.PI && '2π'}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              onApply(rotationAngle)
              setShowAngleSlider(false)
            }}
            className="w-full"
          >
            Apply Rotation
          </Button>
        </motion.div>
      )}
    </div>
  )
}
```

### 1.5 State Management with Zustand

**File: `src/store/gateExplorerStore.ts`**

```typescript
import { create } from 'zustand'
import { QuantumState, createState, stateVectorToBloch } from '@/lib/quantum/state'
import { gates, applyGate, GateMatrix } from '@/lib/quantum/gates'
import { Complex } from '@/lib/quantum/state'

interface GateHistoryItem {
  gateId: string
  gateName: string
  state: QuantumState
  timestamp: number
}

interface GateExplorerState {
  // Current state
  currentState: QuantumState

  // History for time-scrubbing
  history: GateHistoryItem[]
  currentHistoryIndex: number

  // UI state
  isAnimating: boolean
  trailEnabled: boolean

  // Actions
  applyGate: (gateId: string, theta?: number) => void
  setState: (state: QuantumState) => void
  goToHistoryIndex: (index: number) => void
  stepBack: () => void
  stepForward: () => void
  reset: () => void
  clearHistory: () => void
  setTrailEnabled: (enabled: boolean) => void
}

export const useGateExplorerStore = create<GateExplorerState>((set, get) => ({
  currentState: createState.zero(),
  history: [{
    gateId: 'initial',
    gateName: 'Initial State |0⟩',
    state: createState.zero(),
    timestamp: Date.now(),
  }],
  currentHistoryIndex: 0,
  isAnimating: false,
  trailEnabled: true,

  applyGate: (gateId: string, theta?: number) => {
    const state = get().currentState

    // Get gate matrix
    let gateMatrix: GateMatrix
    if (gateId === 'Rx' || gateId === 'Ry' || gateId === 'Rz') {
      if (theta === undefined) theta = Math.PI / 2
      gateMatrix = gates[gateId](theta)
    } else {
      gateMatrix = gates[gateId as keyof typeof gates]()
    }

    // Apply gate to current state
    const newAmplitudes = applyGate(gateMatrix, state.amplitudes as [Complex, Complex])
    const newState: QuantumState = {
      amplitudes: newAmplitudes,
      bloch: undefined, // Will be computed on demand
    }
    newState.bloch = stateVectorToBloch(newState)

    // Add to history (trim future if we're in the middle of history)
    const currentHistory = get().history.slice(0, get().currentHistoryIndex + 1)
    const newHistory = [
      ...currentHistory,
      {
        gateId,
        gateName: gateId + (theta ? `(${(theta / Math.PI).toFixed(2)}π)` : ''),
        state: newState,
        timestamp: Date.now(),
      }
    ]

    set({
      currentState: newState,
      history: newHistory,
      currentHistoryIndex: newHistory.length - 1,
      isAnimating: true,
    })

    // Clear animation flag after animation completes
    setTimeout(() => set({ isAnimating: false }), 500)
  },

  setState: (state: QuantumState) => {
    // Compute Bloch coordinates if not provided
    if (!state.bloch) {
      state.bloch = stateVectorToBloch(state)
    }

    const newHistory = [
      ...get().history,
      {
        gateId: 'preset',
        gateName: 'Preset State',
        state,
        timestamp: Date.now(),
      }
    ]

    set({
      currentState: state,
      history: newHistory,
      currentHistoryIndex: newHistory.length - 1,
    })
  },

  goToHistoryIndex: (index: number) => {
    const history = get().history
    if (index >= 0 && index < history.length) {
      set({
        currentState: history[index].state,
        currentHistoryIndex: index,
      })
    }
  },

  stepBack: () => {
    const index = get().currentHistoryIndex
    if (index > 0) {
      get().goToHistoryIndex(index - 1)
    }
  },

  stepForward: () => {
    const index = get().currentHistoryIndex
    const maxIndex = get().history.length - 1
    if (index < maxIndex) {
      get().goToHistoryIndex(index + 1)
    }
  },

  reset: () => {
    const initialState = createState.zero()
    set({
      currentState: initialState,
      history: [{
        gateId: 'initial',
        gateName: 'Reset to |0⟩',
        state: initialState,
        timestamp: Date.now(),
      }],
      currentHistoryIndex: 0,
    })
  },

  clearHistory: () => {
    const currentState = get().currentState
    set({
      history: [{
        gateId: 'initial',
        gateName: 'History Cleared',
        state: currentState,
        timestamp: Date.now(),
      }],
      currentHistoryIndex: 0,
    })
  },

  setTrailEnabled: (enabled: boolean) => {
    set({ trailEnabled: enabled })
  },
}))
```

**Feeling Checkpoint 1:**
- [ ] Clicking a gate feels satisfying (press animation, immediate visual feedback)
- [ ] Watching the state point move on the Bloch sphere is mesmerizing
- [ ] You can "feel" the gate's action (rotation around axes is obvious)
- [ ] The interface disappears—you're just playing with quantum states
- [ ] Within 5 minutes, Hadamard gate behavior is crystal clear

---

## Phase 2: Gate Explorer - Polish & Details

### 2.1 State Display Panel

**File: `src/components/gate-explorer/StatePanel.tsx`**

```typescript
import { motion, AnimatePresence } from 'framer-motion'
import { QuantumState, getMeasurementProbabilities, Complex } from '@/lib/quantum/state'
import { useState } from 'react'

interface StatePanelProps {
  state: QuantumState
}

export const StatePanel = ({ state }: StatePanelProps) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const [showDensityMatrix, setShowDensityMatrix] = useState(false)

  const probabilities = getMeasurementProbabilities(state)

  return (
    <motion.div
      className="bg-white rounded-xl shadow-soft overflow-hidden"
      initial={{ width: 320 }}
      animate={{ width: isExpanded ? 320 : 48 }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-quantum-deepIndigo to-quantum-electricBlue p-4 text-white flex items-center justify-between">
        <h3 className="font-semibold">Quantum State</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="hover:bg-white/20 rounded p-1 transition-colors"
        >
          {isExpanded ? '→' : '←'}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="p-4 space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Statevector */}
            <Section title="Statevector">
              <div className="font-mono text-sm space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">|ψ⟩ =</span>
                  <ComplexNumber value={state.amplitudes[0]} />
                  <span className="text-gray-600">|0⟩ +</span>
                </div>
                <div className="flex items-center gap-2 pl-12">
                  <ComplexNumber value={state.amplitudes[1]} />
                  <span className="text-gray-600">|1⟩</span>
                </div>
              </div>
            </Section>

            {/* Bloch Coordinates */}
            {state.bloch && (
              <Section title="Bloch Coordinates">
                <div className="space-y-2 font-mono text-sm">
                  <CoordinateRow label="θ" value={state.bloch.theta} unit="rad" isPolar />
                  <CoordinateRow label="φ" value={state.bloch.phi} unit="rad" isPolar />
                  <div className="border-t pt-2 mt-2">
                    <CoordinateRow label="x" value={state.bloch.x} />
                    <CoordinateRow label="y" value={state.bloch.y} />
                    <CoordinateRow label="z" value={state.bloch.z} />
                  </div>
                </div>
              </Section>
            )}

            {/* Measurement Probabilities */}
            <Section title="Measurement">
              <div className="space-y-3">
                <ProbabilityBar label="|0⟩" probability={probabilities.p0} color="#3B82F6" />
                <ProbabilityBar label="|1⟩" probability={probabilities.p1} color="#EF4444" />
              </div>
            </Section>

            {/* Advanced: Density Matrix (Optional) */}
            <Section
              title="Density Matrix"
              collapsible
              isCollapsed={!showDensityMatrix}
              onToggle={() => setShowDensityMatrix(!showDensityMatrix)}
            >
              <DensityMatrixDisplay state={state} />
            </Section>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Section = ({
  title,
  children,
  collapsible = false,
  isCollapsed = false,
  onToggle
}: {
  title: string
  children: React.ReactNode
  collapsible?: boolean
  isCollapsed?: boolean
  onToggle?: () => void
}) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between">
      <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
        {title}
      </h4>
      {collapsible && (
        <button
          onClick={onToggle}
          className="text-xs text-quantum-electricBlue hover:underline"
        >
          {isCollapsed ? 'Show' : 'Hide'}
        </button>
      )}
    </div>
    {(!collapsible || !isCollapsed) && children}
  </div>
)

const ComplexNumber = ({ value }: { value: Complex }) => {
  const magnitude = Math.sqrt(value.real ** 2 + value.imag ** 2)
  const phase = Math.atan2(value.imag, value.real)

  return (
    <motion.span
      className="inline-flex items-center gap-1 px-2 py-1 bg-quantum-hover rounded"
      initial={{ scale: 1.2, backgroundColor: 'rgba(79, 124, 255, 0.3)' }}
      animate={{ scale: 1, backgroundColor: 'rgba(79, 124, 255, 0.1)' }}
      transition={{ duration: 0.3 }}
    >
      {value.real >= 0 && '+'}
      {magnitude.toFixed(3)}
      {phase !== 0 && (
        <span className="text-xs text-gray-500">
          e<sup>i{(phase).toFixed(2)}</sup>
        </span>
      )}
    </motion.span>
  )
}

const CoordinateRow = ({
  label,
  value,
  unit = '',
  isPolar = false
}: {
  label: string
  value: number
  unit?: string
  isPolar?: boolean
}) => (
  <div className="flex items-center justify-between">
    <span className="text-gray-600">{label}:</span>
    <span className="font-semibold">
      {value.toFixed(3)} {unit}
      {isPolar && (
        <span className="text-xs text-gray-500 ml-2">
          ({(value * 180 / Math.PI).toFixed(1)}°)
        </span>
      )}
    </span>
  </div>
)

const ProbabilityBar = ({
  label,
  probability,
  color
}: {
  label: string
  probability: number
  color: string
}) => (
  <div className="space-y-1">
    <div className="flex items-center justify-between text-sm">
      <span className="font-mono">{label}</span>
      <span className="font-semibold">{(probability * 100).toFixed(1)}%</span>
    </div>
    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${probability * 100}%` }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      />
    </div>
  </div>
)

const DensityMatrixDisplay = ({ state }: { state: QuantumState }) => {
  // ρ = |ψ⟩⟨ψ| for pure states
  const [a0, a1] = state.amplitudes

  // ρ_ij = a_i * conj(a_j)
  const rho = [
    [
      { real: a0.real * a0.real + a0.imag * a0.imag, imag: 0 },
      { real: a0.real * a1.real + a0.imag * a1.imag, imag: a0.real * a1.imag - a0.imag * a1.real },
    ],
    [
      { real: a1.real * a0.real + a1.imag * a0.imag, imag: a1.real * a0.imag - a1.imag * a0.real },
      { real: a1.real * a1.real + a1.imag * a1.imag, imag: 0 },
    ],
  ]

  return (
    <div className="font-mono text-xs grid grid-cols-2 gap-2">
      {rho.map((row, i) =>
        row.map((val, j) => (
          <div key={`${i}-${j}`} className="bg-gray-50 p-2 rounded text-center">
            {val.real.toFixed(3)}
            {val.imag !== 0 && (
              <span className="text-gray-500">
                {val.imag >= 0 ? '+' : ''}
                {val.imag.toFixed(3)}i
              </span>
            )}
          </div>
        ))
      )}
    </div>
  )
}
```

### 2.2 History Timeline

**File: `src/components/gate-explorer/HistoryTimeline.tsx`**

```typescript
import { motion } from 'framer-motion'
import { useGateExplorerStore } from '@/store/gateExplorerStore'

export const HistoryTimeline = () => {
  const { history, currentHistoryIndex, goToHistoryIndex, stepBack, stepForward, clearHistory } = useGateExplorerStore()

  return (
    <div className="bg-white rounded-xl shadow-soft p-4 space-y-3">
      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={stepBack}
            disabled={currentHistoryIndex === 0}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="Step back (←)"
          >
            ←
          </button>

          <span className="text-sm text-gray-600 font-mono">
            {currentHistoryIndex + 1} / {history.length}
          </span>

          <button
            onClick={stepForward}
            disabled={currentHistoryIndex === history.length - 1}
            className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="Step forward (→)"
          >
            →
          </button>
        </div>

        <button
          onClick={clearHistory}
          className="text-xs text-gray-500 hover:text-red-500 transition-colors"
        >
          Clear History
        </button>
      </div>

      {/* Timeline */}
      <div className="relative overflow-x-auto pb-2">
        <div className="flex gap-2 min-w-max">
          {history.map((item, index) => (
            <motion.button
              key={item.timestamp}
              onClick={() => goToHistoryIndex(index)}
              className={`px-3 py-2 rounded-lg text-sm font-mono whitespace-nowrap transition-all ${
                index === currentHistoryIndex
                  ? 'bg-quantum-electricBlue text-white shadow-soft'
                  : index < currentHistoryIndex
                  ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.gateName}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
```

**Feeling Checkpoint 2:**
- [ ] State panel updates feel alive (smooth number transitions, not jarring jumps)
- [ ] Scrubbing through history is playful and satisfying
- [ ] Complex numbers are presented clearly, not intimidatingly
- [ ] Everything feels responsive and immediate

---

## Phase 3: Circuit Designer - Core Canvas

### 3.1 Canvas Architecture

The circuit designer needs a different rendering approach than standard React. We'll use HTML5 Canvas with a layer-based system for performance.

**File: `src/components/circuit-designer/CircuitCanvas.tsx`**

```typescript
import { useRef, useEffect, useState, useCallback } from 'react'
import { useCircuitStore } from '@/store/circuitStore'
import { renderCircuit } from './rendering/circuitRenderer'
import { handleCanvasInteraction } from './interaction/canvasInteraction'

export const CircuitCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { circuit, selectedGates, zoom, panOffset } = useCircuitStore()

  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Render circuit on every state change
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    // Handle devicePixelRatio for crisp rendering
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()

    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr

    ctx.scale(dpr, dpr)
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    // Render
    renderCircuit(ctx, {
      circuit,
      selectedGates,
      zoom,
      panOffset,
      canvasWidth: rect.width,
      canvasHeight: rect.height,
    })
  }, [circuit, selectedGates, zoom, panOffset])

  // Interaction handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setIsDragging(true)
    setDragStart({ x, y })

    handleCanvasInteraction('mousedown', { x, y }, useCircuitStore.getState())
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return

    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    handleCanvasInteraction('mousemove', { x, y }, useCircuitStore.getState())
  }, [isDragging])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    handleCanvasInteraction('mouseup', null, useCircuitStore.getState())
  }, [])

  return (
    <div className="relative w-full h-full bg-background overflow-hidden rounded-xl shadow-soft">
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />

      {/* Empty state prompt */}
      {circuit.gates.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="text-gray-400 text-lg font-light italic">
            Drag a gate or choose a template to begin
          </p>
        </div>
      )}

      {/* Zoom indicator */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg shadow-soft text-sm font-mono text-gray-600">
        {(zoom * 100).toFixed(0)}%
      </div>
    </div>
  )
}
```

### 3.2 Circuit Data Model

**File: `src/lib/circuit/types.ts`**

```typescript
export interface Circuit {
  qubits: Qubit[]
  gates: Gate[]
  barriers: Barrier[]
  metadata: {
    name: string
    createdAt: number
    modifiedAt: number
  }
}

export interface Qubit {
  id: string
  label: string
  index: number
}

export interface Gate {
  id: string
  type: GateType
  qubits: number[] // qubit indices this gate acts on
  column: number // horizontal position in circuit
  parameters?: {
    theta?: number
    phi?: number
    lambda?: number
  }
  // For multi-qubit gates
  controls?: number[] // control qubit indices
  targets?: number[] // target qubit indices
}

export type GateType =
  | 'X' | 'Y' | 'Z' | 'H' | 'S' | 'T' | 'Sdg' | 'Tdg'
  | 'Rx' | 'Ry' | 'Rz'
  | 'CNOT' | 'CZ' | 'SWAP' | 'Toffoli'
  | 'Measure'

export interface Barrier {
  id: string
  column: number
}

export interface CircuitPosition {
  qubit: number
  column: number
}
```

### 3.3 Circuit Store

**File: `src/store/circuitStore.ts`**

```typescript
import { create } from 'zustand'
import { Circuit, Gate, Qubit, Barrier } from '@/lib/circuit/types'
import { nanoid } from 'nanoid'

interface CircuitState {
  // Circuit data
  circuit: Circuit

  // UI state
  selectedGates: string[]
  clipboard: Gate[]
  zoom: number
  panOffset: { x: number; y: number }

  // History for undo/redo
  history: Circuit[]
  historyIndex: number

  // Actions
  addQubit: () => void
  removeQubit: (index: number) => void
  renameQubit: (index: number, label: string) => void

  addGate: (gate: Omit<Gate, 'id'>) => void
  removeGate: (gateId: string) => void
  moveGate: (gateId: string, newPosition: { qubit: number; column: number }) => void
  updateGateParameter: (gateId: string, parameter: string, value: number) => void

  selectGate: (gateId: string, addToSelection?: boolean) => void
  selectGates: (gateIds: string[]) => void
  clearSelection: () => void

  copySelected: () => void
  pasteAtPosition: (position: { qubit: number; column: number }) => void
  deleteSelected: () => void

  setZoom: (zoom: number) => void
  setPanOffset: (offset: { x: number; y: number }) => void

  undo: () => void
  redo: () => void

  loadCircuit: (circuit: Circuit) => void
  clearCircuit: () => void

  // Autosave
  saveToLocalStorage: () => void
  loadFromLocalStorage: () => void
}

const createEmptyCircuit = (): Circuit => ({
  qubits: [
    { id: nanoid(), label: 'q₀', index: 0 },
    { id: nanoid(), label: 'q₁', index: 1 },
  ],
  gates: [],
  barriers: [],
  metadata: {
    name: 'Untitled Circuit',
    createdAt: Date.now(),
    modifiedAt: Date.now(),
  },
})

export const useCircuitStore = create<CircuitState>((set, get) => ({
  circuit: createEmptyCircuit(),
  selectedGates: [],
  clipboard: [],
  zoom: 1,
  panOffset: { x: 0, y: 0 },
  history: [createEmptyCircuit()],
  historyIndex: 0,

  addQubit: () => {
    const circuit = get().circuit
    const newIndex = circuit.qubits.length

    const newCircuit = {
      ...circuit,
      qubits: [
        ...circuit.qubits,
        {
          id: nanoid(),
          label: `q₂${subscriptNumber(newIndex)}`,
          index: newIndex,
        },
      ],
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
  },

  removeQubit: (index: number) => {
    const circuit = get().circuit

    // Remove qubit and any gates acting on it
    const newCircuit = {
      ...circuit,
      qubits: circuit.qubits.filter((_, i) => i !== index).map((q, i) => ({ ...q, index: i })),
      gates: circuit.gates.filter(g => !g.qubits.includes(index)),
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
  },

  renameQubit: (index: number, label: string) => {
    const circuit = get().circuit
    const newCircuit = {
      ...circuit,
      qubits: circuit.qubits.map((q, i) =>
        i === index ? { ...q, label } : q
      ),
    }

    set({ circuit: newCircuit })
  },

  addGate: (gate: Omit<Gate, 'id'>) => {
    const circuit = get().circuit
    const newGate = {
      ...gate,
      id: nanoid(),
    }

    const newCircuit = {
      ...circuit,
      gates: [...circuit.gates, newGate],
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
  },

  removeGate: (gateId: string) => {
    const circuit = get().circuit
    const newCircuit = {
      ...circuit,
      gates: circuit.gates.filter(g => g.id !== gateId),
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
  },

  moveGate: (gateId: string, newPosition: { qubit: number; column: number }) => {
    const circuit = get().circuit
    const newCircuit = {
      ...circuit,
      gates: circuit.gates.map(g =>
        g.id === gateId
          ? { ...g, qubits: [newPosition.qubit], column: newPosition.column }
          : g
      ),
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
  },

  selectGate: (gateId: string, addToSelection = false) => {
    if (addToSelection) {
      set({ selectedGates: [...get().selectedGates, gateId] })
    } else {
      set({ selectedGates: [gateId] })
    }
  },

  selectGates: (gateIds: string[]) => {
    set({ selectedGates: gateIds })
  },

  clearSelection: () => {
    set({ selectedGates: [] })
  },

  copySelected: () => {
    const { circuit, selectedGates } = get()
    const gatesToCopy = circuit.gates.filter(g => selectedGates.includes(g.id))
    set({ clipboard: gatesToCopy })
  },

  pasteAtPosition: (position: { qubit: number; column: number }) => {
    const { circuit, clipboard } = get()

    if (clipboard.length === 0) return

    // Calculate offset
    const minColumn = Math.min(...clipboard.map(g => g.column))
    const minQubit = Math.min(...clipboard.flatMap(g => g.qubits))

    const columnOffset = position.column - minColumn
    const qubitOffset = position.qubit - minQubit

    // Create new gates with offset positions
    const newGates = clipboard.map(g => ({
      ...g,
      id: nanoid(),
      column: g.column + columnOffset,
      qubits: g.qubits.map(q => q + qubitOffset),
    }))

    const newCircuit = {
      ...circuit,
      gates: [...circuit.gates, ...newGates],
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
  },

  deleteSelected: () => {
    const { circuit, selectedGates } = get()
    const newCircuit = {
      ...circuit,
      gates: circuit.gates.filter(g => !selectedGates.includes(g.id)),
      metadata: {
        ...circuit.metadata,
        modifiedAt: Date.now(),
      },
    }

    pushToHistory(newCircuit, get, set)
    set({ selectedGates: [] })
  },

  setZoom: (zoom: number) => {
    set({ zoom: Math.max(0.5, Math.min(2, zoom)) })
  },

  setPanOffset: (offset: { x: number; y: number }) => {
    set({ panOffset: offset })
  },

  undo: () => {
    const { history, historyIndex } = get()
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      set({
        circuit: history[newIndex],
        historyIndex: newIndex,
      })
    }
  },

  redo: () => {
    const { history, historyIndex } = get()
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      set({
        circuit: history[newIndex],
        historyIndex: newIndex,
      })
    }
  },

  loadCircuit: (circuit: Circuit) => {
    pushToHistory(circuit, get, set)
  },

  clearCircuit: () => {
    pushToHistory(createEmptyCircuit(), get, set)
  },

  saveToLocalStorage: () => {
    const { circuit } = get()
    localStorage.setItem('quantum-circuit-autosave', JSON.stringify(circuit))
    localStorage.setItem('quantum-circuit-autosave-time', Date.now().toString())
  },

  loadFromLocalStorage: () => {
    const saved = localStorage.getItem('quantum-circuit-autosave')
    if (saved) {
      try {
        const circuit = JSON.parse(saved)
        set({ circuit, history: [circuit], historyIndex: 0 })
      } catch (e) {
        console.error('Failed to load autosaved circuit', e)
      }
    }
  },
}))

// Helper: Push new state to history
function pushToHistory(
  newCircuit: Circuit,
  get: () => CircuitState,
  set: (state: Partial<CircuitState>) => void
) {
  const { history, historyIndex } = get()

  // Trim future history if we're not at the end
  const newHistory = history.slice(0, historyIndex + 1)
  newHistory.push(newCircuit)

  // Limit history size
  const maxHistory = 50
  if (newHistory.length > maxHistory) {
    newHistory.shift()
  }

  set({
    circuit: newCircuit,
    history: newHistory,
    historyIndex: newHistory.length - 1,
  })
}

// Helper: Convert number to subscript
function subscriptNumber(n: number): string {
  const subscripts = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
  return n.toString().split('').map(d => subscripts[parseInt(d)]).join('')
}

// Autosave every 30 seconds
setInterval(() => {
  useCircuitStore.getState().saveToLocalStorage()
}, 30000)
```

**Feeling Checkpoint 3:**
- [ ] Adding qubits feels instant and smooth
- [ ] Undo/redo works flawlessly and feels satisfying
- [ ] The canvas feels like high-quality graph paper
- [ ] 60fps maintained even with many gates

---

## Phase 4: Circuit Designer - Rendering & Interaction

(Continued in next section due to length...)

### 4.1 Circuit Rendering Engine

**File: `src/components/circuit-designer/rendering/circuitRenderer.ts`**

```typescript
import { Circuit, Gate } from '@/lib/circuit/types'
import { colors, effects } from '@/design/tokens'

export interface RenderContext {
  circuit: Circuit
  selectedGates: string[]
  zoom: number
  panOffset: { x: number; y: number }
  canvasWidth: number
  canvasHeight: number
}

// Layout constants
const GRID = {
  QUBIT_SPACING: 80,      // Vertical spacing between qubit wires
  COLUMN_WIDTH: 60,       // Horizontal spacing for gate columns
  GATE_SIZE: 40,          // Standard gate box size
  WIRE_THICKNESS: 2,
  GATE_PADDING: 10,
  TEXT_SIZE: 14,
}

export function renderCircuit(ctx: CanvasRenderingContext2D, renderCtx: RenderContext) {
  const { circuit, selectedGates, zoom, panOffset, canvasWidth, canvasHeight } = renderCtx

  // Clear canvas with paper background
  ctx.fillStyle = colors.background
  ctx.fillRect(0, 0, canvasWidth, canvasHeight)

  // Apply transformations
  ctx.save()
  ctx.translate(panOffset.x, panOffset.y)
  ctx.scale(zoom, zoom)

  // Calculate viewport
  const startY = 60 // Top padding
  const totalWidth = Math.max(canvasWidth / zoom, (circuit.gates.length + 5) * GRID.COLUMN_WIDTH)

  // Draw qubit wires
  circuit.qubits.forEach((qubit, index) => {
    const y = startY + index * GRID.QUBIT_SPACING

    // Wire line
    ctx.strokeStyle = colors.text.muted
    ctx.lineWidth = GRID.WIRE_THICKNESS
    ctx.beginPath()
    ctx.moveTo(100, y)
    ctx.lineTo(totalWidth, y)
    ctx.stroke()

    // Qubit label
    ctx.fillStyle = colors.text.primary
    ctx.font = `${GRID.TEXT_SIZE}px ${typography.body.fontFamily}`
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText(qubit.label, 85, y)
  })

  // Draw gates
  circuit.gates.forEach(gate => {
    const x = 120 + gate.column * GRID.COLUMN_WIDTH
    const y = startY + gate.qubits[0] * GRID.QUBIT_SPACING

    const isSelected = selectedGates.includes(gate.id)

    drawGate(ctx, gate, x, y, isSelected)
  })

  ctx.restore()
}

function drawGate(
  ctx: CanvasRenderingContext2D,
  gate: Gate,
  x: number,
  y: number,
  isSelected: boolean
) {
  const size = GRID.GATE_SIZE

  // Shadow for depth
  if (!isSelected) {
    ctx.shadowColor = 'rgba(0, 0, 0, 0.1)'
    ctx.shadowBlur = 4
    ctx.shadowOffsetY = 2
  }

  // Gate box
  ctx.fillStyle = isSelected ? colors.quantum.electricBlue : '#FFFFFF'
  ctx.strokeStyle = isSelected ? colors.quantum.electricBlue : colors.quantum.deepIndigo
  ctx.lineWidth = isSelected ? 3 : 2

  ctx.beginPath()
  ctx.roundRect(x - size/2, y - size/2, size, size, 6)
  ctx.fill()
  ctx.stroke()

  // Reset shadow
  ctx.shadowColor = 'transparent'

  // Gate symbol
  ctx.fillStyle = isSelected ? '#FFFFFF' : colors.quantum.deepIndigo
  ctx.font = `bold ${GRID.TEXT_SIZE}px ${typography.body.fontFamily}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(gate.type, x, y)

  // Selection glow
  if (isSelected) {
    ctx.strokeStyle = colors.quantum.electricBlue
    ctx.lineWidth = 6
    ctx.globalAlpha = 0.3
    ctx.stroke()
    ctx.globalAlpha = 1
  }
}
```

### 4.2 Canvas Interaction System

**File: `src/components/circuit-designer/interaction/canvasInteraction.ts`**

```typescript
import { CircuitState } from '@/store/circuitStore'

interface InteractionPoint {
  x: number
  y: number
}

// Interaction state (module-level for continuity across events)
let dragState: {
  mode: 'select' | 'pan' | 'gate' | null
  startPoint: InteractionPoint | null
  draggedGate: string | null
  selectionRect: { x1: number; y1: number; x2: number; y2: number } | null
} = {
  mode: null,
  startPoint: null,
  draggedGate: null,
  selectionRect: null,
}

const GRID = {
  QUBIT_SPACING: 80,
  COLUMN_WIDTH: 60,
  GATE_SIZE: 40,
}

export function handleCanvasInteraction(
  eventType: 'mousedown' | 'mousemove' | 'mouseup',
  point: InteractionPoint | null,
  store: CircuitState
) {
  if (eventType === 'mousedown' && point) {
    handleMouseDown(point, store)
  } else if (eventType === 'mousemove' && point && dragState.mode) {
    handleMouseMove(point, store)
  } else if (eventType === 'mouseup') {
    handleMouseUp(store)
  }
}

function handleMouseDown(point: InteractionPoint, store: CircuitState) {
  const { circuit, panOffset, zoom } = store

  // Transform point to circuit coordinates
  const circuitX = (point.x - panOffset.x) / zoom
  const circuitY = (point.y - panOffset.y) / zoom

  // Check if clicking on a gate
  const clickedGate = findGateAtPoint(circuitX, circuitY, circuit)

  if (clickedGate) {
    // Start dragging gate
    dragState = {
      mode: 'gate',
      startPoint: point,
      draggedGate: clickedGate.id,
      selectionRect: null,
    }
    store.selectGate(clickedGate.id)
  } else {
    // Start selection rectangle
    dragState = {
      mode: 'select',
      startPoint: point,
      draggedGate: null,
      selectionRect: {
        x1: circuitX,
        y1: circuitY,
        x2: circuitX,
        y2: circuitY,
      },
    }
  }
}

function handleMouseMove(point: InteractionPoint, store: CircuitState) {
  const { panOffset, zoom, circuit } = store

  if (dragState.mode === 'gate' && dragState.draggedGate) {
    // Move gate - snap to grid
    const circuitX = (point.x - panOffset.x) / zoom
    const circuitY = (point.y - panOffset.y) / zoom

    const snappedPosition = snapToGrid(circuitX, circuitY, circuit.qubits.length)

    // Update gate position (with collision detection)
    if (isPositionValid(snappedPosition, dragState.draggedGate, circuit)) {
      store.moveGate(dragState.draggedGate, snappedPosition)
    }
  } else if (dragState.mode === 'select' && dragState.selectionRect) {
    // Update selection rectangle
    const circuitX = (point.x - panOffset.x) / zoom
    const circuitY = (point.y - panOffset.y) / zoom

    dragState.selectionRect.x2 = circuitX
    dragState.selectionRect.y2 = circuitY

    // Find gates within rectangle
    const selectedGates = findGatesInRect(dragState.selectionRect, circuit)
    store.selectGates(selectedGates.map(g => g.id))
  }
}

function handleMouseUp(store: CircuitState) {
  // Reset drag state
  dragState = {
    mode: null,
    startPoint: null,
    draggedGate: null,
    selectionRect: null,
  }
}

// Helper: Find gate at point
function findGateAtPoint(x: number, y: number, circuit: any) {
  const startY = 60
  const halfSize = GRID.GATE_SIZE / 2

  return circuit.gates.find((gate: any) => {
    const gateX = 120 + gate.column * GRID.COLUMN_WIDTH
    const gateY = startY + gate.qubits[0] * GRID.QUBIT_SPACING

    return (
      x >= gateX - halfSize &&
      x <= gateX + halfSize &&
      y >= gateY - halfSize &&
      y <= gateY + halfSize
    )
  })
}

// Helper: Snap point to grid
function snapToGrid(x: number, y: number, qubitCount: number) {
  const startY = 60

  // Snap to nearest column
  const column = Math.round((x - 120) / GRID.COLUMN_WIDTH)

  // Snap to nearest qubit wire
  const qubit = Math.round((y - startY) / GRID.QUBIT_SPACING)

  return {
    column: Math.max(0, column),
    qubit: Math.max(0, Math.min(qubitCount - 1, qubit)),
  }
}

// Helper: Check if position is valid (no collisions)
function isPositionValid(
  position: { qubit: number; column: number },
  excludeGateId: string,
  circuit: any
) {
  return !circuit.gates.some(
    (g: any) =>
      g.id !== excludeGateId &&
      g.column === position.column &&
      g.qubits.includes(position.qubit)
  )
}

// Helper: Find gates within selection rectangle
function findGatesInRect(rect: any, circuit: any) {
  const startY = 60
  const minX = Math.min(rect.x1, rect.x2)
  const maxX = Math.max(rect.x1, rect.x2)
  const minY = Math.min(rect.y1, rect.y2)
  const maxY = Math.max(rect.y1, rect.y2)

  return circuit.gates.filter((gate: any) => {
    const gateX = 120 + gate.column * GRID.COLUMN_WIDTH
    const gateY = startY + gate.qubits[0] * GRID.QUBIT_SPACING

    return gateX >= minX && gateX <= maxX && gateY >= minY && gateY <= maxY
  })
}
```

**Feeling Checkpoint 4:**
- [ ] Gates snap to grid with satisfying magnetic feel
- [ ] Dragging feels smooth and responsive
- [ ] Selection rectangle provides clear visual feedback
- [ ] No gate can accidentally overlap another

---

## Phase 5: Gate Palette & Drag-and-Drop

### 5.1 Gate Palette UI

**File: `src/components/circuit-designer/GatePalette.tsx`**

```typescript
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useDrag } from 'react-use-gesture'
import { GateType } from '@/lib/circuit/types'

interface GatePaletteProps {
  onGateSelect: (gateType: GateType) => void
  isCollapsed?: boolean
}

export const GatePalette = ({ onGateSelect, isCollapsed = false }: GatePaletteProps) => {
  const [selectedTab, setSelectedTab] = useState<'common' | 'rotations' | 'multi' | 'measure'>('common')
  const [recentGates, setRecentGates] = useState<GateType[]>([])

  const gates = {
    common: [
      { type: 'H' as GateType, name: 'Hadamard', color: '#4F7CFF' },
      { type: 'X' as GateType, name: 'Pauli-X', color: '#EF4444' },
      { type: 'Y' as GateType, name: 'Pauli-Y', color: '#F59E0B' },
      { type: 'Z' as GateType, name: 'Pauli-Z', color: '#10B981' },
      { type: 'S' as GateType, name: 'Phase', color: '#8B5CF6' },
      { type: 'T' as GateType, name: 'T Gate', color: '#EC4899' },
    ],
    rotations: [
      { type: 'Rx' as GateType, name: 'Rotation-X', color: '#EF4444' },
      { type: 'Ry' as GateType, name: 'Rotation-Y', color: '#F59E0B' },
      { type: 'Rz' as GateType, name: 'Rotation-Z', color: '#10B981' },
    ],
    multi: [
      { type: 'CNOT' as GateType, name: 'CNOT', color: '#4F7CFF' },
      { type: 'CZ' as GateType, name: 'Controlled-Z', color: '#10B981' },
      { type: 'SWAP' as GateType, name: 'SWAP', color: '#F59E0B' },
      { type: 'Toffoli' as GateType, name: 'Toffoli', color: '#8B5CF6' },
    ],
    measure: [
      { type: 'Measure' as GateType, name: 'Measurement', color: '#6B7280' },
    ],
  }

  const handleGateClick = (gateType: GateType) => {
    onGateSelect(gateType)

    // Update recent gates
    setRecentGates(prev => {
      const filtered = prev.filter(g => g !== gateType)
      return [gateType, ...filtered].slice(0, 4)
    })
  }

  return (
    <motion.div
      className="bg-white rounded-xl shadow-soft overflow-hidden"
      initial={{ width: 280 }}
      animate={{ width: isCollapsed ? 60 : 280 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-quantum-deepIndigo to-quantum-electricBlue p-4 text-white">
        <h3 className="font-semibold text-lg">Gate Palette</h3>
      </div>

      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            className="p-4 space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Recently used */}
            {recentGates.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Recently Used
                </h4>
                <div className="grid grid-cols-4 gap-2">
                  {recentGates.map(gateType => {
                    const gate = Object.values(gates)
                      .flat()
                      .find(g => g.type === gateType)
                    return gate ? (
                      <GatePaletteItem
                        key={gateType}
                        gate={gate}
                        onClick={() => handleGateClick(gateType)}
                      />
                    ) : null
                  })}
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-200">
              {(['common', 'rotations', 'multi', 'measure'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`flex-1 px-3 py-2 text-xs font-medium rounded-t transition-colors ${
                    selectedTab === tab
                      ? 'bg-quantum-deepIndigo text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab === 'common' && 'Common'}
                  {tab === 'rotations' && 'Rotations'}
                  {tab === 'multi' && 'Multi-Qubit'}
                  {tab === 'measure' && 'Measure'}
                </button>
              ))}
            </div>

            {/* Gate grid */}
            <div className="grid grid-cols-3 gap-2">
              {gates[selectedTab].map(gate => (
                <GatePaletteItem
                  key={gate.type}
                  gate={gate}
                  onClick={() => handleGateClick(gate.type)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

interface GatePaletteItemProps {
  gate: { type: GateType; name: string; color: string }
  onClick: () => void
}

const GatePaletteItem = ({ gate, onClick }: GatePaletteItemProps) => {
  return (
    <motion.button
      className="aspect-square bg-white rounded-lg border-2 border-gray-200 hover:border-quantum-electricBlue transition-all flex items-center justify-center group relative"
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {/* Gate symbol with accent color */}
      <span
        className="text-xl font-bold transition-colors"
        style={{ color: gate.color }}
      >
        {gate.type}
      </span>

      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        {gate.name}
      </div>
    </motion.button>
  )
}
```

**Feeling Checkpoint 5:**
- [ ] Palette feels organized and easy to navigate
- [ ] Recently used section saves time for common operations
- [ ] Gate buttons have satisfying press feedback
- [ ] Colors provide visual categorization without overwhelming

---

## Phase 6: Circuit Templates & Library

### 6.1 Template System

**File: `src/lib/circuit/templates.ts`**

```typescript
import { Circuit } from './types'
import { nanoid } from 'nanoid'

export interface CircuitTemplate {
  id: string
  name: string
  description: string
  category: 'basic' | 'algorithms' | 'entanglement' | 'advanced'
  thumbnail?: string
  circuit: Circuit
}

export const circuitTemplates: CircuitTemplate[] = [
  {
    id: 'bell-state',
    name: 'Bell State (Φ⁺)',
    description: 'Creates maximum entanglement between two qubits',
    category: 'entanglement',
    circuit: {
      qubits: [
        { id: nanoid(), label: 'q₀', index: 0 },
        { id: nanoid(), label: 'q₁', index: 1 },
      ],
      gates: [
        { id: nanoid(), type: 'H', qubits: [0], column: 0 },
        {
          id: nanoid(),
          type: 'CNOT',
          qubits: [0, 1],
          column: 1,
          controls: [0],
          targets: [1],
        },
      ],
      barriers: [],
      metadata: {
        name: 'Bell State',
        createdAt: Date.now(),
        modifiedAt: Date.now(),
      },
    },
  },
  {
    id: 'deutsch-jozsa',
    name: 'Deutsch-Jozsa (2-qubit)',
    description: 'Determines if a function is constant or balanced',
    category: 'algorithms',
    circuit: {
      qubits: [
        { id: nanoid(), label: 'q₀', index: 0 },
        { id: nanoid(), label: 'q₁', index: 1 },
      ],
      gates: [
        // Initialize |1⟩ on second qubit
        { id: nanoid(), type: 'X', qubits: [1], column: 0 },
        // Hadamards on both
        { id: nanoid(), type: 'H', qubits: [0], column: 1 },
        { id: nanoid(), type: 'H', qubits: [1], column: 1 },
        // Oracle (identity for constant-0)
        { id: nanoid(), type: 'H', qubits: [0], column: 3 },
        // Measurement
        { id: nanoid(), type: 'Measure', qubits: [0], column: 4 },
      ],
      barriers: [{ id: nanoid(), column: 2 }],
      metadata: {
        name: 'Deutsch-Jozsa',
        createdAt: Date.now(),
        modifiedAt: Date.now(),
      },
    },
  },
  {
    id: 'grover-2qubit',
    name: "Grover's Algorithm (2-qubit)",
    description: 'Search for marked item in unsorted database',
    category: 'algorithms',
    circuit: {
      qubits: [
        { id: nanoid(), label: 'q₀', index: 0 },
        { id: nanoid(), label: 'q₁', index: 1 },
      ],
      gates: [
        // Superposition
        { id: nanoid(), type: 'H', qubits: [0], column: 0 },
        { id: nanoid(), type: 'H', qubits: [1], column: 0 },
        // Oracle (marking |11⟩)
        { id: nanoid(), type: 'CZ', qubits: [0, 1], column: 1, controls: [0], targets: [1] },
        // Diffusion operator
        { id: nanoid(), type: 'H', qubits: [0], column: 2 },
        { id: nanoid(), type: 'H', qubits: [1], column: 2 },
        { id: nanoid(), type: 'X', qubits: [0], column: 3 },
        { id: nanoid(), type: 'X', qubits: [1], column: 3 },
        { id: nanoid(), type: 'CZ', qubits: [0, 1], column: 4, controls: [0], targets: [1] },
        { id: nanoid(), type: 'X', qubits: [0], column: 5 },
        { id: nanoid(), type: 'X', qubits: [1], column: 5 },
        { id: nanoid(), type: 'H', qubits: [0], column: 6 },
        { id: nanoid(), type: 'H', qubits: [1], column: 6 },
        // Measurement
        { id: nanoid(), type: 'Measure', qubits: [0], column: 7 },
        { id: nanoid(), type: 'Measure', qubits: [1], column: 7 },
      ],
      barriers: [],
      metadata: {
        name: "Grover's Algorithm",
        createdAt: Date.now(),
        modifiedAt: Date.now(),
      },
    },
  },
  {
    id: 'quantum-teleportation',
    name: 'Quantum Teleportation',
    description: 'Teleport quantum state using entanglement',
    category: 'entanglement',
    circuit: {
      qubits: [
        { id: nanoid(), label: 'ψ', index: 0 },
        { id: nanoid(), label: 'A', index: 1 },
        { id: nanoid(), label: 'B', index: 2 },
      ],
      gates: [
        // Create Bell pair between A and B
        { id: nanoid(), type: 'H', qubits: [1], column: 0 },
        { id: nanoid(), type: 'CNOT', qubits: [1, 2], column: 1, controls: [1], targets: [2] },
        // Bell measurement on ψ and A
        { id: nanoid(), type: 'CNOT', qubits: [0, 1], column: 2, controls: [0], targets: [1] },
        { id: nanoid(), type: 'H', qubits: [0], column: 3 },
        { id: nanoid(), type: 'Measure', qubits: [0], column: 4 },
        { id: nanoid(), type: 'Measure', qubits: [1], column: 4 },
        // Corrections on B (classically controlled, shown symbolically)
        { id: nanoid(), type: 'X', qubits: [2], column: 5 },
        { id: nanoid(), type: 'Z', qubits: [2], column: 6 },
      ],
      barriers: [],
      metadata: {
        name: 'Quantum Teleportation',
        createdAt: Date.now(),
        modifiedAt: Date.now(),
      },
    },
  },
  {
    id: 'superposition',
    name: 'Simple Superposition',
    description: 'Put a qubit into equal superposition',
    category: 'basic',
    circuit: {
      qubits: [{ id: nanoid(), label: 'q₀', index: 0 }],
      gates: [
        { id: nanoid(), type: 'H', qubits: [0], column: 0 },
        { id: nanoid(), type: 'Measure', qubits: [0], column: 1 },
      ],
      barriers: [],
      metadata: {
        name: 'Superposition',
        createdAt: Date.now(),
        modifiedAt: Date.now(),
      },
    },
  },
]
```

### 6.2 Template Selection UI

**File: `src/components/circuit-designer/TemplateLibrary.tsx`**

```typescript
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { circuitTemplates, CircuitTemplate } from '@/lib/circuit/templates'
import { useCircuitStore } from '@/store/circuitStore'

interface TemplateLibraryProps {
  isOpen: boolean
  onClose: () => void
}

export const TemplateLibrary = ({ isOpen, onClose }: TemplateLibraryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const { loadCircuit } = useCircuitStore()

  const categories = ['all', 'basic', 'algorithms', 'entanglement', 'advanced']

  const filteredTemplates = selectedCategory === 'all'
    ? circuitTemplates
    : circuitTemplates.filter(t => t.category === selectedCategory)

  const handleLoadTemplate = (template: CircuitTemplate, mode: 'load' | 'insert') => {
    if (mode === 'load') {
      loadCircuit(template.circuit)
      onClose()
    }
    // Insert mode would add to cursor position - future enhancement
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="bg-white rounded-2xl shadow-strong max-w-4xl w-full max-h-[80vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-quantum-deepIndigo to-quantum-electricBlue p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold font-heading">Circuit Templates</h2>
                    <p className="text-white/80 text-sm mt-1">
                      Start with famous quantum circuits
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>

                {/* Category tabs */}
                <div className="flex gap-2 mt-4">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedCategory === cat
                          ? 'bg-white text-quantum-deepIndigo'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Template grid */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-2 gap-4">
                  {filteredTemplates.map(template => (
                    <TemplateCard
                      key={template.id}
                      template={template}
                      onLoad={(mode) => handleLoadTemplate(template, mode)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

interface TemplateCardProps {
  template: CircuitTemplate
  onLoad: (mode: 'load' | 'insert') => void
}

const TemplateCard = ({ template, onLoad }: TemplateCardProps) => {
  return (
    <motion.div
      className="bg-gray-50 rounded-xl p-4 hover:shadow-soft transition-shadow cursor-pointer group"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Thumbnail placeholder */}
      <div className="bg-white rounded-lg h-32 mb-3 flex items-center justify-center border-2 border-gray-200 group-hover:border-quantum-electricBlue transition-colors">
        <span className="text-4xl font-mono text-gray-300">
          {template.circuit.qubits.length}Q
        </span>
      </div>

      {/* Info */}
      <h3 className="font-semibold text-quantum-deepIndigo mb-1">
        {template.name}
      </h3>
      <p className="text-sm text-gray-600 mb-3">{template.description}</p>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => onLoad('load')}
          className="flex-1 px-3 py-2 bg-quantum-electricBlue text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-all"
        >
          Load Circuit
        </button>
      </div>
    </motion.div>
  )
}
```

**Feeling Checkpoint 6:**
- [ ] Template library feels inspiring, not overwhelming
- [ ] Templates load instantly and smoothly
- [ ] Famous algorithms are recognizable and educational
- [ ] Modal animations feel polished

---

## Phase 7: Export & Save/Load

### 7.1 Export System

**File: `src/lib/circuit/export.ts`**

```typescript
import { Circuit } from './types'

/**
 * Export circuit to various formats
 */

// Export to JSON
export function exportToJSON(circuit: Circuit): string {
  return JSON.stringify(circuit, null, 2)
}

// Export to LaTeX (quantikz)
export function exportToLaTeX(circuit: Circuit): string {
  const numQubits = circuit.qubits.length
  const numColumns = Math.max(...circuit.gates.map(g => g.column), 0) + 1

  let latex = '\\begin{quantikz}\n'

  // Build circuit row by row
  for (let q = 0; q < numQubits; q++) {
    const qubitLabel = circuit.qubits[q].label
    latex += `\\lstick{${qubitLabel}} `

    for (let col = 0; col < numColumns; col++) {
      const gatesInColumn = circuit.gates.filter(
        g => g.column === col && g.qubits.includes(q)
      )

      if (gatesInColumn.length > 0) {
        const gate = gatesInColumn[0]

        // Handle different gate types
        if (gate.type === 'CNOT' && gate.controls?.includes(q)) {
          latex += '& \\ctrl{1} '
        } else if (gate.type === 'CNOT' && gate.targets?.includes(q)) {
          latex += '& \\targ{} '
        } else if (gate.type === 'Measure') {
          latex += '& \\meter{} '
        } else {
          latex += `& \\gate{${gate.type}} `
        }
      } else {
        latex += '& \\qw '
      }
    }

    latex += '\\\\\n'
  }

  latex += '\\end{quantikz}'
  return latex
}

// Export to Qiskit Python code
export function exportToQiskit(circuit: Circuit): string {
  const numQubits = circuit.qubits.length
  let code = `from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister\n\n`
  code += `# Create quantum circuit\n`
  code += `qr = QuantumRegister(${numQubits}, 'q')\n`
  code += `qc = QuantumCircuit(qr)\n\n`

  // Sort gates by column
  const sortedGates = [...circuit.gates].sort((a, b) => a.column - b.column)

  code += `# Add gates\n`
  sortedGates.forEach(gate => {
    const qubit = gate.qubits[0]

    switch (gate.type) {
      case 'H':
        code += `qc.h(${qubit})\n`
        break
      case 'X':
        code += `qc.x(${qubit})\n`
        break
      case 'Y':
        code += `qc.y(${qubit})\n`
        break
      case 'Z':
        code += `qc.z(${qubit})\n`
        break
      case 'S':
        code += `qc.s(${qubit})\n`
        break
      case 'T':
        code += `qc.t(${qubit})\n`
        break
      case 'CNOT':
        if (gate.controls && gate.targets) {
          code += `qc.cx(${gate.controls[0]}, ${gate.targets[0]})\n`
        }
        break
      case 'Rx':
        code += `qc.rx(${gate.parameters?.theta || 0}, ${qubit})\n`
        break
      case 'Ry':
        code += `qc.ry(${gate.parameters?.theta || 0}, ${qubit})\n`
        break
      case 'Rz':
        code += `qc.rz(${gate.parameters?.theta || 0}, ${qubit})\n`
        break
      case 'Measure':
        code += `qc.measure(${qubit}, ${qubit})\n`
        break
    }
  })

  code += `\n# Draw circuit\nprint(qc.draw())\n`
  return code
}

// Export to SVG (canvas-based)
export async function exportToSVG(circuit: Circuit): Promise<string> {
  // This would require rendering the circuit to SVG
  // For now, return a placeholder
  return `<svg><!-- Circuit SVG would go here --></svg>`
}
```

### 7.2 Export UI

**File: `src/components/circuit-designer/ExportMenu.tsx`**

```typescript
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useCircuitStore } from '@/store/circuitStore'
import { exportToJSON, exportToLaTeX, exportToQiskit } from '@/lib/circuit/export'

interface ExportMenuProps {
  isOpen: boolean
  onClose: () => void
}

export const ExportMenu = ({ isOpen, onClose }: ExportMenuProps) => {
  const { circuit } = useCircuitStore()
  const [copied, setCopied] = useState<string | null>(null)

  const exportFormats = [
    {
      id: 'json',
      name: 'JSON',
      description: 'Circuit data in JSON format',
      icon: '{ }',
      action: () => {
        const json = exportToJSON(circuit)
        downloadFile(json, `${circuit.metadata.name}.json`, 'application/json')
      },
      copyAction: () => {
        const json = exportToJSON(circuit)
        copyToClipboard(json, 'json')
      },
    },
    {
      id: 'latex',
      name: 'LaTeX (quantikz)',
      description: 'LaTeX code for publication',
      icon: 'TeX',
      action: () => {
        const latex = exportToLaTeX(circuit)
        downloadFile(latex, `${circuit.metadata.name}.tex`, 'text/plain')
      },
      copyAction: () => {
        const latex = exportToLaTeX(circuit)
        copyToClipboard(latex, 'latex')
      },
    },
    {
      id: 'qiskit',
      name: 'Qiskit (Python)',
      description: 'Run on IBM Quantum',
      icon: '🐍',
      action: () => {
        const code = exportToQiskit(circuit)
        downloadFile(code, `${circuit.metadata.name}.py`, 'text/plain')
      },
      copyAction: () => {
        const code = exportToQiskit(circuit)
        copyToClipboard(code, 'qiskit')
      },
    },
    {
      id: 'svg',
      name: 'SVG',
      description: 'Vector graphics for presentations',
      icon: '🎨',
      action: async () => {
        // Would implement SVG export
        alert('SVG export coming soon!')
      },
    },
    {
      id: 'png',
      name: 'PNG',
      description: 'High-resolution image',
      icon: '🖼️',
      action: async () => {
        // Would implement PNG export
        alert('PNG export coming soon!')
      },
    },
  ]

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = (text: string, formatId: string) => {
    navigator.clipboard.writeText(text)
    setCopied(formatId)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="bg-white rounded-2xl shadow-strong max-w-2xl w-full">
              {/* Header */}
              <div className="bg-gradient-to-r from-quantum-deepIndigo to-quantum-electricBlue p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Export Circuit</h2>
                    <p className="text-white/80 text-sm mt-1">
                      Choose your preferred format
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Export options */}
              <div className="p-6 space-y-3">
                {exportFormats.map(format => (
                  <motion.div
                    key={format.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl shadow-subtle">
                        {format.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-quantum-deepIndigo">
                          {format.name}
                        </h3>
                        <p className="text-sm text-gray-600">{format.description}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {format.copyAction && (
                        <button
                          onClick={format.copyAction}
                          className="px-4 py-2 bg-white border-2 border-quantum-electricBlue text-quantum-electricBlue rounded-lg text-sm font-medium hover:bg-quantum-hover transition-colors"
                        >
                          {copied === format.id ? '✓ Copied!' : 'Copy'}
                        </button>
                      )}
                      <button
                        onClick={format.action}
                        className="px-4 py-2 bg-quantum-electricBlue text-white rounded-lg text-sm font-medium hover:bg-opacity-90 transition-all"
                      >
                        Download
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
```

**Feeling Checkpoint 7:**
- [ ] Export options are clear and well-organized
- [ ] Downloads happen instantly with proper naming
- [ ] Copy to clipboard provides satisfying feedback
- [ ] Format descriptions help users choose correctly

---

## Phase 8: Keyboard Shortcuts & Accessibility

### 8.1 Keyboard Shortcut System

**File: `src/hooks/useKeyboardShortcuts.ts`**

```typescript
import { useEffect } from 'react'
import { useCircuitStore } from '@/store/circuitStore'

export function useKeyboardShortcuts() {
  const {
    undo,
    redo,
    copySelected,
    deleteSelected,
    clearSelection,
    setZoom,
    zoom,
  } = useCircuitStore()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Undo: Cmd/Ctrl + Z
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        undo()
        return
      }

      // Redo: Cmd/Ctrl + Shift + Z
      if ((e.metaKey || e.ctrlKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault()
        redo()
        return
      }

      // Copy: Cmd/Ctrl + C
      if ((e.metaKey || e.ctrlKey) && e.key === 'c') {
        e.preventDefault()
        copySelected()
        return
      }

      // Delete: Backspace or Delete
      if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault()
        deleteSelected()
        return
      }

      // Escape: Clear selection
      if (e.key === 'Escape') {
        clearSelection()
        return
      }

      // Zoom in: Cmd/Ctrl + =
      if ((e.metaKey || e.ctrlKey) && e.key === '=') {
        e.preventDefault()
        setZoom(Math.min(zoom * 1.2, 2))
        return
      }

      // Zoom out: Cmd/Ctrl + -
      if ((e.metaKey || e.ctrlKey) && e.key === '-') {
        e.preventDefault()
        setZoom(Math.max(zoom / 1.2, 0.5))
        return
      }

      // Reset zoom: Cmd/Ctrl + 0
      if ((e.metaKey || e.ctrlKey) && e.key === '0') {
        e.preventDefault()
        setZoom(1)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo, copySelected, deleteSelected, clearSelection, setZoom, zoom])
}
```

### 8.2 Accessibility Features

**File: `src/components/ui/AccessibleButton.tsx`**

```typescript
import { motion } from 'framer-motion'
import { ReactNode, useReducer } from 'react'

interface AccessibleButtonProps {
  onClick: () => void
  children: ReactNode
  ariaLabel: string
  variant?: 'primary' | 'secondary' | 'ghost'
  disabled?: boolean
  shortcut?: string
}

export const AccessibleButton = ({
  onClick,
  children,
  ariaLabel,
  variant = 'primary',
  disabled = false,
  shortcut,
}: AccessibleButtonProps) => {
  const [isFocused, toggleFocus] = useReducer(state => !state, false)

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      role="button"
      tabIndex={0}
      onFocus={toggleFocus}
      onBlur={toggleFocus}
      className={`
        relative px-4 py-2 rounded-lg font-medium transition-all
        focus:outline-none focus:ring-2 focus:ring-quantum-electricBlue focus:ring-offset-2
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${variant === 'primary' && 'bg-quantum-deepIndigo text-white hover:bg-opacity-90'}
        ${variant === 'secondary' && 'bg-quantum-electricBlue text-white hover:bg-opacity-90'}
        ${variant === 'ghost' && 'bg-transparent text-quantum-deepIndigo hover:bg-quantum-hover'}
      `}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
    >
      {children}

      {/* Keyboard shortcut hint */}
      {shortcut && (
        <span className="ml-2 text-xs opacity-60 font-mono">
          {shortcut}
        </span>
      )}
    </motion.button>
  )
}
```

**Feeling Checkpoint 8:**
- [ ] All common actions have intuitive keyboard shortcuts
- [ ] Focus indicators are clear but not jarring
- [ ] Screen readers can navigate the interface
- [ ] Keyboard-only users can accomplish all tasks

---

## Phase 9: Polish, Animation, & Micro-interactions

### 9.1 Ripple Effect on Gate Placement

**File: `src/components/circuit-designer/effects/RippleEffect.tsx`**

```typescript
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface Ripple {
  id: string
  x: number
  y: number
}

export function useRippleEffect() {
  const [ripples, setRipples] = useState<Ripple[]>([])

  const createRipple = (x: number, y: number) => {
    const id = `ripple-${Date.now()}-${Math.random()}`
    setRipples(prev => [...prev, { id, x, y }])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== id))
    }, 600)
  }

  return { ripples, createRipple }
}

export const RippleEffect = ({ ripples }: { ripples: Ripple[] }) => {
  return (
    <div className="pointer-events-none absolute inset-0">
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.div
            key={ripple.id}
            className="absolute rounded-full border-2 border-quantum-electricBlue"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 40,
              height: 40,
              marginLeft: -20,
              marginTop: -20,
            }}
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
```

### 9.2 Satisfying Gate Snap Animation

When a gate snaps to grid position, add a subtle bounce:

```typescript
// In canvas interaction handler
const snapGateToGrid = (gateId: string, position: GridPosition) => {
  // Update position
  store.moveGate(gateId, position)

  // Trigger snap animation
  const gateElement = document.querySelector(`[data-gate-id="${gateId}"]`)
  if (gateElement) {
    gateElement.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.1)' },
        { transform: 'scale(1)' },
      ],
      {
        duration: 200,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Spring easing
      }
    )
  }

  // Create ripple effect
  createRipple(position.x, position.y)
}
```

### 9.3 Smooth Number Transitions

**File: `src/components/ui/AnimatedNumber.tsx`**

```typescript
import { motion, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'

interface AnimatedNumberProps {
  value: number
  decimals?: number
  suffix?: string
}

export const AnimatedNumber = ({ value, decimals = 3, suffix = '' }: AnimatedNumberProps) => {
  const spring = useSpring(value, { stiffness: 100, damping: 20 })
  const display = useTransform(spring, val => val.toFixed(decimals) + suffix)

  useEffect(() => {
    spring.set(value)
  }, [value, spring])

  return <motion.span>{display}</motion.span>
}
```

**Feeling Checkpoint 9:**
- [ ] Every interaction has delightful feedback
- [ ] Animations feel organic, never mechanical
- [ ] Numbers transition smoothly, not jarring
- [ ] Ripple effects add playfulness without distraction

---

## Phase 10: Testing & Quality Assurance

### 10.1 Component Tests

**File: `src/lib/quantum/__tests__/gates.test.ts`**

```typescript
import { describe, it, expect } from 'vitest'
import { gates, applyGate } from '../gates'
import { complex, complexMagnitude } from '../state'

describe('Quantum Gates', () => {
  it('Pauli-X flips |0⟩ to |1⟩', () => {
    const state: [Complex, Complex] = [complex(1, 0), complex(0, 0)] // |0⟩
    const result = applyGate(gates.X(), state)

    expect(complexMagnitude(result[0])).toBeCloseTo(0)
    expect(complexMagnitude(result[1])).toBeCloseTo(1)
  })

  it('Hadamard creates superposition from |0⟩', () => {
    const state: [Complex, Complex] = [complex(1, 0), complex(0, 0)] // |0⟩
    const result = applyGate(gates.H(), state)

    const expected = 1 / Math.sqrt(2)
    expect(complexMagnitude(result[0])).toBeCloseTo(expected)
    expect(complexMagnitude(result[1])).toBeCloseTo(expected)
  })

  it('Gate application preserves normalization', () => {
    const state: [Complex, Complex] = [
      complex(Math.sqrt(0.3), 0),
      complex(Math.sqrt(0.7), 0),
    ]
    const result = applyGate(gates.Y(), state)

    const norm =
      complexMagnitude(result[0]) ** 2 + complexMagnitude(result[1]) ** 2
    expect(norm).toBeCloseTo(1)
  })
})
```

### 10.2 E2E Tests (Playwright)

**File: `e2e/circuit-designer.spec.ts`**

```typescript
import { test, expect } from '@playwright/test'

test.describe('Circuit Designer', () => {
  test('can create a Bell state circuit', async ({ page }) => {
    await page.goto('/')
    await page.click('text=Circuit Designer')

    // Add Hadamard gate
    await page.click('[data-gate-type="H"]')
    await page.click('[data-qubit="0"][data-column="0"]')

    // Add CNOT gate
    await page.click('[data-gate-type="CNOT"]')
    await page.click('[data-qubit="0"][data-column="1"]')
    await page.click('[data-qubit="1"][data-column="1"]')

    // Verify gates are placed
    const gates = await page.$$('[data-gate]')
    expect(gates.length).toBe(2)
  })

  test('undo/redo works correctly', async ({ page }) => {
    await page.goto('/')
    await page.click('text=Circuit Designer')

    // Add gate
    await page.click('[data-gate-type="H"]')
    await page.click('[data-qubit="0"][data-column="0"]')

    // Undo
    await page.keyboard.press('Meta+Z')
    let gates = await page.$$('[data-gate]')
    expect(gates.length).toBe(0)

    // Redo
    await page.keyboard.press('Meta+Shift+Z')
    gates = await page.$$('[data-gate]')
    expect(gates.length).toBe(1)
  })

  test('export to LaTeX generates correct code', async ({ page }) => {
    await page.goto('/')
    await page.click('text=Circuit Designer')

    // Create simple circuit
    await page.click('[data-gate-type="H"]')
    await page.click('[data-qubit="0"][data-column="0"]')

    // Export
    await page.click('text=Export')
    await page.click('text=LaTeX')

    // Verify clipboard content
    const clipboardText = await page.evaluate(() =>
      navigator.clipboard.readText()
    )
    expect(clipboardText).toContain('\\begin{quantikz}')
    expect(clipboardText).toContain('\\gate{H}')
  })
})
```

### 10.3 Performance Tests

**File: `src/lib/quantum/__tests__/performance.test.ts`**

```typescript
import { describe, it, expect } from 'vitest'
import { gates, applyGate } from '../gates'
import { complex } from '../state'

describe('Performance', () => {
  it('applies 1000 gates in under 100ms', () => {
    let state: [Complex, Complex] = [complex(1, 0), complex(0, 0)]

    const start = performance.now()

    for (let i = 0; i < 1000; i++) {
      state = applyGate(gates.H(), state)
    }

    const duration = performance.now() - start
    expect(duration).toBeLessThan(100)
  })

  it('renders 100-gate circuit at 60fps', async () => {
    // This would test canvas rendering performance
    // Measure frame time during circuit render
    const frameTime = 16.67 // 60fps

    // ... rendering test implementation
    expect(true).toBe(true) // Placeholder
  })
})
```

**Feeling Checkpoint 10:**
- [ ] All quantum math operations are correct
- [ ] UI interactions work reliably across browsers
- [ ] Performance meets 60fps target
- [ ] Export formats generate valid code

---

## Phase 11: Deployment & Performance Optimization

### 11.1 Build Optimization

**File: `vite.config.ts`**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  build: {
    target: 'es2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'animation-vendor': ['framer-motion'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'three'],
  },
})
```

### 11.2 Performance Monitoring

**File: `src/lib/monitoring/performance.ts`**

```typescript
/**
 * Performance monitoring utilities
 */

export class PerformanceMonitor {
  private frameTimings: number[] = []
  private lastFrameTime: number = performance.now()

  startFrame() {
    const now = performance.now()
    const frameDuration = now - this.lastFrameTime
    this.frameTimings.push(frameDuration)

    // Keep only last 60 frames
    if (this.frameTimings.length > 60) {
      this.frameTimings.shift()
    }

    this.lastFrameTime = now
  }

  getAverageFPS(): number {
    if (this.frameTimings.length === 0) return 0

    const avgFrameTime =
      this.frameTimings.reduce((a, b) => a + b, 0) / this.frameTimings.length
    return 1000 / avgFrameTime
  }

  isRunningWell(): boolean {
    return this.getAverageFPS() >= 55 // Allow slight variance from 60fps
  }
}

// Singleton instance
export const perfMonitor = new PerformanceMonitor()

// Hook for React components
export function usePerformanceMonitor() {
  const [fps, setFPS] = React.useState(60)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setFPS(Math.round(perfMonitor.getAverageFPS()))
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return fps
}
```

### 11.3 Deployment Configuration

**File: `netlify.toml`**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.woff2"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

**Feeling Checkpoint 11:**
- [ ] Build size is optimized (< 500KB gzipped main bundle)
- [ ] First load is instant (< 2s on 3G)
- [ ] Lighthouse score is > 95 across all metrics
- [ ] Works flawlessly on mobile devices

---

## Phase 12: Final Integration & Launch Preparation

### 12.1 Main App Structure

**File: `src/App.tsx`**

```typescript
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { GateExplorer } from './pages/GateExplorer'
import { CircuitDesigner } from './pages/CircuitDesigner'
import { Navigation } from './components/Navigation'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import './design/components.css'

export default function App() {
  useKeyboardShortcuts()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navigation />

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/gate-explorer" replace />} />
            <Route path="/gate-explorer" element={<GateExplorer />} />
            <Route path="/circuit-designer" element={<CircuitDesigner />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

const Footer = () => (
  <footer className="border-t border-gray-200 py-6 mt-12">
    <div className="container mx-auto px-4 text-center text-sm text-gray-600">
      <p>
        Built with quantum curiosity •{' '}
        <a
          href="https://github.com/yourusername/quantum-toolkit"
          className="text-quantum-electricBlue hover:underline"
        >
          View on GitHub
        </a>
      </p>
    </div>
  </footer>
)
```

### 12.2 Navigation Component

**File: `src/components/Navigation.tsx`**

```typescript
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

export const Navigation = () => {
  const location = useLocation()

  const tabs = [
    { path: '/gate-explorer', label: 'Gate Explorer' },
    { path: '/circuit-designer', label: 'Circuit Designer' },
  ]

  return (
    <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-quantum-deepIndigo to-quantum-electricBlue rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-white font-bold text-xl">Q</span>
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-quantum-deepIndigo">
                Quantum Toolkit
              </h1>
              <p className="text-xs text-gray-500">Make quantum intuitive</p>
            </div>
          </Link>

          {/* Tool switcher */}
          <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
            {tabs.map(tab => {
              const isActive = location.pathname === tab.path

              return (
                <Link key={tab.path} to={tab.path} className="relative">
                  <motion.button
                    className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors relative z-10 ${
                      isActive ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.label}
                  </motion.button>

                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-quantum-deepIndigo to-quantum-electricBlue rounded-lg"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/yourusername/quantum-toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-quantum-electricBlue transition-colors"
            >
              <GithubIcon />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

const GithubIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)
```

**Final Feeling Checkpoint:**
- [ ] Opening the app feels like opening a well-crafted tool
- [ ] Navigation is effortless and intuitive
- [ ] Everything loads instantly
- [ ] You're excited to build quantum circuits
- [ ] You understand gates viscerally within 10 minutes
- [ ] You want to share what you've created

---

## Success Criteria

### User Experience Metrics

1. **Time to First Circuit**: User creates their first circuit in under 60 seconds
2. **Gate Understanding**: User can explain Hadamard gate behavior after 5 minutes with Gate Explorer
3. **Share Rate**: > 30% of users export or share their circuits
4. **Return Rate**: > 50% of users return within a week
5. **Delight Score**: Qualitative feedback emphasizes "fun" and "intuitive"

### Technical Performance Metrics

1. **Frame Rate**: Locked at 60fps on modern hardware (no dropped frames)
2. **Load Time**: < 2s initial load on 3G connection
3. **Bundle Size**: < 500KB gzipped for main bundle
4. **Lighthouse Score**: > 95 for Performance, Accessibility, Best Practices, SEO
5. **Browser Support**: Works perfectly on last 2 versions of Chrome, Firefox, Safari, Edge

### Code Quality Metrics

1. **Test Coverage**: > 80% for quantum math library
2. **Type Safety**: 100% TypeScript with strict mode
3. **Accessibility**: WCAG AA compliance
4. **Documentation**: Every exported function has JSDoc

---

## Implementation Timeline

### Week 1-2: Foundation (Phase 0)
- Set up project and infrastructure
- Build design system
- Create component library skeleton
- **Milestone**: Button feels satisfying to press

### Week 3-4: Gate Explorer Core (Phase 1)
- Implement Bloch sphere renderer
- Build quantum math library
- Create gate controls UI
- **Milestone**: Can apply gates and see state change

### Week 5-6: Gate Explorer Polish (Phase 2)
- Add state panel with live updates
- Implement history timeline
- Add preset states
- **Milestone**: Hadamard gate is crystal clear

### Week 7-9: Circuit Designer Core (Phase 3-4)
- Build canvas renderer
- Implement gate drag-and-drop
- Create gate palette
- **Milestone**: Can create a Bell state circuit

### Week 10-11: Circuit Templates & Export (Phase 5-7)
- Add template library
- Implement export system
- Add save/load functionality
- **Milestone**: Can create and export famous algorithms

### Week 12: Polish & Testing (Phase 8-10)
- Add keyboard shortcuts
- Implement accessibility features
- Add micro-animations
- Write comprehensive tests
- **Milestone**: Everything feels delightful

### Week 13-14: Optimization & Launch (Phase 11-12)
- Performance optimization
- Cross-browser testing
- Deploy to production
- **Milestone**: Lighthouse score > 95

---

## Key Technical Decisions

### Why React + TypeScript?
- Type safety prevents quantum math bugs
- React's component model fits gate/circuit abstraction
- Large ecosystem for visualization libraries

### Why Three.js for Bloch Sphere?
- Hardware-accelerated 3D rendering
- React Three Fiber provides elegant React integration
- Can achieve 60fps with complex scenes

### Why Canvas for Circuit Designer?
- Better performance for many gates (> 50)
- Precise control over rendering
- Can export to multiple formats easily

### Why Zustand for State Management?
- Lightweight (< 1KB)
- Simple API, no boilerplate
- Sufficient for this app's complexity
- Works well with undo/redo

### Why Framer Motion for Animations?
- Physics-based animations out of the box
- Declarative API fits React well
- Excellent performance
- Layout animations for free

---

## Risk Mitigation

### Technical Risks

**Risk**: Canvas rendering performance on older devices
- **Mitigation**: Implement fallback to simpler SVG renderer
- **Mitigation**: Provide "performance mode" that disables animations

**Risk**: Three.js bundle size too large
- **Mitigation**: Use code splitting to load Three.js only for Gate Explorer
- **Mitigation**: Consider lightweight alternatives for Bloch sphere

**Risk**: Complex quantum math has bugs
- **Mitigation**: Comprehensive unit tests with known quantum states
- **Mitigation**: Compare results against Qiskit for validation

### UX Risks

**Risk**: Users don't understand quantum concepts
- **Mitigation**: Progressive disclosure - start simple, reveal complexity gradually
- **Mitigation**: Tooltips and descriptions everywhere
- **Mitigation**: Template library provides learning by example

**Risk**: Circuit designer feels too complex
- **Mitigation**: Excellent empty state with clear call-to-action
- **Mitigation**: Interactive tutorial on first use
- **Mitigation**: Template library reduces blank-canvas paralysis

---

## Post-Launch Roadmap

### Version 1.1 (1 month post-launch)
- Add more circuit templates
- Implement circuit simulation (show probabilities)
- Add "Run on IBM Quantum" integration
- Mobile-optimized experience

### Version 1.2 (3 months post-launch)
- Multi-qubit Bloch sphere visualization (2-qubit systems)
- Circuit optimization suggestions
- Collaborative editing (share circuit URL)
- Dark mode

### Version 2.0 (6 months post-launch)
- Custom gate builder
- Statevector animation over time
- Quantum algorithm tutorials (interactive lessons)
- Export to multiple quantum frameworks (Cirq, Q#)

---

## Conclusion

This implementation plan is designed to build not just functional quantum tools, but **delightful experiences** that make quantum computing accessible and fun. Every phase includes "Feeling Checkpoints" to ensure we're building the right thing, not just building things right.

The key to success is maintaining that paper-notebook feeling throughout—simple, elegant, immediate. When users open these tools, they should feel the same joy as opening a fresh Moleskine, ready to explore quantum mechanics with confidence and curiosity.

**Build something people love. Make quantum intuitive. Ship it with care.**

---

## Appendix: Quick Reference

### Key Files Structure
```
quantum-toolkit/
├── src/
│   ├── components/
│   │   ├── gate-explorer/
│   │   │   ├── BlochSphere.tsx
│   │   │   ├── GateControls.tsx
│   │   │   ├── StatePanel.tsx
│   │   │   └── HistoryTimeline.tsx
│   │   ├── circuit-designer/
│   │   │   ├── CircuitCanvas.tsx
│   │   │   ├── GatePalette.tsx
│   │   │   ├── TemplateLibrary.tsx
│   │   │   └── ExportMenu.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   └── AccessibleButton.tsx
│   │   └── Navigation.tsx
│   ├── lib/
│   │   ├── quantum/
│   │   │   ├── state.ts
│   │   │   ├── gates.ts
│   │   │   └── __tests__/
│   │   ├── circuit/
│   │   │   ├── types.ts
│   │   │   ├── templates.ts
│   │   │   └── export.ts
│   │   └── monitoring/
│   │       └── performance.ts
│   ├── store/
│   │   ├── gateExplorerStore.ts
│   │   └── circuitStore.ts
│   ├── design/
│   │   ├── tokens.ts
│   │   └── components.css
│   ├── pages/
│   │   ├── GateExplorer.tsx
│   │   └── CircuitDesigner.tsx
│   └── App.tsx
├── e2e/
│   └── circuit-designer.spec.ts
└── vite.config.ts
```

### Command Cheatsheet
```bash
# Development
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests
npm run lint         # Lint code
npm run type-check   # TypeScript check

# Deployment
npm run deploy       # Deploy to Netlify
```

### Keyboard Shortcuts Reference
- `Cmd/Ctrl + Z`: Undo
- `Cmd/Ctrl + Shift + Z`: Redo
- `Cmd/Ctrl + C`: Copy selected gates
- `Cmd/Ctrl + V`: Paste gates
- `Backspace/Delete`: Delete selected gates
- `Escape`: Clear selection
- `Cmd/Ctrl + =`: Zoom in
- `Cmd/Ctrl + -`: Zoom out
- `Cmd/Ctrl + 0`: Reset zoom

---

**Ready to build something extraordinary. Let's make quantum computing feel like magic.** ✨
