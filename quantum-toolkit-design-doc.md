# Quantum Toolkit Design Document

## Vision

Two complementary tools that make quantum computing concepts tangible and circuit design effortless. The experience should feel like opening a well-worn notebook where quantum mechanics becomes intuitive—familiar paper textures meet subtle hints of the quantum realm. Every interaction should be immediate, satisfying, and leave users feeling capable.

---

## Design Philosophy

### Visual Language
**Paper-Like Foundation**: Soft off-white backgrounds (#FAFAF8), subtle texture overlays, gentle shadows that suggest depth without heaviness. The interface feels physical—like quality paper stock.

**Quantum Accents**: Deep indigo (#2D3561) and electric blue (#4F7CFF) for interactive elements. Subtle iridescent gradients on hover states. Occasional shimmer effects on important interactions (very subtle—think pearl finish, not disco ball).

**Typography**: Clean serif for headings (suggesting notebook elegance), crisp sans-serif for UI elements. Comfortable reading sizes, generous spacing.

**Motion**: Physics-based animations. Things should feel like they have gentle weight and momentum. Gates sliding into place, states rotating on the Bloch sphere—all smooth, never jarring. 60fps or nothing.

### Interaction Principles
- **Zero friction**: Common actions require minimal clicks
- **Forgiveness**: Generous undo/redo, autosave, nothing is destructive
- **Feedback**: Every action has satisfying visual/audio confirmation (optional subtle sounds)
- **Progressive disclosure**: Advanced features available but not overwhelming
- **Keyboard-first for power users**: Every action has a shortcut

---

## Tool 1: Quantum Circuit Designer

### Core Experience
Opening the designer should feel like laying out a fresh piece of graph paper. You're sketching quantum circuits, not wrestling with software.

### Key Feelings We're Chasing
- **Flow state**: Gates glide from palette to canvas with perfect snapping
- **Confidence**: Clear visual feedback makes you certain of what you're building
- **Craftsmanship**: The circuits you create look publication-ready immediately
- **Discovery**: Template library inspires, you can peek inside famous algorithms

### Essential Features

**Canvas**
- Infinite horizontal scroll (circuits can be arbitrarily wide)
- Qubit wires as thin, elegant lines with subtle grid markers
- Automatic wire labeling (q₀, q₁, ...) with option to rename
- Add/remove wires effortlessly (+ button at bottom, elegant fade in/out)
- Zoom (pinch gesture, Cmd+/-, or slider) maintains clarity at any scale

**Gate Palette**
- Floating sidebar (collapsible) organized by tabs: Common, Rotations, Multi-Qubit, Measurements, Custom
- Visual gate symbols match standard textbook conventions
- Hover shows gate name + quick description
- Drag OR click-gate-then-click-wire for placement (user preference)
- Recently used section at top

**Interaction Magic**
- Gates snap to grid positions with subtle magnetic feel
- Multi-qubit gates: After placing first gate, other qubits highlight as valid targets; click to complete
- Control/target connections draw as smooth curves, never overlapping gates
- Select multiple gates: drag rectangle or Shift+click, then move as group
- Copy/paste preserves relative positions
- Delete: select and press Backspace, or drag to a "trash" zone that appears
- Undo/redo unlimited (Cmd+Z/Cmd+Shift+Z), with ghost preview of what will change

**Circuit Intelligence**
- Optional "alignment guides" that appear when dragging (helps line up gates across wires)
- Barrier tool for visual separation of circuit sections
- Automatic spacing optimization (tightens/loosens spacing for readability)
- Collision detection: can't place overlapping gates accidentally

**Templates & Library**
- Dropdown or modal with famous circuits: Deutsch-Jozsa, Grover (2-qubit), Bell state, QFT, Quantum teleportation
- Preview thumbnails, click to load onto canvas (or insert at cursor)
- "Start from template" vs "Insert template" options

**Export**
- One-click export menu: SVG, PNG (with DPI options), PDF, LaTeX (quantikz code)
- Copy to clipboard options for quick pasting
- Download naming: auto-suggests "circuit_YYYY-MM-DD.svg"

**Save/Load**
- Autosave to browser localStorage every 30 seconds (indicator shows "Saved")
- Manual save: exports JSON file with full circuit description
- Drag-and-drop JSON file onto canvas to load
- "New circuit" asks to save if unsaved changes exist

**Polish Details**
- Gate placement creates subtle ripple effect on wire
- Selected gates have soft glow outline
- Cursor changes contextually (crosshair on canvas, grab hand on gates)
- Tooltips appear after 500ms hover (not instant, not too slow)
- Empty canvas shows elegant prompt: "Drag a gate or choose a template to begin"

---

## Tool 2: Quantum Gate Explorer

### Core Experience
A playground for building quantum intuition. You should be able to quickly experiment with gates, see immediate results, and understand the math without it feeling like homework.

### Key Feelings We're Chasing
- **Playfulness**: Clicking gates and watching the state dance is genuinely fun
- **Clarity**: Complex quantum states become visually obvious
- **Aha moments**: Animations reveal why gates work the way they do
- **Mastery**: After 10 minutes, you understand single-qubit gates viscerally

### Essential Features

**Main View: Bloch Sphere Visualizer**

**3D Rendering**
- Large central Bloch sphere (high-quality Three.js rendering)
- X/Y/Z axes clearly labeled with subtle color coding (red/green/blue convention)
- State point rendered as glowing orb with trailing path showing recent history
- Smooth camera orbit controls (drag to rotate, scroll to zoom)
- Optional: hemisphere grid lines for reference

**Mode Selector**
- Toggle: "1 Qubit" | "2 Qubits"
- 1-qubit: Single large sphere
- 2-qubits: Two spheres side-by-side, showing individual qubit states (no entanglement visualization—keep it simple)

**Gate Controls**
- Clean button grid below sphere(s): Pauli gates (X, Y, Z), Hadamard, Phase gates (S, T), Identity
- For 2-qubit mode: CNOT, SWAP (target qubit selection appears after clicking)
- Rotation gates (Rx, Ry, Rz) have sliders for angle (0 to 2π), with common angles marked (π/2, π, etc.)
- Each button click: gate applies instantly, sphere point animates smoothly to new position
- Gates show their symbol and name on hover

**State Display Panel**
- Collapsible sidebar showing:
  - **Statevector**: |ψ⟩ = α|0⟩ + β|1⟩ with actual values
  - **Bloch coordinates**: (θ, φ) or (x, y, z)
  - **Density matrix** (optional toggle for advanced users)
  - **Probabilities**: P(|0⟩) and P(|1⟩) as progress bars
- Numbers update in real-time with smooth transitions

**Presets**
- Quick buttons for common states: |0⟩, |1⟩, |+⟩, |−⟩, |i⟩ (right), |−i⟩ (left)
- For 2-qubit mode: Bell states (Φ⁺, Φ⁻, Ψ⁺, Ψ⁻)
- Clicking preset animates smoothly from current state to target state

**History & Controls**
- Timeline at bottom showing sequence of applied gates (chips with gate symbols)
- Click any gate in history to see that state (scrubbing through time)
- Back/Forward arrows step through history
- "Reset to |0⟩" button
- "Clear history" option

**Interaction Magic**
- Gate buttons have satisfying press animation
- Sphere rotation uses momentum physics (flick and it keeps spinning, gradually slows)
- Angle sliders show live preview (sphere point follows slider, commits on release)
- Path trail fades out after ~5 seconds, keeping sphere uncluttered
- Optional: "Orbit mode" auto-rotates camera slowly for presentation/screenshare

---

**Secondary View: Gate Reference Library**

**Layout**
- Accessible via tab or sidebar toggle (doesn't obscure Bloch sphere view)
- Grid of gate cards: Symbol, name, category tag

**Gate Detail View**
- Click any gate to expand modal/panel:
  - **Visual**: Circuit symbol (standardized)
  - **Matrix**: 2×2 matrix with clean typesetting
  - **Bloch Action**: Small animated Bloch sphere showing typical effect (e.g., X flips over X-axis)
  - **Description**: Plain language explanation ("Hadamard creates superposition...")
  - **Properties**: Tags like "Clifford", "Hermitian", "Rotation", "Period = X"
  - **Decompositions**: Show equivalences (H = Ry(π/2)·Z, etc.)
  - **Code Snippets**: Quick examples in Qiskit, Cirq (syntax highlighted)
  - "Try it" button: applies gate to current state in main visualizer

**Search & Filter**
- Search bar finds gates by name or property
- Filter by category: All, Pauli, Clifford, Phase, Rotation, Multi-Qubit
- Alphabetical or by common usage sorting

---

## Shared Design Elements

### Navigation
- Simple header: Logo/title on left, tool switcher in center (Circuit Designer | Gate Explorer), minimal
- Footer: Links to GitHub, documentation, about

### Color System
- **Base**: Off-white (#FAFAF8), warm gray text (#2B2B2B)
- **Primary**: Deep indigo (#2D3561) for important actions
- **Accent**: Electric blue (#4F7CFF) for interactive elements, hover states
- **Quantum shimmer**: Subtle gradient overlays (indigo→blue→violet) on hover, very low opacity
- **Success**: Soft green for confirmations
- **Warning**: Amber for destructive actions

### Micro-Animations
- Button press: slight scale down, shadow reduction (feels tactile)
- Gate placement: soft bounce, ripple effect
- State transitions: ease-in-out-cubic, 300-500ms duration
- Loading states: elegant spinner, never jarring

### Responsive Design
- Desktop-first but fully functional on tablets (touch-friendly hit areas)
- Circuit designer: palette becomes bottom drawer on mobile
- Gate explorer: sphere view remains central, controls adapt to smaller screens

### Performance
- Circuit renderer uses canvas with layer compositing for smooth panning/zooming
- Bloch sphere locked at 60fps, uses requestAnimationFrame
- Lazy loading for template previews
- Debounced autosave (doesn't block UI)

### Accessibility
- Keyboard navigation throughout (Tab order logical)
- Focus indicators clear but elegant
- ARIA labels on all interactive elements
- Color contrast meets WCAG AA
- Respect prefers-reduced-motion for users who need it

---

## Technical Stack (Brief)

- **Framework**: React (hooks, concurrent features)
- **Styling**: Tailwind CSS + custom component library for shared elements
- **3D**: Three.js + React Three Fiber for Bloch sphere
- **Circuit Canvas**: HTML5 Canvas or SVG (depending on performance testing)
- **State Management**: Zustand (lightweight, sufficient for these tools)
- **Math**: Math.js or custom linear algebra utilities (2×2 matrices only)
- **Export**: html2canvas for PNG, jsPDF for PDF, template strings for LaTeX
- **Deployment**: Static hosting (Vercel/Netlify), no backend needed

---

## Success Metrics (How We Know It's Working)

Users should:
- Create their first circuit in under 60 seconds
- Understand Hadamard gate within 5 minutes of playing with Gate Explorer
- Feel excited to share their creations
- Return because it's the easiest tool, not just the only tool
- Leave feeling more confident about quantum computing

The tools should feel less like "software" and more like "thinking aids"—transparent, immediate, delightful.
