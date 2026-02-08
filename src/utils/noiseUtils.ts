/**
 * Noise utility functions for hand-drawn aesthetic
 * Used to generate organic wobble and texture variations
 */

/**
 * Simple 2D Perlin-like noise function
 * Returns value between -1 and 1
 */
export const noise2D = (x: number, y: number): number => {
  // Simple pseudo-random noise using sine
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return (n - Math.floor(n)) * 2 - 1;
};

/**
 * Fractal Brownian Motion - layered noise for more organic results
 */
export const fbm = (
  x: number,
  y: number,
  octaves: number = 3,
  persistence: number = 0.5,
): number => {
  let total = 0;
  let frequency = 1;
  let amplitude = 1;
  let maxValue = 0;

  for (let i = 0; i < octaves; i++) {
    total += noise2D(x * frequency, y * frequency) * amplitude;
    maxValue += amplitude;
    amplitude *= persistence;
    frequency *= 2;
  }

  return total / maxValue;
};

/**
 * Generate wobble offset for a point along a line
 * @param t - Parameter along line (0-1)
 * @param seed - Random seed for variety
 * @param intensity - Wobble strength
 * @param frequency - How often the line wobbles
 */
export const getWobbleOffset = (
  t: number,
  seed: number,
  intensity: number = 0.5,
  frequency: number = 20,
): number => {
  return fbm(t * frequency + seed, seed, 3, 0.5) * intensity;
};

/**
 * Generate a wobbled version of a straight line
 * @param start - Start point [x, y, z]
 * @param end - End point [x, y, z]
 * @param segments - Number of segments
 * @param wobbleIntensity - Overall wobble strength
 * @param seed - Random seed
 */
export const generateWobblyLine = (
  start: [number, number, number],
  end: [number, number, number],
  segments: number = 20,
  wobbleIntensity: number = 0.015,
  seed: number = 0,
): [number, number, number][] => {
  const points: [number, number, number][] = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;

    // Linear interpolation
    const x = start[0] + (end[0] - start[0]) * t;
    const y = start[1] + (end[1] - start[1]) * t;
    const z = start[2] + (end[2] - start[2]) * t;

    // Calculate perpendicular direction for wobble
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const dz = end[2] - start[2];
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (len > 0.0001) {
      // Get perpendicular vector (simplified for 3D)
      let perpX = -dy;
      let perpY = dx;
      let perpZ = 0;
      const perpLen = Math.sqrt(perpX * perpX + perpY * perpY + perpZ * perpZ);

      if (perpLen > 0.0001) {
        perpX /= perpLen;
        perpY /= perpLen;
        perpZ /= perpLen;

        // Apply wobble in perpendicular direction
        const wobble1 = getWobbleOffset(t, seed, wobbleIntensity, 20);
        const wobble2 = getWobbleOffset(t, seed + 100, wobbleIntensity, 18);

        points.push([
          x + perpX * wobble1,
          y + perpY * wobble1,
          z + perpZ * wobble2,
        ]);
      } else {
        points.push([x, y, z]);
      }
    } else {
      points.push([x, y, z]);
    }
  }

  return points;
};

/**
 * Generate wobbled circle points
 */
export const generateWobblyCircle = (
  radius: number,
  segments: number = 64,
  wobbleIntensity: number = 0.01,
  seed: number = 0,
): [number, number, number][] => {
  const points: [number, number, number][] = [];

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const wobble = getWobbleOffset(i / segments, seed, wobbleIntensity, 15);

    const r = radius + wobble;
    points.push([Math.cos(angle) * r, 0, Math.sin(angle) * r]);
  }

  return points;
};

/**
 * Generate random seed from string (for consistent randomness per object)
 */
export const seedFromString = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash) % 10000;
};
