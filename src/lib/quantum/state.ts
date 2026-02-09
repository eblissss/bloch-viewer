/**
 * Quantum state utilities for single and two-qubit systems
 */

export interface QuantumState {
  // Statevector representation: α|0⟩ + β|1⟩
  amplitudes: Complex[];

  // Bloch sphere coordinates (for single qubit)
  bloch?: {
    theta: number; // polar angle [0, π]
    phi: number; // azimuthal angle [0, 2π]
    x: number; // Cartesian
    y: number;
    z: number;
  };
}

export interface Complex {
  real: number;
  imag: number;
}

// Helper functions
export const complex = (real: number, imag: number = 0): Complex => ({
  real,
  imag,
});

export const complexMagnitude = (c: Complex): number =>
  Math.sqrt(c.real * c.real + c.imag * c.imag);

export const complexPhase = (c: Complex): number => Math.atan2(c.imag, c.real);

export const complexMultiply = (a: Complex, b: Complex): Complex => ({
  real: a.real * b.real - a.imag * b.imag,
  imag: a.real * b.imag + a.imag * b.real,
});

export const complexAdd = (a: Complex, b: Complex): Complex => ({
  real: a.real + b.real,
  imag: a.imag + b.imag,
});

export const complexConjugate = (c: Complex): Complex => ({
  real: c.real,
  imag: -c.imag,
});

// Convert statevector to Bloch coordinates
export const stateVectorToBloch = (
  state: QuantumState,
): { x: number; y: number; z: number; theta: number; phi: number } => {
  if (state.amplitudes.length !== 2) {
    throw new Error("Bloch sphere only valid for single qubit");
  }

  const alpha = state.amplitudes[0]; // |0⟩ amplitude
  const beta = state.amplitudes[1]; // |1⟩ amplitude

  // Normalize if needed
  const norm = Math.sqrt(
    complexMagnitude(alpha) ** 2 + complexMagnitude(beta) ** 2,
  );

  const alphaRe = alpha.real / norm;
  const alphaIm = alpha.imag / norm;
  const betaRe = beta.real / norm;
  const betaIm = beta.imag / norm;

  // Bloch vector components
  // x = 2 * Re(α* β)
  // y = 2 * Im(α* β)
  // z = |α|² - |β|²

  const x = 2 * (alphaRe * betaRe + alphaIm * betaIm);
  const y = 2 * (alphaRe * betaIm - alphaIm * betaRe);
  const z =
    alphaRe * alphaRe + alphaIm * alphaIm - (betaRe * betaRe + betaIm * betaIm);

  // Calculate spherical coordinates
  const r = Math.sqrt(x * x + y * y + z * z);
  const theta = r > 0 ? Math.acos(Math.max(-1, Math.min(1, z / r))) : 0;
  const phi = Math.atan2(y, x);

  return { x, y, z, theta, phi };
};

// Convert Bloch coordinates to statevector
// Uses the standard parameterization:
// |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩
export const blochToStateVector = (
  theta: number,
  phi: number,
): QuantumState => {
  const halfTheta = theta / 2;

  // α = cos(θ/2)
  const alpha = complex(Math.cos(halfTheta), 0);

  // β = e^(iφ) sin(θ/2) = (cos(φ) + i sin(φ)) * sin(θ/2)
  const sinHalfTheta = Math.sin(halfTheta);
  const beta = complex(
    Math.cos(phi) * sinHalfTheta,
    Math.sin(phi) * sinHalfTheta,
  );

  const state: QuantumState = {
    amplitudes: [alpha, beta],
  };

  const bloch = stateVectorToBloch(state);
  state.bloch = bloch;

  return state;
};

// Create standard basis states
export const createState = {
  zero: (): QuantumState => {
    const state: QuantumState = {
      amplitudes: [complex(1, 0), complex(0, 0)],
    };
    const bloch = stateVectorToBloch(state);
    state.bloch = bloch;
    return state;
  },

  one: (): QuantumState => {
    const state: QuantumState = {
      amplitudes: [complex(0, 0), complex(1, 0)],
    };
    const bloch = stateVectorToBloch(state);
    state.bloch = bloch;
    return state;
  },

  plus: (): QuantumState => {
    const state: QuantumState = {
      amplitudes: [complex(1 / Math.sqrt(2), 0), complex(1 / Math.sqrt(2), 0)],
    };
    const bloch = stateVectorToBloch(state);
    state.bloch = bloch;
    return state;
  },

  minus: (): QuantumState => {
    const state: QuantumState = {
      amplitudes: [complex(1 / Math.sqrt(2), 0), complex(-1 / Math.sqrt(2), 0)],
    };
    const bloch = stateVectorToBloch(state);
    state.bloch = bloch;
    return state;
  },

  plusI: (): QuantumState => {
    const state: QuantumState = {
      amplitudes: [complex(1 / Math.sqrt(2), 0), complex(0, 1 / Math.sqrt(2))],
    };
    const bloch = stateVectorToBloch(state);
    state.bloch = bloch;
    return state;
  },

  minusI: (): QuantumState => {
    const state: QuantumState = {
      amplitudes: [complex(1 / Math.sqrt(2), 0), complex(0, -1 / Math.sqrt(2))],
    };
    const bloch = stateVectorToBloch(state);
    state.bloch = bloch;
    return state;
  },
};

// Measurement probabilities
export const getMeasurementProbabilities = (
  state: QuantumState,
): { p0: number; p1: number } => {
  const p0 = complexMagnitude(state.amplitudes[0]) ** 2;
  const p1 = complexMagnitude(state.amplitudes[1]) ** 2;

  return { p0, p1 };
};
