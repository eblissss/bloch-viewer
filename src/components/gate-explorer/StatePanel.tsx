import {
  QuantumState,
  getMeasurementProbabilities,
  Complex,
} from "@/lib/quantum/state";
import { colors, typography } from "@/design/tokens";
import { useEffect, useRef } from "react";
import rough from "roughjs";

const typewriterFontFamily = typography.mono.fontFamily;

interface StatePanelProps {
  state: QuantumState;
  compact?: boolean;
}

export const StatePanel = ({ state, compact = false }: StatePanelProps) => {
  const probabilities = getMeasurementProbabilities(state);
  const spacing = compact ? "space-y-4" : "space-y-5";

  return (
    <div className={spacing}>
      {/* Statevector Section */}
      <Section title="Statevector" highlightColor={colors.highlighter.blue}>
        <div className="space-y-2">
          <AmplitudeRow basis="|0⟩" amplitude={state.amplitudes[0]} />
          <AmplitudeRow basis="|1⟩" amplitude={state.amplitudes[1]} />
        </div>
      </Section>

      {/* Bloch Coordinates Section */}
      {state.bloch && (
        <Section title="Bloch Coords" highlightColor={colors.highlighter.pink}>
          <div className="space-y-2 font-mono text-sm">
            <div>
              <div
                className="text-xs uppercase tracking-wide mb-1.5"
                style={{
                  color: colors.text.muted,
                  fontFamily: typewriterFontFamily,
                  fontSize: typography.scale.small,
                  fontWeight: typography.body.weights.semibold,
                }}
              >
                Spherical
              </div>
              <div className="flex gap-4">
                <CoordinateCompact
                  label="θ"
                  value={state.bloch.theta}
                  isPolar
                />
                <CoordinateCompact label="φ" value={state.bloch.phi} isPolar />
                <CoordinateCompact label="r" value={1.0} />
              </div>
            </div>
            <div>
              <div
                className="text-xs uppercase tracking-wide mb-1.5"
                style={{
                  color: colors.text.muted,
                  fontFamily: typewriterFontFamily,
                  fontSize: typography.scale.small,
                  fontWeight: typography.body.weights.semibold,
                }}
              >
                Cartesian
              </div>
              <div className="flex gap-4">
                <CoordinateCompact label="x" value={state.bloch.x} />
                <CoordinateCompact label="y" value={state.bloch.y} />
                <CoordinateCompact label="z" value={state.bloch.z} />
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Measurement Probabilities Section */}
      <Section title="Measurement" highlightColor={colors.highlighter.green}>
        <div className="flex gap-6">
          <ProbabilityCompact
            label="|0⟩"
            probability={probabilities.p0}
            color={colors.info}
          />
          <ProbabilityCompact
            label="|1⟩"
            probability={probabilities.p1}
            color={colors.error}
          />
        </div>
      </Section>

      {/* Density Matrix Section */}
      <Section
        title="Density Matrix"
        highlightColor={colors.highlighter.orange}
      >
        <DensityMatrixDisplay state={state} />
      </Section>
    </div>
  );
};

// Section with marker-style header and highlighter color (matching GateControls style)
const Section = ({
  title,
  highlightColor,
  children,
}: {
  title: string;
  highlightColor: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-2">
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
      <h4
        className="font-handwritten font-bold relative"
        style={{
          fontSize: typography.scale.h3,
          color: colors.text.primary,
          letterSpacing: "0.02em",
        }}
      >
        {title}
      </h4>
    </div>
    {children}
  </div>
);

// Amplitude row with visual bar chart
const AmplitudeRow = ({
  basis,
  amplitude,
}: {
  basis: string;
  amplitude: Complex;
}) => {
  const hasReal = Math.abs(amplitude.real) >= 0.001;
  const hasImag = Math.abs(amplitude.imag) >= 0.001;

  return (
    <div className="flex items-baseline gap-3">
      <div className="min-w-[2rem] text-left">
        <span
          className="font-handwritten inline-block"
          style={{
            color: colors.text.primary,
            fontSize: typography.scale.h3,
            fontWeight: typography.body.weights.semibold,
          }}
        >
          {basis}
        </span>
      </div>
      <div className="flex items-baseline gap-2 text-sm">
        {hasReal && (
          <span
            style={{
              color: colors.text.primary,
              fontFamily: typewriterFontFamily,
              fontSize: typography.scale.body,
              fontWeight: typography.body.weights.semibold,
            }}
          >
            {amplitude.real.toFixed(3)}
          </span>
        )}
        {hasImag && (
          <>
            {hasReal && (
              <span
                style={{
                  color: colors.text.muted,
                  fontFamily: typewriterFontFamily,
                  fontSize: typography.scale.body,
                  fontWeight: typography.body.weights.semibold,
                }}
              >
                {amplitude.imag >= 0 ? "+" : ""}
              </span>
            )}
            <span
              style={{
                color: colors.text.primary,
                fontFamily: typewriterFontFamily,
                fontSize: typography.scale.body,
                fontWeight: typography.body.weights.semibold,
              }}
            >
              {amplitude.imag.toFixed(3)}i
            </span>
          </>
        )}
        {!hasReal && !hasImag && (
          <span
            style={{
              color: colors.text.primary,
              fontFamily: typewriterFontFamily,
            }}
          >
            0.000
          </span>
        )}
      </div>
    </div>
  );
};

// Compact coordinate display for inline layout
const CoordinateCompact = ({
  label,
  value,
  isPolar = false,
}: {
  label: string;
  value: number;
  isPolar?: boolean;
}) => (
  <div className="flex items-baseline gap-1.5 flex-1">
    <span
      className="uppercase tracking-wide"
      style={{
        color: colors.text.muted,
        fontFamily: typewriterFontFamily,
        fontSize: typography.scale.body,
        fontWeight: typography.body.weights.semibold,
      }}
    >
      {label}
    </span>
    <span
      className="font-semibold"
      style={{
        color: colors.text.primary,
        fontFamily: typewriterFontFamily,
        fontSize: typography.scale.body,
        fontWeight: typography.body.weights.semibold,
      }}
    >
      {isPolar ? (
        <>{((value * 180) / Math.PI).toFixed(0)}°</>
      ) : (
        <span>{value.toFixed(3)}</span>
      )}
    </span>
  </div>
);

// Compact probability display for inline layout with scribble bar
const ProbabilityCompact = ({
  label,
  probability,
  color,
}: {
  label: string;
  probability: number;
  color: string;
}) => {
  const percent = Math.max(0, Math.min(1, probability)) * 100;
  const scribblePattern =
    "repeating-linear-gradient(135deg, rgba(255,255,255,0.7) 0 2px, transparent 2px 4px)";

  return (
    <div className="flex flex-1 flex-col gap-2 font-mono">
      <div className="flex items-baseline justify-between gap-2">
        <span
          className="text-sm"
          style={{
            color: colors.text.primary,
            fontFamily: typewriterFontFamily,
            fontSize: typography.scale.body,
            fontWeight: typography.body.weights.semibold,
          }}
        >
          {label}
        </span>
        <span
          className="font-semibold text-sm min-w-[3rem] text-right"
          style={{
            color: colors.text.primary,
            fontFamily: typewriterFontFamily,
            fontSize: typography.scale.body,
            fontWeight: typography.body.weights.semibold,
          }}
        >
          {(probability * 100).toFixed(1)}%
        </span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full border"
        style={{
          backgroundColor: colors.surface.secondary,
          borderColor: colors.border.secondary,
        }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${percent}%`,
            backgroundColor: color,
            backgroundImage: scribblePattern,
            backgroundBlendMode: "screen",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.25)",
          }}
        />
      </div>
    </div>
  );
};

const DensityMatrixDisplay = ({ state }: { state: QuantumState }) => {
  // ρ = |ψ⟩⟨ψ| for pure states
  const [a0, a1] = state.amplitudes;

  // ρ_ij = a_i * conj(a_j)
  const rho = [
    [
      { real: a0.real * a0.real + a0.imag * a0.imag, imag: 0 },
      {
        real: a0.real * a1.real + a0.imag * a1.imag,
        imag: a0.real * a1.imag - a0.imag * a1.real,
      },
    ],
    [
      {
        real: a1.real * a0.real + a1.imag * a0.imag,
        imag: a1.real * a0.imag - a1.imag * a0.real,
      },
      { real: a1.real * a1.real + a1.imag * a1.imag, imag: 0 },
    ],
  ];

  return (
    <div className="flex items-center font-mono text-sm">
      {/* Left bracket */}
      <div className="flex items-center justify-center h-24">
        <SketchyBracket orientation="left" height={96} width={22} />
      </div>

      {/* Matrix content */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 px-2">
        {rho.map((row, i) =>
          row.map((val, j) => (
            <div key={`${i}-${j}`} className="text-center min-w-[4rem]">
              <div
                style={{
                  color: colors.text.primary,
                  fontFamily: typewriterFontFamily,
                  fontSize: typography.scale.body,
                  fontWeight: typography.body.weights.semibold,
                }}
              >
                {val.real.toFixed(3)}
              </div>
              {Math.abs(val.imag) > 0.001 && (
                <div
                  className="text-xs"
                  style={{
                    color: colors.text.muted,
                    fontFamily: typewriterFontFamily,
                    fontSize: typography.scale.body,
                    fontWeight: typography.body.weights.semibold,
                  }}
                >
                  {val.imag >= 0 ? "+" : ""}
                  {val.imag.toFixed(3)}i
                </div>
              )}
            </div>
          )),
        )}
      </div>

      {/* Right bracket */}
      <div className="flex items-center justify-center h-24">
        <SketchyBracket orientation="right" height={96} width={22} />
      </div>
    </div>
  );
};

type BracketOrientation = "left" | "right";

const SketchyBracket = ({
  orientation,
  height = 96,
  width = 20,
  color = colors.text.secondary,
  roughness = 1.2,
  strokeWidth = 1.5,
}: {
  orientation: BracketOrientation;
  height?: number;
  width?: number;
  color?: string;
  roughness?: number;
  strokeWidth?: number;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const rc = rough.canvas(canvas);
    const pad = 6;
    const verticalX = orientation === "left" ? pad : width - pad;
    const topY = pad;
    const bottomY = height - pad;
    const horizontalStart = orientation === "left" ? verticalX : pad;
    const horizontalEnd = orientation === "left" ? width - pad : verticalX;

    const baseSeed = orientation === "left" ? 218 : 229;

    const lineOptions = {
      strokeWidth,
      roughness,
      stroke: color,
    };

    rc.line(horizontalStart, topY, horizontalEnd, topY, {
      ...lineOptions,
      seed: baseSeed,
    });
    rc.line(verticalX, topY, verticalX, bottomY, {
      ...lineOptions,
      seed: baseSeed + 1,
    });
    rc.line(horizontalStart, bottomY, horizontalEnd, bottomY, {
      ...lineOptions,
      seed: baseSeed + 2,
    });
  }, [orientation, height, width, color, roughness, strokeWidth]);

  return (
    <canvas
      ref={canvasRef}
      className="block"
      aria-hidden
      style={{ width: `${width}px`, height: `${height}px` }}
    />
  );
};
