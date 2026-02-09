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
  renderOrder?: number;
  depthTest?: boolean;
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
  renderOrder,
  depthTest = false,
}: SketchyLineProps) => {
  // Generate wobbly line points (memoized for performance)
  const [startX, startY, startZ] = start;
  const [endX, endY, endZ] = end;

  const points = useMemo(
    () =>
      generateWobblyLine(
        [startX, startY, startZ],
        [endX, endY, endZ],
        segments,
        wobbleIntensity,
        seed,
      ),
    [startX, startY, startZ, endX, endY, endZ, segments, wobbleIntensity, seed],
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
      depthTest={depthTest}
      renderOrder={renderOrder ?? 999}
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
  filled?: boolean;
  fillColor?: string;
  fillOpacity?: number;
  renderOrder?: number;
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
  filled = false,
  fillColor = "#333333",
  fillOpacity = 0.8,
  renderOrder,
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

  // Create filled circle mesh if needed
  const fillGeometry = useMemo(() => {
    if (!filled) return null;
    const shape = new THREE.Shape();
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const wobble = Math.sin(angle * 8 + seed) * wobbleIntensity;
      const r = radius + wobble;
      pts.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r });
    }
    shape.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      shape.lineTo(pts[i].x, pts[i].y);
    }
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, [filled, radius, segments, wobbleIntensity, seed]);

  const circleRenderOrder = renderOrder ?? 999;

  return (
    <group position={position} rotation={rotation}>
      {/* Filled background if enabled */}
      {filled && fillGeometry && (
        <mesh geometry={fillGeometry} renderOrder={circleRenderOrder - 1}>
          <meshBasicMaterial
            color={fillColor}
            transparent
            opacity={fillOpacity}
            side={THREE.DoubleSide}
            depthTest={false}
          />
        </mesh>
      )}

      {/* Outline */}
      <Line
        points={points}
        color={color}
        lineWidth={lineWidth}
        transparent
        opacity={opacity}
        depthTest={false}
        renderOrder={circleRenderOrder}
      />
    </group>
  );
};
