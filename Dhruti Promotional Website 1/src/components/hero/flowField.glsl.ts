/**
 * The hero flow field.
 *
 * Particles travel left to right across a band. Their position along that band
 * *is* their state, so the visual literally renders the value proposition:
 *
 *   raw market data  →  algorithm  →  execution
 *   high-entropy scatter → coherent rotating lattice → ordered discrete ticks
 *
 * One instanced draw call, one shader, no post-processing. Everything below is
 * arithmetic on a per-particle seed, so cost scales only with particle count.
 */

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uFlow;
  uniform vec2  uMouse;
  uniform float uMouseStrength;
  uniform float uSize;
  uniform float uDpr;
  uniform float uWidth;
  uniform float uHeight;

  attribute float aSeed;
  attribute float aLane;
  attribute float aOffset;

  varying float vProgress;
  varying float vAlpha;

  vec3 hash31(float p) {
    vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xxy + p3.yzz) * p3.zyx);
  }

  void main() {
    // Progress across the band, wrapped. uFlow is advanced by time and scroll.
    float p = fract(aOffset + uFlow);
    vProgress = p;

    vec3 rnd = hash31(aSeed * 91.7);

    // --- Zone A — market data: high entropy, constant drift, no structure.
    vec3 chaos;
    chaos.y = (rnd.x - 0.5) * uHeight;
    chaos.z = (rnd.y - 0.5) * uHeight * 0.55;
    chaos.y += sin(uTime * 0.6 + aSeed * 40.0) * 0.16;
    chaos.z += cos(uTime * 0.5 + aSeed * 27.0) * 0.16;

    // --- Zone B — algorithm: particles resolve onto a rotating lattice.
    float angle = aLane * 0.7854 + uTime * 0.22;
    float radius = uHeight * 0.30 * (0.42 + 0.58 * rnd.z);
    vec3 lattice = vec3(0.0, sin(angle) * radius, cos(angle) * radius);

    // --- Zone C — execution: collapsed to evenly spaced slots, pulsing live.
    float slot = floor(aLane);
    vec3 executed = vec3(0.0, (slot / 7.0 - 0.5) * uHeight * 0.58, 0.0);
    executed.y += sin(uTime * 2.6 + slot * 1.7) * 0.035;

    // Non-overlapping blend windows, so the three weights always sum to 1.
    float kA = 1.0 - smoothstep(0.18, 0.46, p);
    float kC = smoothstep(0.58, 0.86, p);
    float kB = 1.0 - kA - kC;

    vec3 pos = chaos * kA + lattice * kB + executed * kC;
    pos.x = (p - 0.5) * uWidth;

    // Cursor repulsion. Falls off fast so it reads as a local disturbance in
    // the field rather than a global warp.
    vec2 delta = pos.xy - uMouse;
    float dist = length(delta);
    pos.xy += normalize(delta + 1e-5) * uMouseStrength * exp(-dist * dist * 0.30);

    // Fade at both edges so particles never pop in or out.
    vAlpha = smoothstep(0.0, 0.07, p) * (1.0 - smoothstep(0.80, 0.98, p));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = uSize * uDpr * (6.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const fragmentShader = /* glsl */ `
  precision mediump float;

  uniform vec3 uColorData;
  uniform vec3 uColorAlgo;
  uniform vec3 uColorExec;
  uniform float uIntensity;

  varying float vProgress;
  varying float vAlpha;

  void main() {
    // Round the point sprite and soften its edge.
    vec2 uv = gl_PointCoord - 0.5;
    float d = dot(uv, uv);
    if (d > 0.25) discard;
    float soft = 1.0 - smoothstep(0.06, 0.25, d);

    // Colour follows the same three-zone story as position.
    vec3 c = mix(uColorData, uColorAlgo, smoothstep(0.14, 0.50, vProgress));
    c = mix(c, uColorExec, smoothstep(0.56, 0.90, vProgress));

    // uIntensity drops once the hero hands off, so the field keeps running
    // behind the later scenes without competing with their type.
    gl_FragColor = vec4(c, soft * vAlpha * 0.85 * uIntensity);
  }
`;
