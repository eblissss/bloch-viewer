import type { Config } from 'tailwindcss'
import { colors, borderRadius, spacing } from './src/design/tokens'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: colors.background,
        surface: colors.surface,
        text: colors.text,
        quantum: colors.quantum,
        highlighter: colors.highlighter,
        success: colors.success,
        warning: colors.warning,
        error: colors.error,
        info: colors.info,
        border: colors.border,
        hover: colors.hover,
        active: colors.active,
        focus: colors.focus,
        disabled: colors.disabled,
        gate: colors.gate,

        // Flat versions for easier Tailwind usage
        'quantum-deepIndigo': colors.quantum.deepIndigo,
        'quantum-electricBlue': colors.quantum.electricBlue,
        'quantum-purple': colors.quantum.purple,
        'quantum-hover': colors.hover,
      },
      borderRadius,
      spacing,
      fontFamily: {
        heading: "'Caveat', cursive",
        body: "'Inter', -apple-system, system-ui, sans-serif",
        mono: "'Courier Prime', 'Courier New', monospace",
        handwritten: "'Kalam', cursive",
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
        'soft': '0 4px 6px rgba(0, 0, 0, 0.05), 0 2px 4px rgba(0, 0, 0, 0.03)',
        'medium': '0 10px 15px rgba(0, 0, 0, 0.07), 0 4px 6px rgba(0, 0, 0, 0.05)',
        'strong': '0 20px 25px rgba(0, 0, 0, 0.1), 0 10px 10px rgba(0, 0, 0, 0.04)',
        'quantum': '0 0 20px rgba(79, 124, 255, 0.3), 0 0 40px rgba(79, 124, 255, 0.1)',
        'selected': '0 0 0 3px rgba(79, 124, 255, 0.2)',
      },
    },
  },
  plugins: [],
} satisfies Config
