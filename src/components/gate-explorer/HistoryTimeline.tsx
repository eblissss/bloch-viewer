import { motion } from "framer-motion";
import { useGateExplorerStore } from "@/store/gateExplorerStore";
import { colors, borderRadius, effects } from "@/design/tokens";
import { Button } from "@/components/ui/Button";

interface HistoryTimelineProps {
  compact?: boolean;
  inline?: boolean;
}

export const HistoryTimeline = ({
  compact = false,
  inline = false,
}: HistoryTimelineProps) => {
  const {
    history,
    currentHistoryIndex,
    goToHistoryIndex,
    stepBack,
    stepForward,
    clearHistory,
  } = useGateExplorerStore();

  // Show fewer items in compact mode
  const visibleCount = compact ? 5 : 7;
  const startIndex = Math.max(
    0,
    currentHistoryIndex - Math.floor(visibleCount / 2),
  );
  const endIndex = Math.min(history.length, startIndex + visibleCount);
  const visibleHistory = history.slice(startIndex, endIndex);
  const hasMore = history.length > visibleCount;

  if (history.length === 0) {
    return null; // Don't show timeline if no history
  }

  return (
    <div
      className={compact ? "px-3 py-2 rounded-lg" : "px-4 py-3 rounded-lg"}
      style={{
        backgroundColor: inline
          ? "rgba(255, 255, 255, 0.5)"
          : colors.surface.secondary,
        borderRadius: borderRadius.lg,
      }}
    >
      <div
        className={
          compact ? "flex items-center gap-2" : "flex items-center gap-4"
        }
      >
        {/* Back button */}
        <button
          onClick={stepBack}
          disabled={currentHistoryIndex === 0}
          className="p-2 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            color: colors.text.primary,
            borderRadius: borderRadius.md,
            backgroundColor:
              currentHistoryIndex === 0
                ? "transparent"
                : colors.surface.primary,
          }}
          title="Step back (←)"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path
              d="M10 12L6 8l4-4"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Timeline chips */}
        <div className="flex-1 flex items-center gap-2 overflow-x-auto">
          {startIndex > 0 && hasMore && (
            <span
              className="text-xs font-mono"
              style={{ color: colors.text.muted }}
            >
              ...{startIndex} more
            </span>
          )}

          {visibleHistory.map((item, idx) => {
            const actualIndex = startIndex + idx;
            const isCurrent = actualIndex === currentHistoryIndex;
            const isPast = actualIndex < currentHistoryIndex;
            const isFuture = actualIndex > currentHistoryIndex;

            return (
              <button
                key={item.timestamp}
                onClick={() => goToHistoryIndex(actualIndex)}
                className="px-4 py-2 rounded-lg font-mono text-base transition-all whitespace-nowrap active:scale-95 hover:scale-98"
                style={{
                  backgroundColor: isCurrent
                    ? colors.quantum.electricBlue
                    : isPast
                      ? colors.surface.tertiary
                      : "rgba(255, 255, 255, 0.5)",
                  color: isCurrent ? colors.text.inverse : colors.text.primary,
                  borderRadius: borderRadius.md,
                  opacity: isFuture ? 0.5 : 1,
                  borderColor: colors.text.primary,
                }}
              >
                {item.gateName}
              </button>
            );
          })}

          {endIndex < history.length && hasMore && (
            <span
              className="text-xs font-mono"
              style={{ color: colors.text.muted }}
            >
              +{history.length - endIndex} more
            </span>
          )}
        </div>

        {/* Forward button */}
        <button
          onClick={stepForward}
          disabled={currentHistoryIndex === history.length - 1}
          className="p-2 rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            color: colors.text.primary,
            borderRadius: borderRadius.md,
            backgroundColor:
              currentHistoryIndex === history.length - 1
                ? "transparent"
                : colors.surface.primary,
          }}
          title="Step forward (→)"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path
              d="M6 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Reset button */}
        <Button variant="ghost" size="sm" onClick={clearHistory}>
          Reset
        </Button>
      </div>

      {/* Keyboard hint - hidden in compact mode */}
      {!compact && (
        <div
          className="mt-2 text-xs text-center"
          style={{ color: colors.text.muted }}
        >
          Use ← → arrow keys to navigate
        </div>
      )}
    </div>
  );
};
