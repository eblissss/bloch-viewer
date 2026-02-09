import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { gateLibrary, GateInfo } from "@/lib/quantum/gates";
import { colors, effects, typography } from "@/design/tokens";
import { SketchyBorder } from "@/components/ui/SketchyBorder";

interface GateControlsProps {
  onGateApply: (gateId: string, theta?: number) => void;
}

export const GateControls = ({ onGateApply }: GateControlsProps) => {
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

  // Organize gates by category
  const pauliGates = gateLibrary.filter(
    (g) => !g.isParameterized && g.category === "pauli",
  );
  const cliffordGates = gateLibrary.filter(
    (g) => !g.isParameterized && g.category === "clifford",
  );
  const phaseGates = gateLibrary.filter(
    (g) => !g.isParameterized && g.category === "phase",
  );
  const rotationGates = gateLibrary.filter((g) => g.isParameterized);

  return (
    <div className="flex flex-col gap-6">
      {/* Pauli Gates Section */}
      <Section title="Pauli Gates" highlightColor={colors.highlighter.pink}>
        <div className="grid grid-cols-3 gap-3">
          {pauliGates.map((gate) => (
            <StickerButton
              key={gate.id}
              gate={gate}
              onApply={() => onGateApply(gate.id)}
            />
          ))}
        </div>
      </Section>

      {/* Clifford Gates Section */}
      <Section title="Clifford Gates" highlightColor={colors.highlighter.blue}>
        <div className="grid grid-cols-3 gap-3">
          {cliffordGates.map((gate) => (
            <StickerButton
              key={gate.id}
              gate={gate}
              onApply={() => onGateApply(gate.id)}
            />
          ))}
        </div>
      </Section>

      {/* Phase Gates Section */}
      <Section title="Phase Gates" highlightColor={colors.highlighter.green}>
        <div className="grid grid-cols-3 gap-3">
          {phaseGates.map((gate) => (
            <StickerButton
              key={gate.id}
              gate={gate}
              onApply={() => onGateApply(gate.id)}
            />
          ))}
        </div>
      </Section>

      {/* Rotation Gates Section */}
      <Section
        title="Rotation Gates"
        highlightColor={colors.highlighter.orange}
      >
        <div className="grid grid-cols-3 gap-3">
          {rotationGates.map((gate) => (
            <StickerButton
              key={gate.id}
              gate={gate}
              onApply={() =>
                setSelectedRotationGate(
                  selectedRotationGate === gate.id ? null : gate.id,
                )
              }
              isSelected={selectedRotationGate === gate.id}
            />
          ))}
        </div>

        {/* Rotation angle control */}
        <AnimatePresence>
          {selectedRotationGate &&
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
      </Section>
    </div>
  );
};

// Section with marker-style header and highlighter color
interface SectionProps {
  title: string;
  highlightColor: string;
  children: React.ReactNode;
}

const Section = ({ title, highlightColor, children }: SectionProps) => {
  return (
    <div className="space-y-3">
      {/* Marker header */}
      <div className="relative inline-block">
        {/* Highlighter background */}
        <div
          className="absolute inset-0 -inset-x-2 -inset-y-0.5"
          style={{
            backgroundColor: highlightColor,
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
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
};

// Sticker-style button with rough edges
interface StickerButtonProps {
  gate: GateInfo;
  onApply: () => void;
  isSelected?: boolean;
}

const StickerButton = ({
  gate,
  onApply,
  isSelected = false,
}: StickerButtonProps) => {
  return (
    <SketchyBorder
      padding={0}
      backgroundColor={`${colors.surface.primary}60`}
      borderColor={colors.text.primary}
      roughness={1.5}
      strokeWidth={1.5}
      className="relative"
    >
      <motion.button
        className="w-full flex flex-col items-center justify-center gap-1 p-3 relative overflow-hidden"
        style={{
          minHeight: "72px",
        }}
        onClick={onApply}
        whileHover={{
          scale: 1.05,
          y: -3,
          transition: { type: "spring", stiffness: 400, damping: 15 },
        }}
        whileTap={{
          scale: 0.95,
          y: 0,
          transition: { duration: 0.1 },
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {/* Radial peach gradient for selected state */}
        {isSelected && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${colors.highlighter.peach} 0%, ${colors.highlighter.peach}CC 20%, ${colors.highlighter.peach}66 40%, transparent 60%)`,
            }}
          />
        )}

        {/* Symbol - handwritten style */}
        <span
          className="text-2xl font-bold font-handwritten relative z-10"
          style={{
            color: colors.text.primary,
            transform: "rotate(-2deg)",
          }}
        >
          {gate.symbol}
        </span>
      </motion.button>
    </SketchyBorder>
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
    <SketchyBorder
      padding={16}
      backgroundColor={`${colors.surface.primary}60`}
      borderColor={colors.text.primary}
      roughness={1.5}
      strokeWidth={1.5}
      className="mt-3"
    >
      <div className="space-y-4">
        {/* Section header */}
        <div className="relative inline-block ml-2 mt-1 -mb-1">
          <div
            className="absolute inset-0 -inset-x-2 -inset-y-0.5"
            style={{
              backgroundColor: colors.highlighter.orange,
              opacity: 0.5,
              transform: "skewX(-2deg)",
              borderRadius: "2px",
            }}
          />
          <h4
            className="font-handwritten font-bold relative"
            style={{
              fontSize: typography.scale.h3,
              color: colors.text.primary,
              letterSpacing: "0.02em",
            }}
          >
            Angle
          </h4>
        </div>

        {/* Angle slider with value display */}
        <div className="flex items-center gap-3 w-full max-w-md">
          <div className="relative flex-1 h-8 flex items-center">
            {/* Hand-drawn track background */}
            <div
              className="absolute left-0 right-0 h-2"
              style={{
                top: "50%",
                transform: "translateY(-50%)",
                backgroundColor: colors.surface.tertiary,
                border: `1.5px solid ${colors.border.secondary}`,
                borderRadius: "12px",
                boxShadow: "inset 0 1px 2px rgba(0,0,0,0.1)",
              }}
            />
            {/* Filled portion */}
            <div
              className="absolute left-0 h-2"
              style={{
                top: "50%",
                transform: "translateY(-50%)",
                width: `${(angle / (2 * Math.PI)) * 100}%`,
                backgroundColor: colors.quantum.electricBlue,
                opacity: 0.6,
                borderRadius: "12px 0 0 12px",
              }}
            />
            {/* Actual input */}
            <input
              type="range"
              min="0"
              max={2 * Math.PI}
              step={Math.PI / 32}
              value={angle}
              onChange={(e) => onAngleChange(parseFloat(e.target.value))}
              className="relative w-full h-8 appearance-none bg-transparent cursor-pointer z-10"
              style={{
                WebkitAppearance: "none",
                MozAppearance: "none",
              }}
            />
          </div>
          <span
            className="font-mono font-semibold text-base min-w-[4rem] text-right"
            style={{
              color: colors.text.primary,
              fontFamily: typography.mono.fontFamily,
            }}
          >
            {formatAngle(angle)}
          </span>
        </div>

        {/* Quick presets and apply */}
        <div className="flex gap-2 items-center flex-wrap">
          {[Math.PI / 4, Math.PI / 2, Math.PI].map((presetAngle) => (
            <SketchyBorder
              key={presetAngle}
              padding={0}
              backgroundColor={
                Math.abs(angle - presetAngle) < 0.01
                  ? colors.highlighter.blue
                  : colors.surface.primary
              }
              borderColor={colors.text.primary}
              roughness={1.2}
              strokeWidth={1}
            >
              <button
                onClick={() => onAngleChange(presetAngle)}
                className="px-3 py-1.5 text-xs font-mono transition-transform active:scale-95"
                style={{
                  color: colors.text.primary,
                  fontFamily: typography.mono.fontFamily,
                }}
              >
                {formatAngle(presetAngle)}
              </button>
            </SketchyBorder>
          ))}
          <div className="ml-auto">
            <SketchyBorder
              padding={0}
              backgroundColor={colors.quantum.electricBlue}
              borderColor={colors.text.primary}
              roughness={1.5}
              strokeWidth={1.5}
            >
              <button
                onClick={onApply}
                className="px-4 py-2 font-handwritten font-bold text-sm transition-transform active:scale-95"
                style={{
                  color: colors.text.inverse,
                  backgroundImage: effects.paperTexture.subtle,
                }}
              >
                Apply
              </button>
            </SketchyBorder>
          </div>
        </div>
      </div>
    </SketchyBorder>
  );
};
