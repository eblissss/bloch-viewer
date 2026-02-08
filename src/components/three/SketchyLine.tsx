import { useMemo } from "react";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { generateWobblyLine } from "@/utils/noiseUtils";

interface SketchyLineProps {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  lineWidth?: number;
  opacity?: number;
  segments?: number;
  wobbleIntensity?: number;
  seed?: number;
  dashed?: boolean;
}

/**
 * A hand-drawn style line component with organic wobble
 */
export const SketchyLine = ({
  start,
  end,
  color,
  lineWidth = 2,
  opacity = 1,
  segments = 20,
  wobbleIntensity = 0.015,
  seed = 0,
  dashed = false,
}: SketchyLineProps) => {
  // Generate wobbly line points (memoized for performance)
  const points = useMemo(
    () => generateWobblyLine(start, end, segments, wobbleIntensity, seed),
    [start[0], start[1], start[2], end[0], end[1], end[2], segments, wobbleIntensity, seed]
  );

  return (
    <Line
      points={points}
      color={color}
      lineWidth={lineWidth}
      transparent
      opacity={opacity}
      dashed={dashed}
      dashScale={dashed ? 10 : undefined}
      dashSize={dashed ? 0.05 : undefined}
      gapSize={dashed ? 0.05 : undefined}
      depthTest={false}
      renderOrder={999}
    />
  );
};

interface SketchyCircleProps {
  radius: number;
  color: string;
  lineWidth?: number;
  opacity?: number;
  segments?: number;
  wobbleIntensity?: number;
  seed?: number;
  rotation?: [number, number, number];
  position?: [number, number, number];
}

/**
 * A hand-drawn style circle
 */
export const SketchyCircle = ({
  radius,
  color,
  lineWidth = 2,
  opacity = 1,
  segments = 64,
  wobbleIntensity = 0.01,
  seed = 0,
  rotation = [0, 0, 0],
  position = [0, 0, 0],
}: SketchyCircleProps) => {
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      // Add subtle wobble to radius
      const wobble = Math.sin(angle * 8 + seed) * wobbleIntensity;
      const r = radius + wobble;
      pts.push(new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r));
    }
    return pts;
  }, [radius, segments, wobbleIntensity, seed]);

  return (
    <group position={position} rotation={rotation}>
      <Line
        points={points}
        color={color}
        lineWidth={lineWidth}
        transparent
        opacity={opacity}
        depthTest={false}
        renderOrder={999}
      />
    </group>
  );
};
