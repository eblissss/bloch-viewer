import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sphere, Line, Text } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { SketchyLine, SketchyCircle } from "@/components/three/SketchyLine";
import { seedFromString } from "@/utils/noiseUtils";

// Billboard text that always faces the camera with hand-drawn styling
const BillboardText = ({ position, children, color, fontSize = 0.18 }: { position: [number, number, number], children: React.ReactNode, color: string, fontSize?: number }) => {
  const textRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame(() => {
    if (textRef.current) {
      textRef.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={fontSize}
      color={color}
      anchorX="center"
      anchorY="middle"
      font="/fonts/Kalam-Regular.ttf"
      outlineWidth={0.01}
      outlineColor="#ffffff"
      outlineOpacity={0.5}
    >
      {children}
    </Text>
  );
};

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
        {/* Flat lighting for hand-drawn/2D look */}
        <ambientLight intensity={0.9} />
        <directionalLight position={[0, 5, 5]} intensity={0.3} />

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

// Sphere geometry - subtle grayscale hand-drawn feel
const SphereGeometry = () => {
  return (
    <group>
      {/* Main sphere - more transparent since outline will be visible */}
      <Sphere args={[1, 32, 32]}>
        <meshBasicMaterial
          color="#D0D0D0"
          transparent
          opacity={0.12}
          depthTest={true}
        />
      </Sphere>

      {/* Hand-drawn sphere outline that shifts with rotation */}
      <SphereOutline />

      {/* Latitude and longitude grid lines */}
      <GridLines />

      {/* Equator - dynamic wobble that shifts with rotation */}
      <DynamicEquator />
    </group>
  );
};

// Dynamic equator with shifting wobble
const DynamicEquator = () => {
  const { camera } = useThree();
  const [rotationPhase, setRotationPhase] = useState(0);

  useFrame(() => {
    // Calculate rotation phase based on camera position
    const cameraPos = camera.position.clone();
    const angle = Math.atan2(cameraPos.x, cameraPos.z);
    const polarAngle = Math.acos(cameraPos.y / cameraPos.length());
    
    // Combine angles to create a shifting phase
    const phase = (angle + polarAngle) * 10;
    setRotationPhase(phase);
  });

  const geometry = useMemo(() => {
    const segments = 200;
    const radius = 1.0;
    const wobbleIntensity = 0.005;
    const baseSeed = seedFromString("equator");
    
    const points: THREE.Vector3[] = [];
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * Math.PI * 2;
      
      // Wobble that shifts based on rotation phase
      const phaseOffset = Math.sin(angle * 6 + rotationPhase) * wobbleIntensity;
      const wobble = Math.sin(angle * 8 + baseSeed + rotationPhase * 0.5) * wobbleIntensity;
      
      const r = radius + wobble + phaseOffset;
      points.push(new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r));
    }
    
    return points;
  }, [rotationPhase]);

  return (
    <Line
      points={geometry}
      color="#888888"
      lineWidth={3}
      depthTest={false}
      renderOrder={998}
    />
  );
};

// Hand-drawn outline that billboards but wobble shifts with sphere rotation
// Now with proper depth testing for z-ordering
const SphereOutline = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const [rotationPhase, setRotationPhase] = useState(0);

  useFrame(() => {
    if (groupRef.current) {
      // Copy camera quaternion to make it face camera (billboard)
      groupRef.current.quaternion.copy(camera.quaternion);
      
      // Calculate rotation phase based on camera position
      const cameraPos = camera.position.clone();
      const angle = Math.atan2(cameraPos.x, cameraPos.z);
      const polarAngle = Math.acos(cameraPos.y / cameraPos.length());
      
      // Combine angles to create a shifting phase
      const phase = (angle + polarAngle) * 10;
      setRotationPhase(phase);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <DynamicWobbleCircle rotationPhase={rotationPhase} />
    </group>
  );
};

// Circle with dynamically shifting wobble - now with depth testing for proper z-ordering
const DynamicWobbleCircle = ({ rotationPhase }: { rotationPhase: number }) => {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segments = 120;
    const radius = 1.02;
    const wobbleIntensity = 0.002;
    const baseSeed = seedFromString("sphere-outline");
    
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * Math.PI * 2;
      
      // Wobble that shifts based on rotation phase
      const phaseOffset = Math.sin(angle * 8 + rotationPhase) * wobbleIntensity;
      const wobble = Math.sin(angle * 8 + baseSeed + rotationPhase * 0.5) * wobbleIntensity;
      
      const r = radius + wobble + phaseOffset;
      pts.push(new THREE.Vector3(
        Math.cos(angle) * r,
        Math.sin(angle) * r,
        0
      ));
    }
    return pts;
  }, [rotationPhase]);

  return (
    <Line
      points={points}
      color="#555555"
      lineWidth={3}
      depthTest={true}
      renderOrder={999}
    />
  );
};

// Grid lines for latitude and longitude
const GridLines = () => {
  // Fewer latitude circles
  const latitudes = [-60, -30, 30, 60]; // degrees
  // Fewer longitude circles (meridians through poles)
  const longitudes = [45, 90, 135]; // degrees

  return (
    <group>
      {/* Latitude circles */}
      {latitudes.map((lat) => {
        const latRad = (lat * Math.PI) / 180;
        const radius = Math.cos(latRad);
        const y = Math.sin(latRad);

        return (
          <SketchyCircle
            key={`lat-${lat}`}
            radius={radius}
            color="#AAAAAA"
            lineWidth={1}
            opacity={0.2}
            segments={64}
            wobbleIntensity={0.004}
            seed={seedFromString(`lat-${lat}`)}
            position={[0, y, 0]}
          />
        );
      })}

      {/* Longitude circles (meridians) */}
      {longitudes.map((lon) => {
        const lonRad = (lon * Math.PI) / 180;

        return (
          <SketchyCircle
            key={`lon-${lon}`}
            radius={1}
            color="#AAAAAA"
            lineWidth={1}
            opacity={0.2}
            segments={64}
            wobbleIntensity={0.004}
            seed={seedFromString(`lon-${lon}`)}
            rotation={[Math.PI / 2, 0, lonRad]}
          />
        );
      })}
    </group>
  );
};

// Axis lines with labels - sketchy hand-drawn style
// Bloch sphere convention: Z-axis is vertical (|0⟩ at top, |1⟩ at bottom)
// X-axis: |+⟩ and |-⟩, Y-axis: |+i⟩ and |-i⟩
const AxisLines = () => {
  const axisLength = 1.3;

  return (
    <group>
      {/* X-axis (Mellow Red) - horizontal left-right */}
      <SketchyLine
        start={[-axisLength, 0, 0]}
        end={[axisLength, 0, 0]}
        color="#C77777"
        lineWidth={2}
        opacity={0.7}
        wobbleIntensity={0.012}
        seed={seedFromString("x-axis")}
        segments={24}
      />
      <BillboardText position={[axisLength + 0.25, 0, 0]} color="#C77777">
        |+⟩
      </BillboardText>
      <BillboardText position={[-axisLength - 0.25, 0, 0]} color="#C77777">
        |-⟩
      </BillboardText>

      {/* Y-axis (Mellow Green) - horizontal front-back */}
      <SketchyLine
        start={[0, 0, -axisLength]}
        end={[0, 0, axisLength]}
        color="#7FAF7F"
        lineWidth={2}
        opacity={0.7}
        wobbleIntensity={0.012}
        seed={seedFromString("y-axis")}
        segments={24}
      />
      <BillboardText position={[0, 0, axisLength + 0.25]} color="#7FAF7F">
        |+i⟩
      </BillboardText>
      <BillboardText position={[0, 0, -axisLength - 0.25]} color="#7FAF7F">
        |-i⟩
      </BillboardText>

      {/* Z-axis (Mellow Blue) - vertical |0⟩ at top, |1⟩ at bottom */}
      <SketchyLine
        start={[0, -axisLength, 0]}
        end={[0, axisLength, 0]}
        color="#7A9FC7"
        lineWidth={2}
        opacity={0.7}
        wobbleIntensity={0.012}
        seed={seedFromString("z-axis")}
        segments={24}
      />
      <BillboardText position={[0, axisLength + 0.25, 0]} color="#7A9FC7">
        |0⟩
      </BillboardText>
      <BillboardText position={[0, -axisLength - 0.25, 0]} color="#7A9FC7">
        |1⟩
      </BillboardText>
    </group>
  );
};

// State point - simple wobbly sphere with outline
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
  const [currentPos, setCurrentPos] = useState<THREE.Vector3>(new THREE.Vector3(position.x, position.z, position.y));
  const targetPosRef = useRef<THREE.Vector3>(new THREE.Vector3(position.x, position.z, position.y));
  const isAnimatingRef = useRef(false);

  // Helper to spherically interpolate between two points on the unit sphere
  const slerpOnSphere = (current: THREE.Vector3, target: THREE.Vector3, t: number): THREE.Vector3 => {
    // Normalize to get points on unit sphere
    const currentNorm = current.clone().normalize();
    const targetNorm = target.clone().normalize();
    
    // Calculate angle between vectors
    const dot = currentNorm.dot(targetNorm);
    const theta = Math.acos(Math.max(-1, Math.min(1, dot)));
    
    // If angle is very small, use linear interpolation
    if (theta < 0.01) {
      return current.clone().lerp(target, t);
    }
    
    // Spherical interpolation
    const sinTheta = Math.sin(theta);
    const a = Math.sin((1 - t) * theta) / sinTheta;
    const b = Math.sin(t * theta) / sinTheta;
    
    const result = currentNorm.multiplyScalar(a).add(targetNorm.multiplyScalar(b));
    
    // Scale to match the average radius (should be ~1 for Bloch sphere)
    const avgRadius = (current.length() + target.length()) / 2;
    return result.multiplyScalar(avgRadius);
  };

  useFrame(() => {
    if (meshRef.current) {
      const targetPos = new THREE.Vector3(position.x, position.z, position.y);
      
      // Check if target has changed
      if (!targetPos.equals(targetPosRef.current)) {
        targetPosRef.current = targetPos.clone();
        isAnimatingRef.current = true;
      }
      
      const distance = meshRef.current.position.distanceTo(targetPos);
      const threshold = 0.001;
      
      // Check if we've reached the destination
      if (distance < threshold) {
        if (isAnimatingRef.current) {
          // Just reached destination - clear trail
          isAnimatingRef.current = false;
          trailRef.current = [];
          setTrailPoints([]);
        }
        // Snap to exact position
        meshRef.current.position.copy(targetPos);
        setCurrentPos(targetPos);
      } else {
        // Smooth animation to target position using spherical interpolation
        const newPos = slerpOnSphere(meshRef.current.position, targetPos, 0.1);
        meshRef.current.position.copy(newPos);
        setCurrentPos(newPos.clone());

        // Update trail only while animating
        if (trailEnabled && isAnimatingRef.current) {
          if (
            trailRef.current.length === 0 ||
            newPos.distanceTo(trailRef.current[trailRef.current.length - 1]) > 0.02
          ) {
            trailRef.current.push(newPos.clone());
            // Keep more points for smoother trail
            if (trailRef.current.length > 30) {
              trailRef.current.shift();
            }
            setTrailPoints([...trailRef.current]);
          }
        }
      }
    }
  });

  return (
    <group>
      {/* Trail - subtle grayscale */}
      {trailPoints.length > 1 && (
        <Line
          points={trailPoints}
          color="#888888"
          lineWidth={2}
          transparent
          opacity={0.3}
          depthTest={false}
          renderOrder={998}
        />
      )}

      {/* Straight line from origin - clean and crisp */}
      <Line
        points={[
          [0, 0, 0],
          [currentPos.x, currentPos.y, currentPos.z],
        ]}
        color="#444444"
        lineWidth={3.5}
        transparent
        opacity={0.8}
        depthTest={false}
        renderOrder={1000}
      />

      {/* Wobbly sphere with outline */}
      <WobblySphere position={currentPos} meshRef={meshRef} />
    </group>
  );
};

// Simple sphere with transparent glow outline
const WobblySphere = ({ 
  position, 
  meshRef 
}: { 
  position: THREE.Vector3;
  meshRef: React.RefObject<THREE.Mesh>;
}) => {
  return (
    <group>
      {/* Solid sphere */}
      <mesh ref={meshRef} position={[position.x, position.y, position.z]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial
          color="#333333"
          depthTest={false}
        />
      </mesh>

      {/* Transparent outline/glow */}
      <mesh position={[position.x, position.y, position.z]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial
          color="#666666"
          transparent
          opacity={0.2}
          depthTest={false}
        />
      </mesh>
    </group>
  );
};
