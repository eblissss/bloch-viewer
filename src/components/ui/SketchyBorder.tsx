import { useEffect, useRef, useState, ReactNode } from "react";
import rough from "roughjs";
import { colors } from "@/design/tokens";

interface SketchyBorderProps {
  children: ReactNode;
  padding?: number;
  className?: string;
  backgroundColor?: string;
  borderColor?: string;
  roughness?: number;
  strokeWidth?: number;
  fill?: boolean;
}

/**
 * SketchyBorder - A container with hand-drawn borders using Rough.js
 * Creates an organic, notebook-style border around content
 */
export const SketchyBorder = ({
  children,
  padding = 16,
  className = "",
  backgroundColor = colors.surface.primary,
  borderColor = colors.text.primary,
  roughness = 0.8,
  strokeWidth = 1.5,
  fill = true,
}: SketchyBorderProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Measure container and draw sketchy border
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };

    updateDimensions();

    // Redraw on resize
    const resizeObserver = new ResizeObserver(updateDimensions);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, [children]);

  useEffect(() => {
    if (
      !canvasRef.current ||
      dimensions.width === 0 ||
      dimensions.height === 0
    ) {
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size with devicePixelRatio for crisp rendering
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    canvas.style.width = `${dimensions.width}px`;
    canvas.style.height = `${dimensions.height}px`;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    // Draw sketchy rectangle using Rough.js
    const rc = rough.canvas(canvas);
    const margin = strokeWidth * 2;

    rc.rectangle(
      margin,
      margin,
      dimensions.width - margin * 2,
      dimensions.height - margin * 2,
      {
        roughness,
        strokeWidth,
        stroke: borderColor,
        fill: fill ? backgroundColor : undefined,
        fillStyle: "solid",
        seed: 42, // Fixed seed for consistent appearance
      },
    );
  }, [dimensions, backgroundColor, borderColor, roughness, strokeWidth, fill]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{ padding: `${padding}px` }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />
      <div className="relative" style={{ zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
};
