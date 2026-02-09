import { useGateExplorerStore } from "@/store/gateExplorerStore";
import { colors, typography } from "@/design/tokens";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import rough from "roughjs";

interface HistoryTimelineProps {
  compact?: boolean;
  inline?: boolean;
}

export const HistoryTimeline = ({ compact = false }: HistoryTimelineProps) => {
  const {
    history,
    currentHistoryIndex,
    goToHistoryIndex,
    stepBack,
    stepForward,
    clearHistory,
  } = useGateExplorerStore();

  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const backgroundCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Always show exactly 5 gates (including initial state)
  const maxGates = 5;

  // Calculate which gates to show (center around current position)
  const startIndex = Math.max(
    0,
    currentHistoryIndex - Math.floor(maxGates / 2),
  );

  // Adjust start if we're near the end
  const adjustedStart = Math.max(
    0,
    Math.min(startIndex, history.length - maxGates),
  );
  const visibleHistory = history.slice(
    adjustedStart,
    adjustedStart + Math.min(maxGates, history.length),
  );
  const visibleHistorySignature = visibleHistory
    .map((item) => item.timestamp)
    .join(",");

  // Draw rough.js boxes with deterministic seed
  useEffect(() => {
    canvasRefs.current.forEach((canvas, idx) => {
      if (!canvas) return;

      const actualIndex = adjustedStart + idx;
      const isCurrent = actualIndex === currentHistoryIndex;

      const rc = rough.canvas(canvas);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw sketchy rectangle with seed for deterministic rendering
      rc.rectangle(2, 2, canvas.width - 4, canvas.height - 4, {
        stroke: colors.text.primary,
        strokeWidth: 2,
        fill: isCurrent ? colors.highlighter.peach : "rgba(255, 255, 255, 0.9)",
        fillStyle: "solid",
        roughness: 1.2,
        bowing: 1,
        seed: actualIndex + 1000, // Deterministic seed based on position
      });
    });
  }, [
    history.length,
    currentHistoryIndex,
    adjustedStart,
    visibleHistorySignature,
  ]);

  // Draw rough.js outline around timeline
  useEffect(() => {
    const canvas = backgroundCanvasRef.current;
    if (!canvas) return;

    const rc = rough.canvas(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    rc.rectangle(4, 4, canvas.width - 8, canvas.height - 8, {
      stroke: colors.text.primary,
      strokeWidth: 2.5,
      fill: `${colors.surface.primary}60`,
      fillStyle: "solid",
      roughness: 1.0,
      bowing: 0.5,
      seed: 42,
    });
  }, [compact]);

  if (history.length === 0) {
    return null; // Don't show timeline if no history
  }

  return (
    <div
      className="relative inline-block"
      style={{
        padding: compact ? "12px 16px" : "14px 20px",
        // Subtle shadow for depth
        boxShadow:
          "0 2px 8px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
      }}
    >
      {/* Rough.js outline canvas */}
      <canvas
        ref={backgroundCanvasRef}
        className="absolute inset-0 pointer-events-none"
        width={800}
        height={compact ? 60 : 80}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
      <div
        className={
          compact
            ? "inline-flex items-center gap-2 relative z-10"
            : "inline-flex items-center gap-3 relative z-10"
        }
      >
        {/* Undo button */}
        <button
          onClick={stepBack}
          disabled={currentHistoryIndex === 0}
          className="p-2 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0 hover:bg-white/40"
          style={{
            color: colors.text.primary,
          }}
          title="Undo (←)"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 7v6h6" />
            <path d="M21 17a9 9 0 00-9-9 9 9 0 00-6 2.3L3 13" />
          </svg>
        </button>

        {/* Circuit diagram - quantum wire with gate blocks */}
        <div
          className="flex items-center gap-0 relative"
          style={{ minHeight: "44px" }}
        >
          {/* Quantum wire (horizontal line) - only as long as gates */}
          <div
            className="absolute top-1/2 h-0.5"
            style={{
              left: "18px", // Center of first gate
              right: `${(maxGates - visibleHistory.length) * 44 + 18}px`, // Center of last visible gate
              backgroundColor: colors.text.secondary,
              opacity: 0.3,
              transform: "translateY(-50%)",
              zIndex: 0,
            }}
          />

          {/* Reserve space for exactly 5 gates */}
          {Array.from({ length: maxGates }).map((_, idx) => {
            const item = visibleHistory[idx];

            if (!item) {
              // Empty slot - reserve space
              return (
                <div
                  key={`empty-${idx}`}
                  style={{ width: "36px", height: "36px", margin: "0 4px" }}
                />
              );
            }

            const actualIndex = adjustedStart + idx;
            const isCurrent = actualIndex === currentHistoryIndex;

            return (
              <div
                key={item.timestamp}
                className="flex items-center"
                style={{ margin: "0 4px" }}
              >
                {/* Gate block with rough.js canvas background */}
                <motion.button
                  onClick={() => goToHistoryIndex(actualIndex)}
                  className="relative flex items-center justify-center"
                  style={{
                    width: "36px",
                    height: "36px",
                  }}
                  whileHover={{
                    scale: 1.1,
                    transition: { duration: 0.15 },
                  }}
                  whileTap={{ scale: 0.95 }}
                  title={`${item.gateName}`}
                >
                  {/* Rough.js canvas for sketchy box */}
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[idx] = el;
                    }}
                    width={36}
                    height={36}
                    className="absolute inset-0"
                    style={{ pointerEvents: "none" }}
                  />

                  {/* Gate label */}
                  <span
                    className="relative z-10 font-handwritten text-base"
                    style={{
                      color: colors.text.primary,
                      fontWeight: isCurrent ? 700 : 600,
                    }}
                  >
                    {item.gateName}
                  </span>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Redo button */}
        <button
          onClick={stepForward}
          disabled={currentHistoryIndex === history.length - 1}
          className="p-2 rounded transition-all disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0 hover:bg-white/40"
          style={{
            color: colors.text.primary,
          }}
          title="Redo (→)"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 7v6h-6" />
            <path d="M3 17a9 9 0 019-9 9 9 0 016 2.3l3 2.7" />
          </svg>
        </button>

        {/* Reset button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={clearHistory}
          className="flex-shrink-0 hover:bg-transparent"
        >
          <span
            className="font-handwritten"
            style={{ fontSize: typography.scale.body }}
          >
            Clear
          </span>
        </Button>
      </div>
    </div>
  );
};
