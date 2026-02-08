import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line, Text } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { colors } from "@/design/tokens";

interface BlochSphereProps {
  stateVector: { x: number; y: number; z: number };
  onStateChange?: (state: { x: number; y: number; z: number }) => void;
  trailEnabled?: boolean;
}

export const BlochSphere = ({
  stateVector,
  trailEnabled = true,
}: BlochSphereProps) => {
  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden">
      <Canvas camera={{ position: [2.5, 2.5, 2.5], fov: 45 }}>
        {/* Warmer lighting for paper aesthetic */}
        <ambientLight intensity={0.9} color="#fff0e0" />

        {/* The sphere itself */}
        <SphereGeometry />

        {/* XYZ axes */}
        <AxisLines />

        {/* State point with trail */}
        <StatePoint position={stateVector} trailEnabled={trailEnabled} />

        {/* Camera controls with momentum */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={0.5}
          minDistance={1.5}
          maxDistance={5}
        />
      </Canvas>
    </div>
  );
};

// Sphere geometry with subtle hemisphere grid
const SphereGeometry = () => {
  return (
    <group>
      {/* Main sphere - translucent */}
      <Sphere args={[1, 64, 64]}>
        <meshPhysicalMaterial
          color={colors.surface.tertiary}
          transparent
          opacity={0.15}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </Sphere>

      {/* Wireframe for reference */}
      <Sphere args={[1, 16, 16]}>
        <meshBasicMaterial
          color={colors.quantum.deepIndigo}
          wireframe
          transparent
          opacity={0.1}
        />
      </Sphere>

      {/* Equator circle */}
      <EquatorCircle />
    </group>
  );
};

// Equator helper
const EquatorCircle = () => {
  const points = [];
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)));
  }

  return (
    <Line
      points={points}
      color={colors.quantum.electricBlue}
      lineWidth={3.5}
      transparent
      opacity={0.3}
    />
  );
};

// Axis lines with labels
const AxisLines = () => {
  const axisLength = 1.3;

  return (
    <group>
      {/* X-axis (Red) */}
      <Line
        points={[
          [-axisLength, 0, 0],
          [axisLength, 0, 0],
        ]}
        color={colors.error}
        lineWidth={2}
      />
      <Text
        position={[axisLength + 0.2, 0, 0]}
        fontSize={0.15}
        color={colors.error}
        anchorX="center"
        anchorY="middle"
      >
        X
      </Text>

      {/* Y-axis (Green) */}
      <Line
        points={[
          [0, -axisLength, 0],
          [0, axisLength, 0],
        ]}
        color={colors.success}
        lineWidth={2}
      />
      <Text
        position={[0, axisLength + 0.2, 0]}
        fontSize={0.15}
        color={colors.success}
        anchorX="center"
        anchorY="middle"
      >
        Y
      </Text>

      {/* Z-axis (Blue) - |0⟩ at top, |1⟩ at bottom */}
      <Line
        points={[
          [0, 0, -axisLength],
          [0, 0, axisLength],
        ]}
        color={colors.info}
        lineWidth={2}
      />
      <Text
        position={[0, 0, axisLength + 0.2]}
        fontSize={0.15}
        color={colors.info}
        anchorX="center"
        anchorY="middle"
      >
        |0⟩
      </Text>
      <Text
        position={[0, 0, -axisLength - 0.2]}
        fontSize={0.15}
        color={colors.info}
        anchorX="center"
        anchorY="middle"
      >
        |1⟩
      </Text>
    </group>
  );
};

// State point with glow and trail
const StatePoint = ({
  position,
  trailEnabled,
}: {
  position: { x: number; y: number; z: number };
  trailEnabled: boolean;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.Vector3[]>([]);
  const [trailPoints, setTrailPoints] = useState<THREE.Vector3[]>([]);

  useFrame(() => {
    if (meshRef.current) {
      // Smooth animation to target position
      meshRef.current.position.lerp(
        new THREE.Vector3(position.x, position.z, position.y), // Note: Three.js Y is up, but our Y is the azimuthal
        0.1,
      );

      // Update trail (keep last 20 positions)
      if (trailEnabled) {
        if (
          trailRef.current.length === 0 ||
          meshRef.current.position.distanceTo(
            trailRef.current[trailRef.current.length - 1],
          ) > 0.01
        ) {
          trailRef.current.push(meshRef.current.position.clone());
          if (trailRef.current.length > 20) {
            trailRef.current.shift();
          }
          setTrailPoints([...trailRef.current]);
        }
      } else {
        if (trailRef.current.length > 0) {
          trailRef.current = [];
          setTrailPoints([]);
        }
      }
    }
  });

  return (
    <group>
      {/* Trail */}
      {trailPoints.length > 1 && (
        <Line
          points={trailPoints}
          color={colors.quantum.electricBlue}
          lineWidth={2}
          transparent
          opacity={0.4}
        />
      )}

      {/* Main state point */}
      <mesh ref={meshRef} position={[position.x, position.z, position.y]}>
        <sphereGeometry args={[0.08, 32, 32]} />
        <meshStandardMaterial
          color={colors.quantum.electricBlue}
          emissive={colors.quantum.electricBlue}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Glow effect */}
      <mesh position={[position.x, position.z, position.y]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshBasicMaterial
          color={colors.quantum.electricBlue}
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Line from origin to state point */}
      <Line
        points={[
          [0, 0, 0],
          [position.x, position.z, position.y],
        ]}
        color={colors.quantum.electricBlue}
        lineWidth={2}
        transparent
        opacity={0.6}
        dashed
        dashScale={10}
        dashSize={0.05}
        gapSize={0.05}
      />
    </group>
  );
};
