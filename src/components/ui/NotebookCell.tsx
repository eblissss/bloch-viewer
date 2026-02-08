import { ReactNode } from "react";
import { motion } from "framer-motion";
import { colors, borderRadius, effects, typography } from "@/design/tokens";

interface NotebookCellProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  noPadding?: boolean;
  className?: string;
}

/**
 * NotebookCell - A reusable container that gives sections the "notebook cell" aesthetic
 *
 * Features:
 * - White background with subtle paper texture overlay
 * - Soft shadow for elevation
 * - Optional title header with Crimson Pro serif
 * - Smooth border radius
 * - Hover effect for subtle interactivity
 * - Inner padding unless noPadding=true
 */
export function NotebookCell({
  title,
  subtitle,
  children,
  noPadding = false,
  className = "",
}: NotebookCellProps) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundColor: colors.surface.primary,
        borderRadius: borderRadius.xl,
        boxShadow: effects.shadow.paper,
      }}
      whileHover={{
        boxShadow: effects.shadow.paperHover,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
      }}
    >
      {/* Fine paper texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: effects.paperTexture.fine,
          mixBlendMode: "multiply",
        }}
      />

      {/* Content */}
      <div className="relative">
        {/* Optional title header */}
        {title && (
          <div
            className="px-6 py-4 border-b"
            style={{
              borderColor: colors.border.primary,
            }}
          >
            <h2
              className="font-heading font-semibold"
              style={{
                fontSize: typography.scale.h2,
                color: colors.quantum.deepIndigo,
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className="mt-1"
                style={{
                  fontSize: typography.scale.small,
                  color: colors.text.secondary,
                }}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Main content */}
        <div className={noPadding ? "" : "p-6"}>{children}</div>
      </div>
    </motion.div>
  );
}
