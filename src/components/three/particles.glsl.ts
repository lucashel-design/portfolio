// GLSL shaders for the particle scene. They run on the GPU, once per point
// (vertex shader) and once per pixel of each point (fragment shader).
//
// Every point knows FOUR positions: on a sphere (the built-in `position`),
// on a ring, on a wave and in a scattered cloud. `uMorph`, driven by the
// scroll story (ADR 009), blends between them: 0 sphere → 1 ring → 2 wave
// → 3 cloud. The blending happens here, on the GPU, for all points at once.

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform float uSize;

  attribute vec3 aRing;
  attribute vec3 aWave;
  attribute vec3 aCloud;
  attribute float aRandom;   // 0..1, gives every point its own rhythm
  attribute float aAccent;   // 1 for the few blue points, 0 otherwise

  varying float vAccent;
  varying float vAlpha;

  // Blend factor for one step of the morph (0..1, eased).
  float step01(float m, float from) {
    return smoothstep(0.0, 1.0, clamp(m - from, 0.0, 1.0));
  }

  void main() {
    // Small per-point delay, so the shape changes like a flock, not a block.
    float m = clamp(uMorph * 1.15 - aRandom * 0.45, 0.0, 3.0);

    vec3 pos = mix(position, aRing, step01(m, 0.0));
    pos = mix(pos, aWave, step01(m, 1.0));
    pos = mix(pos, aCloud, step01(m, 2.0));

    // The wave moves only while the points are (mostly) on it.
    float onWave = 1.0 - min(abs(m - 2.0), 1.0);
    pos.y += sin(pos.x * 3.0 + uTime * 1.2) * 0.12 * onWave;

    // Gentle breathing, different for every point.
    pos *= 1.0 + sin(uTime * 0.8 + aRandom * 6.2831) * 0.03;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective: points further away are drawn smaller.
    gl_PointSize = uSize * uPixelRatio * (0.5 + aRandom) * (1.0 / -mvPosition.z);

    vAccent = aAccent;
    // The cloud is sparser and dimmer, so the text on top stays readable.
    vAlpha = 1.0 - step01(m, 2.0) * 0.55;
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
