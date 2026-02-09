import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { generatePaperTexture } from "@/utils/textureUtils";
import {
  notebookSphereVertexShader,
  notebookSphereFragmentShader,
} from "@/shaders/sketchyLine";
import { colors } from "@/design/tokens";

interface NotebookSphereMaterialProps {
  color?: string;
  opacity?: number;
  paperTextureScale?: number;
  watercolorBleed?: number;
}

/**
 * Custom shader material for hand-drawn notebook sphere aesthetic
 */
export const NotebookSphereMaterial = ({
  color = colors.surface.tertiary,
  opacity = 0.15,
  paperTextureScale = 5.0,
  watercolorBleed = 0.03,
}: NotebookSphereMaterialProps) => {
  // Generate paper texture once
  const paperTexture = useMemo(() => generatePaperTexture(512), []);

  // Create shader material
  const materialRef = useMemo(() => {
    const colorObj = new THREE.Color(color);

    return new THREE.ShaderMaterial({
      vertexShader: notebookSphereVertexShader,
      fragmentShader: notebookSphereFragmentShader,
      uniforms: {
        baseColor: { value: colorObj },
        opacity: { value: opacity },
        paperTexture: { value: paperTexture },
        paperTextureScale: { value: paperTextureScale },
        watercolorBleed: { value: watercolorBleed },
        cameraPosition: { value: new THREE.Vector3() },
      },
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, [color, opacity, paperTexture, paperTextureScale, watercolorBleed]);

  // Update camera position for fresnel effect
  useFrame(({ camera }) => {
    materialRef.uniforms.cameraPosition.value.copy(camera.position);
  });

  return <primitive object={materialRef} attach="material" />;
};
