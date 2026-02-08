import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { gateLibrary, GateInfo } from "@/lib/quantum/gates";
import { Button } from "@/components/ui/Button";
import { colors, borderRadius, effects } from "@/design/tokens";

interface GateControlsProps {
  onGateApply: (gateId: string, theta?: number) => void;
  compact?: boolean;
  fluid?: boolean;
}

// Category metadata with icons and descriptions
const categoryMeta = {
  all: { icon: "⊞", label: "All Gates", desc: "View all gates" },
  pauli: { icon: "σ", label: "Pauli", desc: "X, Y, Z rotations" },
  clifford: { icon: "H", label: "Clifford", desc: "Hadamard & basis" },
  phase: { icon: "φ", label: "Phase", desc: "S, T, phase shifts" },
  rotation: { icon: "R", label: "Rotation", desc: "Parametric gates" },
};

export const GateControls = ({
  onGateApply,
  compact = false,
}: GateControlsProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedRotationGate, setSelectedRotationGate] = useState<
    string | null
  >(null);
  const [rotationAngles, setRotationAngles] = useState<{
    [key: string]: number;
  }>({
    Rx: Math.PI / 2,
    Ry: Math.PI / 2,
    Rz: Math.PI / 2,
  });

  const categories = ["all", "pauli", "clifford", "phase", "rotation"] as const;

  const filteredGates =
    selectedCategory === "all"
      ? gateLibrary.filter((g) => !g.isParameterized)
      : gateLibrary.filter(
          (g) => !g.isParameterized && g.category === selectedCategory,
        );

  const rotationGates = gateLibrary.filter((g) => g.isParameterized);
  const showRotationGates = selectedCategory === "rotation";

  const spacing = compact ? "gap-3" : "gap-6";
  const gridCols = compact ? "grid-cols-3 xl:grid-cols-4" : "grid-cols-6";

  return (
    <div className={`flex flex-col ${spacing}`}>
      {/* Enhanced Category tabs with icons */}
      <div
        className="rounded-xl p-1 flex gap-1 flex-wrap"
        style={{
          backgroundColor: colors.surface.secondary,
        }}
      >
        {categories.map((cat) => {
          const meta = categoryMeta[cat];
          const isSelected = selectedCategory === cat;

          return (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="relative px-4 py-2.5 font-medium text-sm rounded-lg transition-all flex items-center gap-2 min-w-0"
              style={{
                backgroundColor: isSelected
                  ? colors.surface.primary
                  : "transparent",
                color: isSelected ? colors.text.primary : colors.text.secondary,
                borderRadius: borderRadius.lg,
                boxShadow: isSelected ? effects.shadow.subtle : "none",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <span className="text-base flex-shrink-0">{meta.icon}</span>
              <span className="flex-shrink-0">{meta.label}</span>

              {/* Active indicator */}
              {isSelected && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-lg"
                  style={{
                    border: `2px solid ${colors.quantum.electricBlue}`,
                    borderRadius: borderRadius.lg,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Gate buttons grid - includes rotation gates when rotation tab selected */}
      <div className={`grid ${gridCols} gap-3`}>
        {filteredGates.map((gate) => (
          <GateButton
            key={gate.id}
            gate={gate}
            onApply={() => onGateApply(gate.id)}
            compact={compact}
          />
        ))}

        {/* Rotation gates appear in the same grid when rotation tab is selected */}
        {showRotationGates &&
          rotationGates.map((gate) => (
            <motion.button
              key={gate.id}
              onClick={() =>
                setSelectedRotationGate(
                  selectedRotationGate === gate.id ? null : gate.id,
                )
              }
              className="relative flex flex-col items-center justify-center gap-1.5 p-4 rounded-lg"
              style={{
                backgroundColor:
                  selectedRotationGate === gate.id
                    ? colors.quantum.deepIndigo
                    : colors.surface.secondary,
                borderRadius: borderRadius.lg,
                minHeight: compact ? "72px" : "88px",
              }}
              whileHover={{
                scale: 1.02,
                backgroundColor:
                  selectedRotationGate === gate.id
                    ? colors.quantum.deepIndigo
                    : colors.surface.primary,
                boxShadow: effects.shadow.soft,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {/* Symbol */}
              <span
                className="text-lg font-bold font-mono"
                style={{
                  color:
                    selectedRotationGate === gate.id
                      ? colors.text.inverse
                      : colors.quantum.deepIndigo,
                }}
              >
                {gate.symbol}
              </span>

              {/* Shortened name - just the axis */}
              <span
                className="text-xs font-medium"
                style={{
                  color:
                    selectedRotationGate === gate.id
                      ? colors.text.inverse
                      : colors.text.secondary,
                }}
              >
                {gate.id === "Rx"
                  ? "X-axis"
                  : gate.id === "Ry"
                    ? "Y-axis"
                    : "Z-axis"}
              </span>

              {/* Selection indicator */}
              {selectedRotationGate === gate.id && (
                <motion.div
                  layoutId="selectedRotation"
                  className="absolute inset-0 rounded-lg"
                  style={{
                    border: `2px solid ${colors.quantum.electricBlue}`,
                    borderRadius: borderRadius.lg,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
      </div>

      {/* Progressive disclosure - rotation controls appear only when gate selected */}
      <AnimatePresence>
        {showRotationGates &&
          selectedRotationGate &&
          rotationGates.find((g) => g.id === selectedRotationGate) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <RotationGateControl
                angle={rotationAngles[selectedRotationGate]}
                onAngleChange={(angle) =>
                  setRotationAngles((prev) => ({
                    ...prev,
                    [selectedRotationGate]: angle,
                  }))
                }
                onApply={() => {
                  onGateApply(
                    selectedRotationGate,
                    rotationAngles[selectedRotationGate],
                  );
                  setSelectedRotationGate(null);
                }}
              />
            </motion.div>
          )}
      </AnimatePresence>
    </div>
  );
};

interface GateButtonProps {
  gate: GateInfo;
  onApply: () => void;
  compact?: boolean;
}

const GateButton = ({ gate, onApply, compact = false }: GateButtonProps) => {
  return (
    <motion.button
      className="group relative flex flex-col items-center justify-center gap-1.5 p-4 rounded-lg"
      style={{
        backgroundColor: colors.surface.secondary,
        borderRadius: borderRadius.lg,
        minHeight: compact ? "72px" : "88px",
      }}
      onClick={onApply}
      whileHover={{
        scale: 1.02,
        backgroundColor: colors.surface.primary,
        boxShadow: effects.shadow.soft,
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      {/* Symbol */}
      <span
        className="text-3xl font-bold font-mono"
        style={{ color: colors.quantum.deepIndigo }}
      >
        {gate.symbol}
      </span>

      {/* Name */}
      <span
        className="text-xs font-medium"
        style={{ color: colors.text.secondary }}
      >
        {gate.name}
      </span>

      {/* Tooltip */}
      <div
        className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10"
        style={{
          backgroundColor: colors.text.primary,
          color: colors.text.inverse,
          borderRadius: borderRadius.md,
          boxShadow: effects.shadow.medium,
        }}
      >
        <div className="text-xs font-semibold">{gate.name}</div>
        <div className="text-[10px] opacity-80 mt-0.5">{gate.description}</div>
      </div>
    </motion.button>
  );
};

interface RotationGateControlProps {
  angle: number;
  onAngleChange: (angle: number) => void;
  onApply: () => void;
}

const RotationGateControl = ({
  angle,
  onAngleChange,
  onApply,
}: RotationGateControlProps) => {
  const formatAngle = (rad: number) => {
    const piMultiple = rad / Math.PI;
    if (piMultiple === 0) return "0";
    if (piMultiple === 1) return "π";
    if (piMultiple === 2) return "2π";
    if (Math.abs(piMultiple - 0.25) < 0.01) return "π/4";
    if (Math.abs(piMultiple - 0.5) < 0.01) return "π/2";
    if (Math.abs(piMultiple - 0.75) < 0.01) return "3π/4";
    if (Math.abs(piMultiple - 1.5) < 0.01) return "3π/2";
    return `${piMultiple.toFixed(2)}π`;
  };

  return (
    <div
      className="p-4 rounded-lg space-y-3"
      style={{
        backgroundColor: colors.surface.secondary,
        borderRadius: borderRadius.lg,
      }}
    >
      {/* Angle slider with value display */}
      <div className="flex items-center gap-3">
        <span
          className="text-sm font-medium"
          style={{ color: colors.text.secondary }}
        >
          Angle:
        </span>
        <input
          type="range"
          min="0"
          max={2 * Math.PI}
          step={Math.PI / 32}
          value={angle}
          onChange={(e) => onAngleChange(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: colors.quantum.electricBlue }}
        />
        <span
          className="text-sm font-mono font-semibold min-w-[4rem] text-right"
          style={{ color: colors.text.primary }}
        >
          {formatAngle(angle)}
        </span>
      </div>

      {/* Quick presets and apply */}
      <div className="flex gap-2">
        {[Math.PI / 4, Math.PI / 2, Math.PI].map((presetAngle) => (
          <button
            key={presetAngle}
            onClick={() => onAngleChange(presetAngle)}
            className="px-3 py-1.5 text-xs font-mono rounded transition-colors"
            style={{
              borderRadius: borderRadius.sm,
              backgroundColor:
                Math.abs(angle - presetAngle) < 0.01
                  ? colors.quantum.deepIndigo
                  : colors.surface.tertiary,
              color:
                Math.abs(angle - presetAngle) < 0.01
                  ? colors.text.inverse
                  : colors.text.primary,
            }}
          >
            {formatAngle(presetAngle)}
          </button>
        ))}
        <Button
          variant="primary"
          size="sm"
          onClick={onApply}
          className="ml-auto"
        >
          Apply
        </Button>
      </div>
    </div>
  );
};
