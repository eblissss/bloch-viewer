import * as THREE from "three";

/**
 * Generate a paper texture using Canvas API
 * Returns a THREE.CanvasTexture with warm paper grain
 */
export const generatePaperTexture = (size: number = 512): THREE.CanvasTexture => {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  // Base color - warm cream paper
  ctx.fillStyle = "#FAF9F6";
  ctx.fillRect(0, 0, size, size);

  // Add grain using noise
  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    // Generate pseudo-random noise
    const noise = (Math.random() - 0.5) * 20;
    
    data[i] += noise;     // R
    data[i + 1] += noise; // G
    data[i + 2] += noise; // B
    // Alpha stays at 255
  }

  ctx.putImageData(imageData, 0, 0);

  // Add subtle variations (fibers)
  ctx.globalAlpha = 0.03;
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const length = Math.random() * 15 + 5;
    const angle = Math.random() * Math.PI * 2;

    ctx.strokeStyle = Math.random() > 0.5 ? "#D4D2CC" : "#9C9B96";
    ctx.lineWidth = Math.random() * 0.5 + 0.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;

  return texture;
};
