// Dark walnut-toned room that catches a little of the cube's colour, more near the desk.
uniform vec3 uBase;   // linear #1C1612
uniform vec3 uColor;  // glow, linear
uniform float uSpill; // 0.06..0.10

varying vec3 vLocal;

void main() {
  float h = clamp((vLocal.y + 0.4) / 3.0, 0.0, 1.0);
  vec3 col = uBase * (0.55 + 0.45 * (1.0 - h));
  col = mix(col, uColor * 0.06, uSpill * (1.0 - h));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
