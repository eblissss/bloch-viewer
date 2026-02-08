import { Button } from './components/ui/Button'
import { colors, spacing, effects } from './design/tokens'

function App() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundColor: colors.background,
        padding: spacing.xl
      }}
    >
      <div
        className="max-w-2xl w-full"
        style={{
          backgroundColor: colors.surface.primary,
          padding: spacing['2xl'],
          borderRadius: '1.5rem',
          boxShadow: effects.shadow.soft
        }}
      >
        <h1
          className="font-heading text-5xl mb-4"
          style={{
            color: colors.text.primary,
            fontWeight: 700,
            marginBottom: spacing.lg
          }}
        >
          Quantum Toolkit
        </h1>

        <p
          className="font-body text-lg mb-8"
          style={{
            color: colors.text.secondary,
            marginBottom: spacing.xl
          }}
        >
          A visualization tool for Bloch spheres and quantum state representation.
          Experience the beauty of quantum mechanics with elegant, physics-based animations.
        </p>

        <div
          className="flex gap-4 flex-wrap"
          style={{ gap: spacing.md }}
        >
          <Button variant="primary" size="md">
            Get Started
          </Button>
          <Button variant="secondary" size="md">
            Explore Gates
          </Button>
          <Button variant="ghost" size="md">
            Learn More
          </Button>
        </div>

        <div
          className="mt-8 p-4"
          style={{
            marginTop: spacing.xl,
            padding: spacing.md,
            backgroundColor: colors.surface.secondary,
            borderRadius: '0.75rem'
          }}
        >
          <h2
            className="font-heading text-2xl mb-2"
            style={{
              color: colors.quantum.deepIndigo,
              fontWeight: 600,
              marginBottom: spacing.sm
            }}
          >
            Phase 0: Foundation Complete
          </h2>
          <p
            className="font-body"
            style={{
              color: colors.text.secondary,
              fontSize: '0.875rem'
            }}
          >
            ✓ Design system with semantic tokens<br />
            ✓ Smooth 60fps animations with Framer Motion<br />
            ✓ Paper-like aesthetic with subtle texture<br />
            ✓ Typography system (Crimson Pro + Inter)<br />
            ✓ Component library foundation
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
