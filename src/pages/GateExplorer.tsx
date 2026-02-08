import { useEffect } from "react";
import { useGateExplorerStore } from "@/store/gateExplorerStore";
import { BlochSphere } from "@/components/gate-explorer/BlochSphere";
import { GateControls } from "@/components/gate-explorer/GateControls";
import { StatePanel } from "@/components/gate-explorer/StatePanel";
import { HistoryTimeline } from "@/components/gate-explorer/HistoryTimeline";
import { Button } from "@/components/ui/Button";
import { colors, borderRadius, typography, effects } from "@/design/tokens";
import { createState } from "@/lib/quantum/state";

export const GateExplorer = () => {
  const {
    currentState,
    applyGate,
    reset,
    trailEnabled,
    setTrailEnabled,
    stepBack,
    stepForward,
  } = useGateExplorerStore();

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
    const stateCreators: { [key: string]: () => any } = {
      "|0⟩": createState.zero,
      "|1⟩": createState.one,
      "|+⟩": createState.plus,
      "|-⟩": createState.minus,
      "|+i⟩": createState.plusI,
      "|-i⟩": createState.minusI,
    };

    const state = stateCreators[stateName]?.();
    if (state) {
      useGateExplorerStore.getState().setState(state);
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
                color: colors.quantum.deepIndigo,
                letterSpacing: "-0.02em",
              }}
            >
              Bloch Sphere
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content - 3 Column Fluid Layout */}
      <main className="flex-1 flex overflow-hidden gap-3 px-8 max-w-[1800px] mx-auto w-full">
        {/* Left Sidebar: State Info - 280px */}
        <aside className="w-[240px] xl:w-[280px] flex-shrink-0 flex flex-col">
          <div>
            <StatePanel state={currentState} compact />
          </div>

          <div className="fluid-divider" />

          <div>
            <h2 className="section-header">Presets</h2>
            <div className="grid grid-cols-3 gap-2">
              {[
                [
                  { name: "|0⟩", desc: "Ground" },
                  { name: "|1⟩", desc: "Excited" },
                ],
                [
                  { name: "|+⟩", desc: "X-pos" },
                  { name: "|-⟩", desc: "X-neg" },
                ],
                [
                  { name: "|+i⟩", desc: "Y-pos" },
                  { name: "|-i⟩", desc: "Y-neg" },
                ],
              ].map((column, colIndex) => (
                <div key={colIndex} className="space-y-2">
                  {column.map((preset) => (
                    <button
                      key={preset.name}
                      onClick={() => handlePresetState(preset.name)}
                      className="w-full flex flex-col items-center gap-1 p-2 rounded-lg text-center transition-all hover:scale-[1.02]"
                      style={{
                        backgroundColor: colors.surface.secondary,
                        borderRadius: borderRadius.md,
                      }}
                    >
                      <div className="min-w-0">
                        <div
                          className="font-mono font-semibold text-sm"
                          style={{ color: colors.text.primary }}
                        >
                          {preset.name}
                        </div>
                        <div
                          className="text-xs"
                          style={{ color: colors.text.muted }}
                        >
                          {preset.desc}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ))}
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

          <div className="flex-shrink-0 mt-3">
            <HistoryTimeline compact inline />
          </div>
        </section>

        {/* Right Sidebar: Gate Controls - 320px */}
        <aside className="w-[280px] xl:w-[320px] flex-shrink-0 px-4">
          <h2 className="section-header">Quantum Gates</h2>
          <GateControls onGateApply={handleGateApply} compact />
        </aside>
      </main>
    </div>
  );
};
