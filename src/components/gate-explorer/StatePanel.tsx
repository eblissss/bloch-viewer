import { motion } from "framer-motion";
import {
  QuantumState,
  getMeasurementProbabilities,
  Complex,
} from "@/lib/quantum/state";
import { colors, borderRadius, typography } from "@/design/tokens";

interface StatePanelProps {
  state: QuantumState;
  compact?: boolean;
}

export const StatePanel = ({ state, compact = false }: StatePanelProps) => {
  const probabilities = getMeasurementProbabilities(state);
  const spacing = compact ? "space-y-3" : "space-y-5";

  return (
    <div
      className={spacing}
      style={{
        backgroundColor: colors.background,
        borderRadius: borderRadius.lg,
      }}
    >
      {/* Statevector Section */}
      <Section title="Statevector">
        <div className="space-y-2">
          <AmplitudeRow basis="|0⟩" amplitude={state.amplitudes[0]} />
          <AmplitudeRow basis="|1⟩" amplitude={state.amplitudes[1]} />
        </div>
      </Section>

      {/* Bloch Coordinates Section */}
      {state.bloch && (
        <>
          <div className="space-y-2 font-mono text-sm">
            <div>
              <div
                className="text-xs uppercase tracking-wide mb-1.5"
                style={{ color: colors.text.muted }}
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
                style={{ color: colors.text.muted }}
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
        </>
      )}

      {/* Measurement Probabilities Section */}
      <Section title="Measurement">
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
      <Section title="Density Matrix">
        <DensityMatrixDisplay state={state} />
      </Section>
    </div>
  );
};

// Subtle divider for notebook aesthetic
const Divider = () => (
  <div
    className="h-px"
    style={{
      background: `linear-gradient(90deg, transparent 0%, ${colors.border.subtle} 10%, ${colors.border.primary} 50%, ${colors.border.subtle} 90%, transparent 100%)`,
      opacity: 0.5,
    }}
  />
);

// Section with icon and title - notebook style
const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="space-y-2">
    <h4
      className="font-heading flex items-center"
      style={{
        fontSize: typography.scale.h3,
        color: colors.quantum.deepIndigo,
      }}
    >
      {title}
    </h4>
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
  const formatComplex = () => {
    if (Math.abs(amplitude.imag) < 0.001) {
      return amplitude.real.toFixed(3);
    }
    if (Math.abs(amplitude.real) < 0.001) {
      return `${amplitude.imag.toFixed(3)}i`;
    }
    const sign = amplitude.imag >= 0 ? "+" : "";
    return `${amplitude.real.toFixed(3)}${sign}${amplitude.imag.toFixed(3)}i`;
  };

  return (
    <div className="flex items-center gap-3">
      <span
        className="font-mono text-sm min-w-[2.5rem]"
        style={{ color: colors.text.primary }}
      >
        {basis}
      </span>
      <span
        className="font-mono text-sm min-w-[8rem] text-right"
        style={{ color: colors.text.primary }}
      >
        {formatComplex()}
      </span>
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
      className="text-xs uppercase tracking-wide font-medium"
      style={{ color: colors.text.muted }}
    >
      {label}
    </span>
    <span className="font-semibold" style={{ color: colors.text.primary }}>
      {isPolar ? (
        <>{((value * 180) / Math.PI).toFixed(0)}°</>
      ) : (
        <span>{value.toFixed(3)}</span>
      )}
    </span>
  </div>
);

// Compact probability display for inline layout
const ProbabilityCompact = ({
  label,
  probability,
  color,
}: {
  label: string;
  probability: number;
  color: string;
}) => (
  <div className="flex items-center gap-3 flex-1 font-mono">
    <span className="text-sm" style={{ color: colors.text.primary }}>
      {label}
    </span>
    <span
      className="font-semibold text-sm min-w-[3rem] text-right"
      style={{ color: colors.text.primary }}
    >
      {(probability * 100).toFixed(1)}%
    </span>
  </div>
);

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
      <div className="flex flex-col items-center justify-center h-24">
        <div
          className="w-2 h-1 border-l-2 border-t-2"
          style={{ borderColor: colors.text.secondary }}
        ></div>
        <div
          className="w-2 flex-1 border-l-2"
          style={{ borderColor: colors.text.secondary }}
        ></div>
        <div
          className="w-2 h-1 border-l-2 border-b-2"
          style={{ borderColor: colors.text.secondary }}
        ></div>
      </div>

      {/* Matrix content */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 px-2">
        {rho.map((row, i) =>
          row.map((val, j) => (
            <div key={`${i}-${j}`} className="text-center min-w-[4rem]">
              <div style={{ color: colors.text.primary }}>
                {val.real.toFixed(3)}
              </div>
              {Math.abs(val.imag) > 0.001 && (
                <div className="text-xs" style={{ color: colors.text.muted }}>
                  {val.imag >= 0 ? "+" : ""}
                  {val.imag.toFixed(3)}i
                </div>
              )}
            </div>
          )),
        )}
      </div>

      {/* Right bracket */}
      <div className="flex flex-col items-center justify-center h-24">
        <div
          className="w-2 h-1 border-r-2 border-t-2"
          style={{ borderColor: colors.text.secondary }}
        ></div>
        <div
          className="w-2 flex-1 border-r-2"
          style={{ borderColor: colors.text.secondary }}
        ></div>
        <div
          className="w-2 h-1 border-r-2 border-b-2"
          style={{ borderColor: colors.text.secondary }}
        ></div>
      </div>
    </div>
  );
};
