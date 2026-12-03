/**
 * GRAPH 04 — the quant surface behind the hero.
 *
 * A parametric lattice, not a plot. It is generated entirely from the sine
 * terms below and reads no data of any kind, so it cannot imply a measurement,
 * a distribution or a result. Keep it that way: the moment this is fed real or
 * real-looking numbers it becomes a claim.
 */

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform vec2 uExtent;

  varying float vHeight;
  varying float vFalloff;

  /* Three interfering waves at incommensurate frequencies, so the surface
     never visibly repeats within a session. */
  float surface(vec2 p, float t) {
    return sin(p.x * 0.45 + t * 0.25) * 0.55
         + cos(p.y * 0.60 - t * 0.18) * 0.40
         + sin((p.x + p.y) * 0.30 + t * 0.12) * 0.30;
  }

  void main() {
    vec3 pos = position;
    float h = surface(pos.xy, uTime);

    /* Radial settle: the lattice flattens toward its edges so it dissolves
       into the field instead of ending on a hard rectangle. */
    vec2 n = pos.xy / uExtent;
    float falloff = 1.0 - smoothstep(0.55, 1.0, length(n));

    pos.z += h * uAmp * falloff;

    vHeight = h;
    vFalloff = falloff;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uColorLow;
  uniform vec3 uColorHigh;
  uniform float uOpacity;

  varying float vHeight;
  varying float vFalloff;

  void main() {
    /* Height selects between the two accents, so the ridges read as a
       different register from the troughs without a second draw call. */
    float t = clamp(vHeight * 0.5 + 0.5, 0.0, 1.0);
    vec3 color = mix(uColorLow, uColorHigh, t);

    float alpha = uOpacity * vFalloff * (0.35 + t * 0.65);
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(color, alpha);
    /* The uniforms are linear; without this the inks print darker than the
       tokens they are taken from. */
    #include <colorspace_fragment>
  }
`;
