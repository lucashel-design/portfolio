// GLSL shaders for the particle sphere. They run on the GPU, once per point
// (vertex shader) and once per pixel of each point (fragment shader).

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;   // 0 = full sphere, 1 = fully dispersed (driven by scroll)
  uniform float uPixelRatio;
  uniform float uSize;

  attribute vec3 aDirection; // random direction each point flies to
  attribute float aRandom;   // 0..1, gives every point its own rhythm
  attribute float aAccent;   // 1 for the few blue points, 0 otherwise

  varying float vAccent;
  varying float vAlpha;

  void main() {
    // Gentle breathing on the surface, different for every point.
    float wave = sin(uTime * 0.8 + aRandom * 6.2831) * 0.03;
    vec3 pos = position * (1.0 + wave);

    // Dispersion: points leave the sphere at different speeds.
    float spread = smoothstep(0.0, 1.0, uProgress * (0.6 + aRandom));
    pos += aDirection * spread * 2.5;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective: points further away are drawn smaller.
    gl_PointSize = uSize * uPixelRatio * (0.5 + aRandom) * (1.0 / -mvPosition.z);

    vAccent = aAccent;
    vAlpha = 1.0 - spread * 0.8;
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccent;

  varying float vAccent;
  varying float vAlpha;

  void main() {
    // Turn the square point into a soft round dot.
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // 0.75: dimmer than the text, so the headline always reads first.
    float alpha = smoothstep(0.5, 0.1, d) * vAlpha * 0.75;

    vec3 color = mix(uColor, uAccent, vAccent);
    gl_FragColor = vec4(color, alpha);
  }
`;
