export const colors = {
  // Base - Warm paper-like foundation
  background: "#FAF9F6", // Warmer off-white
  surface: {
    primary: "#FFFFFE", // True white with warmth
    secondary: "#F7F6F2", // Warm light gray
    tertiary: "#EEEDEA", // Warm medium gray
  },

  text: {
    primary: "#1E3A8A", // Navy blue (ballpoint pen ink)
    secondary: "#475569", // Slate gray (lighter ink)
    muted: "#94A3B8", // Light slate
    inverse: "#FFFFFF",
  },

  // Highlighter colors - for active states and emphasis
  highlighter: {
    pink: "#FBCFE8", // Pink highlighter
    orange: "#FED7AA", // Orange highlighter
    green: "#BBF7D0", // Green highlighter
    blue: "#BFDBFE", // Blue highlighter
    peach: "#FECACA", // Peach/salmon highlighter
  },

  // Quantum accents - our brand identity (keep for non-highlighted elements)
  quantum: {
    deepIndigo: "#2D3561",
    electricBlue: "#4F7CFF",
    purple: "#8B5CF6",
    shimmer: "linear-gradient(135deg, #2D3561 0%, #4F7CFF 50%, #7B5FFF 100%)",
  },

  // Semantic states
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",

  // Borders & dividers - warmer tones
  border: {
    primary: "#E8E6E0", // Warmer, more paper-like
    secondary: "#D4D2CC", // Subtle warmth
    focus: "#BFDBFE", // Blue highlighter for focus
    subtle: "rgba(30, 58, 138, 0.08)", // Navy with transparency
  },

  // Interactive states - using highlighter colors
  hover: "rgba(191, 219, 254, 0.3)", // Blue highlighter, subtle
  active: "rgba(191, 219, 254, 0.6)", // Blue highlighter, medium
  focus: "rgba(191, 219, 254, 0.8)", // Blue highlighter, strong
  disabled: "rgba(107, 107, 107, 0.3)",

  // Component-specific semantic colors
  gate: {
    hadamard: "#4F7CFF",
    pauliX: "#EF4444",
    pauliY: "#F59E0B",
    pauliZ: "#10B981",
    phase: "#8B5CF6",
    tGate: "#EC4899",
    measurement: "#6B7280",
  },
};

export const borderRadius = {
  none: "0",
  sm: "0.25rem", // 4px
  md: "0.5rem", // 8px
  lg: "0.75rem", // 12px
  xl: "1rem", // 16px
  "2xl": "1.5rem", // 24px
  full: "9999px",
};

export const typography = {
  heading: {
    fontFamily: "'Caveat', cursive", // Hand-drawn for headers (lab notebook style)
    weights: {
      regular: 400,
      bold: 700,
    },
  },
  body: {
    fontFamily: "'Inter', -apple-system, system-ui, sans-serif", // Crisp sans-serif for UI
    weights: {
      regular: 400,
      medium: 500,
      semibold: 600,
    },
  },
  mono: {
    fontFamily: "'Courier Prime', 'Courier New', monospace", // Typewriter for data/numbers
  },
  handwritten: {
    fontFamily: "'Kalam', cursive", // Hand-drawn for 3D labels and annotations
    weights: {
      regular: 400,
      bold: 700,
    },
  },

  // Type scale for clear hierarchy
  scale: {
    display: "2.5rem", // 40px - Main page title
    h1: "2rem", // 32px - Section headers
    h2: "1.5rem", // 24px - Cell titles
    h3: "1.125rem", // 18px - Subsection titles
    body: "1rem", // 16px - Body text
    small: "0.875rem", // 14px - Secondary text
    tiny: "0.75rem", // 12px - Captions, labels
  },
};

export const spacing = {
  xs: "0.25rem", // 4px
  sm: "0.5rem", // 8px
  md: "1rem", // 16px
  lg: "1.5rem", // 24px
  xl: "2rem", // 32px
  "2xl": "3rem", // 48px
  "3xl": "4rem", // 64px
};

export const animation = {
  // Physics-based timing functions
  easing: {
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    smooth: "cubic-bezier(0.4, 0.0, 0.2, 1)",
    gentle: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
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
};

export const effects = {
  // Warmer, softer shadows for paper-like depth
  shadow: {
    subtle:
      "0 1px 3px rgba(45, 53, 97, 0.04), 0 1px 2px rgba(45, 53, 97, 0.03)",
    soft: "0 4px 12px rgba(45, 53, 97, 0.06), 0 2px 6px rgba(45, 53, 97, 0.04)",
    medium:
      "0 8px 24px rgba(45, 53, 97, 0.08), 0 4px 12px rgba(45, 53, 97, 0.05)",
    strong:
      "0 16px 48px rgba(45, 53, 97, 0.12), 0 8px 24px rgba(45, 53, 97, 0.08)",

    // Layered paper shadows with subtle inset highlight
    paper:
      "0 2px 8px rgba(45, 53, 97, 0.04), 0 8px 24px rgba(45, 53, 97, 0.03), 0 1px 0px rgba(255, 255, 255, 0.5) inset",
    paperHover:
      "0 4px 16px rgba(45, 53, 97, 0.06), 0 12px 32px rgba(45, 53, 97, 0.04), 0 1px 0px rgba(255, 255, 255, 0.6) inset",
  },

  glow: {
    quantum:
      "0 0 20px rgba(79, 124, 255, 0.3), 0 0 40px rgba(79, 124, 255, 0.1)",
    selected: "0 0 0 3px rgba(79, 124, 255, 0.2)",
  },

  // Paper texture variants for different surfaces
  paperTexture: {
    // Coarse texture for backgrounds
    coarse: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E")`,

    // Fine texture for cards and surfaces
    fine: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.025'/%3E%3C/svg%3E")`,

    // Very subtle for hover states
    subtle: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='2' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.015'/%3E%3C/svg%3E")`,
  },
};
