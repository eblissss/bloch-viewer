import { Complex, complex, complexMultiply, complexAdd } from "./state";

export type GateMatrix = [[Complex, Complex], [Complex, Complex]];

/**
 * Single-qubit quantum gates
 */
export const gates = {
  // Identity gate
  I: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(1)],
  ],

  // Pauli gates
  X: (): GateMatrix => [
    [complex(0), complex(1)],
    [complex(1), complex(0)],
  ],

  Y: (): GateMatrix => [
    [complex(0), complex(0, -1)],
    [complex(0, 1), complex(0)],
  ],

  Z: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(-1)],
  ],

  // Hadamard
  H: (): GateMatrix => {
    const s = 1 / Math.sqrt(2);
    return [
      [complex(s), complex(s)],
      [complex(s), complex(-s)],
    ];
  },

  // Phase gates
  S: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(0, 1)], // i
  ],

  T: (): GateMatrix => {
    const phase = Math.PI / 4;
    return [
      [complex(1), complex(0)],
      [complex(0), complex(Math.cos(phase), Math.sin(phase))],
    ];
  },

  // Adjoint gates
  Sdg: (): GateMatrix => [
    [complex(1), complex(0)],
    [complex(0), complex(0, -1)], // -i
  ],

  Tdg: (): GateMatrix => {
    const phase = -Math.PI / 4;
    return [
      [complex(1), complex(0)],
      [complex(0), complex(Math.cos(phase), Math.sin(phase))],
    ];
  },

  // Rotation gates (parameterized)
  Rx: (theta: number): GateMatrix => {
    const c = Math.cos(theta / 2);
    const s = Math.sin(theta / 2);
    return [
      [complex(c), complex(0, -s)],
      [complex(0, -s), complex(c)],
    ];
  },

  Ry: (theta: number): GateMatrix => {
    const c = Math.cos(theta / 2);
    const s = Math.sin(theta / 2);
    return [
      [complex(c), complex(-s)],
      [complex(s), complex(c)],
    ];
  },

  Rz: (theta: number): GateMatrix => {
    const phase = theta / 2;
    return [
      [complex(Math.cos(-phase), Math.sin(-phase)), complex(0)],
      [complex(0), complex(Math.cos(phase), Math.sin(phase))],
    ];
  },
};

/**
 * Apply a gate matrix to a state vector
 */
export const applyGate = (
  gate: GateMatrix,
  stateVector: [Complex, Complex],
): [Complex, Complex] => {
  const [alpha, beta] = stateVector;

  // Matrix multiplication: |ψ'⟩ = U |ψ⟩
  const newAlpha = complexAdd(
    complexMultiply(gate[0][0], alpha),
    complexMultiply(gate[0][1], beta),
  );

  const newBeta = complexAdd(
    complexMultiply(gate[1][0], alpha),
    complexMultiply(gate[1][1], beta),
  );

  return [newAlpha, newBeta];
};

/**
 * Gate metadata for UI
 */
export interface GateInfo {
  id: string;
  name: string;
  symbol: string;
  category: "pauli" | "clifford" | "phase" | "rotation" | "multi-qubit";
  description: string;
  matrix: GateMatrix | ((theta: number) => GateMatrix);
  isParameterized: boolean;
  properties: string[];
  color?: string;
}

export const gateLibrary: GateInfo[] = [
  {
    id: "X",
    name: "Pauli-X",
    symbol: "X",
    category: "pauli",
    description:
      "Bit flip gate - rotates π around X-axis. The quantum NOT gate.",
    matrix: gates.X(),
    isParameterized: false,
    properties: ["Hermitian", "Unitary", "Involutory", "Clifford"],
  },
  {
    id: "Y",
    name: "Pauli-Y",
    symbol: "Y",
    category: "pauli",
    description: "Rotates π around Y-axis. Combines bit flip and phase flip.",
    matrix: gates.Y(),
    isParameterized: false,
    properties: ["Hermitian", "Unitary", "Involutory", "Clifford"],
  },
  {
    id: "Z",
    name: "Pauli-Z",
    symbol: "Z",
    category: "pauli",
    description: "Phase flip gate - rotates π around Z-axis.",
    matrix: gates.Z(),
    isParameterized: false,
    properties: ["Hermitian", "Unitary", "Involutory", "Clifford"],
  },
  {
    id: "H",
    name: "Hadamard",
    symbol: "H",
    category: "clifford",
    description: "Creates superposition. Maps |0⟩ to |+⟩ and |1⟩ to |−⟩.",
    matrix: gates.H(),
    isParameterized: false,
    properties: ["Hermitian", "Unitary", "Involutory", "Clifford"],
  },
  {
    id: "S",
    name: "Phase",
    symbol: "S",
    category: "phase",
    description: "Adds π/2 phase. Square root of Z gate.",
    matrix: gates.S(),
    isParameterized: false,
    properties: ["Unitary", "Clifford", "Period = 4"],
  },
  {
    id: "T",
    name: "T Gate",
    symbol: "T",
    category: "phase",
    description:
      "Adds π/4 phase. Square root of S gate. Used in universal gate sets.",
    matrix: gates.T(),
    isParameterized: false,
    properties: ["Unitary", "Period = 8"],
  },
  {
    id: "Sdg",
    name: "S-dagger",
    symbol: "S†",
    category: "phase",
    description: "Adds -π/2 phase. Adjoint of S gate.",
    matrix: gates.Sdg(),
    isParameterized: false,
    properties: ["Unitary", "Clifford"],
  },
  {
    id: "Tdg",
    name: "T-dagger",
    symbol: "T†",
    category: "phase",
    description: "Adds -π/4 phase. Adjoint of T gate.",
    matrix: gates.Tdg(),
    isParameterized: false,
    properties: ["Unitary"],
  },
  {
    id: "Rx",
    name: "Rotation-X",
    symbol: "Rₓ(θ)",
    category: "rotation",
    description: "Arbitrary rotation around X-axis by angle θ.",
    matrix: gates.Rx,
    isParameterized: true,
    properties: ["Unitary", "Continuous"],
  },
  {
    id: "Ry",
    name: "Rotation-Y",
    symbol: "Rᵧ(θ)",
    category: "rotation",
    description: "Arbitrary rotation around Y-axis by angle θ.",
    matrix: gates.Ry,
    isParameterized: true,
    properties: ["Unitary", "Continuous"],
  },
  {
    id: "Rz",
    name: "Rotation-Z",
    symbol: "Rz(θ)",
    category: "rotation",
    description: "Arbitrary rotation around Z-axis by angle θ.",
    matrix: gates.Rz,
    isParameterized: true,
    properties: ["Unitary", "Continuous"],
  },
];
