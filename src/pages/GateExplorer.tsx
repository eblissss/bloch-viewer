import { useEffect } from "react";
import { useGateExplorerStore } from "@/store/gateExplorerStore";
import { BlochSphere } from "@/components/gate-explorer/BlochSphere";
import { GateControls } from "@/components/gate-explorer/GateControls";
import { StatePanel } from "@/components/gate-explorer/StatePanel";
import { HistoryTimeline } from "@/components/gate-explorer/HistoryTimeline";
import { SketchyBorder } from "@/components/ui/SketchyBorder";
import { colors, typography, effects } from "@/design/tokens";
import { createState } from "@/lib/quantum/state";
import type { QuantumState } from "@/lib/quantum/state";
import { motion } from "framer-motion";

export const GateExplorer = () => {
  const { currentState, applyGate, trailEnabled, stepBack, stepForward } =
    useGateExplorerStore();

  // Keyboard shortcuts for history navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Arrow keys for history navigation
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepBack();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepForward();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stepBack, stepForward]);

  const handleGateApply = (gateId: string, theta?: number) => {
    applyGate(gateId, theta);
  };

  const handlePresetState = (stateName: string) => {
    const stateCreators: Record<string, () => QuantumState> = {
      "|0⟩": createState.zero,
      "|1⟩": createState.one,
      "|+⟩": createState.plus,
      "|-⟩": createState.minus,
      "|+i⟩": createState.plusI,
      "|-i⟩": createState.minusI,
    };

    const state = stateCreators[stateName]?.();
    if (state) {
      useGateExplorerStore.getState().setState(state, stateName);
    }
  };

  return (
    <div
      className="h-screen flex flex-col overflow-hidden notebook-page"
      style={{ backgroundColor: colors.background }}
    >
      {/* Header - Fixed 80px */}
      <header className="h-20 flex-shrink-0 px-8">
        <div className="h-full max-w-[1800px] mx-auto flex items-center justify-between">
          <div>
            <h1
              className="font-heading font-bold"
              style={{
                fontSize: typography.scale.h1,
                color: colors.text.primary,
                letterSpacing: "-0.02em",
              }}
            >
              Bloch Sphere
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content - 3 Column Fluid Layout */}
      <main className="flex-1 flex overflow-hidden px-8 max-w-[1800px] mx-auto w-full">
        {/* Left Sidebar: State Info - 280px */}
        <aside className="w-[240px] xl:w-[280px] flex-shrink-0 flex h-full flex-col justify-between">
          <div>
            <StatePanel state={currentState} compact />
          </div>

          <div className="flex flex-col gap-4 pt-4 pb-2">
            {/* Preset States Section */}
            <div className="space-y-3">
              {/* Marker header */}
              <div className="relative inline-block">
                {/* Highlighter background */}
                <div
                  className="absolute inset-0 -inset-x-2 -inset-y-0.5"
                  style={{
                    backgroundColor: colors.highlighter.peach,
                    opacity: 0.5,
                    transform: "skewX(-2deg)",
                    borderRadius: "2px",
                  }}
                />
                {/* Text */}
                <h3
                  className="font-handwritten font-bold relative"
                  style={{
                    fontSize: typography.scale.h3,
                    color: colors.text.primary,
                    letterSpacing: "0.02em",
                  }}
                >
                  Preset States
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: "|0⟩", desc: "Ground" },
                  { name: "|1⟩", desc: "Excited" },
                  { name: "|+⟩", desc: "X-pos" },
                  { name: "|-⟩", desc: "X-neg" },
                  { name: "|+i⟩", desc: "Y-pos" },
                  { name: "|-i⟩", desc: "Y-neg" },
                ].map((preset) => (
                  <SketchyBorder
                    key={preset.name}
                    padding={0}
                    backgroundColor={`${colors.surface.primary}60`}
                    borderColor={colors.text.primary}
                    roughness={1.5}
                    strokeWidth={1.5}
                    className="relative"
                  >
                    <motion.button
                      onClick={() => handlePresetState(preset.name)}
                      className="w-full flex flex-col items-center gap-1 p-2 text-center"
                      style={{
                        minHeight: "60px",
                        backgroundImage: effects.paperTexture.fine,
                        backgroundBlendMode: "multiply",
                      }}
                      whileHover={{
                        scale: 1.05,
                        y: -2,
                        transition: {
                          type: "spring",
                          stiffness: 400,
                          damping: 15,
                        },
                      }}
                      whileTap={{
                        scale: 0.95,
                        y: 0,
                        transition: { duration: 0.1 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                      }}
                    >
                      <div
                        className="font-handwritten font-bold text-base"
                        style={{
                          color: colors.text.primary,
                          transform: "rotate(-1deg)",
                        }}
                      >
                        {preset.name}
                      </div>
                      <div
                        className="text-xs font-handwritten"
                        style={{
                          color: colors.text.secondary,
                          transform: "rotate(1deg)",
                        }}
                      >
                        {preset.desc}
                      </div>
                    </motion.button>
                  </SketchyBorder>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Center: Bloch Visualization - Flexible */}
        <section className="flex-1 flex flex-col min-w-[500px]">
          <div className="flex-1 min-h-0 relative">
            <BlochSphere
              stateVector={currentState.bloch || { x: 0, y: 0, z: 1 }}
              trailEnabled={trailEnabled}
            />
          </div>

          <div className="flex flex-shrink-0 mt-6 justify-center">
            <HistoryTimeline compact />
          </div>
        </section>

        {/* Right Sidebar: Gate Controls - 320px */}
        <aside className="w-[280px] xl:w-[320px] flex-shrink-0 px-4 overflow-y-auto">
          <GateControls onGateApply={handleGateApply} />
        </aside>
      </main>
    </div>
  );
};
