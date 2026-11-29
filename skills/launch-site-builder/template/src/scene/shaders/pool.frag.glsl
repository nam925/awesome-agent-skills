// Additive pool of coloured light on the desk around the cube.
uniform vec3 uColor;
uniform float uIntensity;
uniform float uRadius;  // 0..1 (load moment spreads it)
uniform vec2 uOffset;   // shifts with tilt

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0 - uOffset;
  float d = length(p) / max(uRadius, 0.001);
  float a = exp(-d * d * 4.0) * 0.6 + exp(-d * d * 16.0) * 0.32;
  // Fade to zero before the plane's square edge, which otherwise shows as a
  // straight horizon line behind the cube in low, close shots.
  vec2 e = abs(vUv - 0.5) * 2.0;
  a *= 1.0 - smoothstep(0.7, 0.99, max(e.x, e.y));
  vec3 col = uColor * a * uIntensity;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
