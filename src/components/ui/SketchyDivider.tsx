import { useEffect, useRef } from "react";
import rough from "roughjs";
import { colors } from "@/design/tokens";

interface SketchyDividerProps {
  /** Orientation of the divider */
  orientation?: "horizontal" | "vertical";
  /** Color of the pencil stroke */
  color?: string;
  /** Roughness of the line (0-5, default 1.2) */
  roughness?: number;
  /** Stroke width in pixels */
  strokeWidth?: number;
  /** Length in pixels (for vertical) or width (for horizontal) */
  length?: number;
  /** Margin around the divider */
  margin?: string;
  /** Additional className */
  className?: string;
}

/**
 * SketchyDivider - A hand-drawn divider line that looks like a pencil stroke
 * Uses Rough.js to create organic, notebook-style dividers
 */
export const SketchyDivider = ({
  orientation = "horizontal",
  color = colors.text.secondary,
  roughness = 1.2,
  strokeWidth = 1,
  length,
  margin = "1rem 0",
  className = "",
}: SketchyDividerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isHorizontal = orientation === "horizontal";

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Get actual dimensions
    const rect = canvas.getBoundingClientRect();
    const width = isHorizontal ? rect.width : length || 2;
    const height = isHorizontal ? length || 2 : rect.height;

    // Set canvas size with devicePixelRatio for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw sketchy line using Rough.js
    const rc = rough.canvas(canvas);

    if (isHorizontal) {
      // Horizontal line with some margin
      const y = height / 2;
      const marginX = 10;
      rc.line(marginX, y, width - marginX, y, {
        roughness,
        strokeWidth,
        stroke: color,
        seed: 123, // Fixed seed for consistent appearance
      });
    } else {
      // Vertical line
      const x = width / 2;
      const marginY = 10;
      rc.line(x, marginY, x, height - marginY, {
        roughness,
        strokeWidth,
        stroke: color,
        seed: 123,
      });
    }
  }, [orientation, color, roughness, strokeWidth, length, isHorizontal]);

  const style: React.CSSProperties = {
    margin,
    width: isHorizontal ? "100%" : `${strokeWidth * 3}px`,
    height: isHorizontal ? `${strokeWidth * 3}px` : "100%",
    minHeight: isHorizontal ? `${strokeWidth * 3}px` : undefined,
    minWidth: isHorizontal ? undefined : `${strokeWidth * 3}px`,
  };

  return (
    <canvas ref={canvasRef} className={`block ${className}`} style={style} />
  );
};
