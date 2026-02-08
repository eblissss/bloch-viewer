/**
 * GLSL shaders for hand-drawn sketchy lines
 * Creates organic, notebook-style line rendering
 */

export const sketchyLineVertexShader = `
varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vUv = uv;
  vPosition = position;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const sketchyLineFragmentShader = `
uniform vec3 lineColor;
uniform float opacity;
uniform float lineWidth;

varying vec2 vUv;
varying vec3 vPosition;

// Simple noise function
float noise(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
  // Create subtle texture along the line (simulating pen pressure variation)
  float texNoise = noise(vPosition.xy * 50.0);
  float lineTexture = mix(0.88, 1.0, texNoise);
  
  // Occasional ink pooling effect (darker spots)
  float pooling = smoothstep(0.94, 1.0, texNoise) * 0.2;
  
  // Slight opacity variation along line length
  float lengthFade = smoothstep(0.0, 0.03, vUv.x) * smoothstep(1.0, 0.97, vUv.x);
  
  float finalOpacity = opacity * (lineTexture + pooling) * lengthFade;
  
  gl_FragColor = vec4(lineColor, finalOpacity);
}
`;

export const notebookSphereVertexShader = `
varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUv;

void main() {
  vNormal = normalize(normalMatrix * normal);
  vPosition = position;
  vUv = uv;
  
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const notebookSphereFragmentShader = `
uniform vec3 baseColor;
uniform float opacity;
uniform sampler2D paperTexture;
uniform float paperTextureScale;
uniform float watercolorBleed;

varying vec3 vNormal;
varying vec3 vPosition;
varying vec2 vUv;

// Simplified noise function
float noise(vec3 p) {
  return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453);
}

// Fractal Brownian Motion for organic variation
float fbm(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  float frequency = 1.0;
  
  for(int i = 0; i < 3; i++) {
    value += amplitude * noise(p * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  
  return value;
}

void main() {
  // Paper texture
  vec2 paperUV = vPosition.xy * paperTextureScale;
  float paper = texture2D(paperTexture, paperUV).r;
  
  // Subtle watercolor-like color variation
  float colorVar = fbm(vPosition * 3.5);
  vec3 color = baseColor + vec3(colorVar * watercolorBleed);
  
  // Edge darkening (hand-drawn contour effect)
  vec3 viewDirection = normalize(cameraPosition - vPosition);
  float fresnel = pow(1.0 - abs(dot(vNormal, viewDirection)), 2.5);
  color = mix(color, color * 0.65, fresnel * 0.35);
  
  // Apply paper grain
  color *= mix(0.94, 1.06, paper);
  
  gl_FragColor = vec4(color, opacity);
}
`;
