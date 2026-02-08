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
