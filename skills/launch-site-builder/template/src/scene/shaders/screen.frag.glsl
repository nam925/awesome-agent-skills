// The cube's screen. The CanvasTexture encodes white = text, pure green = accent.
uniform sampler2D uMap;
uniform vec3 uColor;   // glow, linear
uniform float uOn;     // 0..1 brightness (load flicker)
uniform float uFlip;   // 0..1..0 vertical squash during content changes
uniform float uGrid;   // pixel grid strength

varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec3 vLocal;
varying vec2 vUv;

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 uv = vUv;
  float squash = max(0.02, 1.0 - uFlip);
  uv.y = (uv.y - 0.5) / squash + 0.5;
  vec4 tex = (uv.y < 0.0 || uv.y > 1.0) ? vec4(0.0) : texture2D(uMap, uv);

  float white = min(tex.r, tex.b);
  float accent = max(tex.g - white, 0.0);

  vec3 glass = vec3(0.006, 0.006, 0.007) + uColor * 0.025;
  vec3 col = glass + (vec3(0.92, 0.9, 0.86) * white + uColor * 1.8 * accent) * uOn;

  // 240 x 240 pixel grid.
  vec2 g = fract(vUv * 240.0);
  float grid = step(0.12, g.x) * step(0.12, g.y);
  col *= mix(1.0 - uGrid, 1.0, grid);

  // Rounded screen corners inside the bezel.
  float d = roundedBox(vUv - 0.5, vec2(0.5), 0.09);
  float mask = 1.0 - smoothstep(-0.004, 0.004, d);

  // Glass reflection: faint diagonal sheen.
  float sheen = smoothstep(0.55, 0.0, abs(vUv.x + vUv.y - 1.25)) * 0.025;
  col += vec3(sheen);

  gl_FragColor = vec4(col, mask);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
