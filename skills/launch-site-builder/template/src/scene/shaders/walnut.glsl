// Procedural walnut grain. p is in metres on the desk plane (x along the desk, y across it).
// Returns sRGB colour; callers convert to linear.
float wn_hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float wn_noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = wn_hash(i);
  float b = wn_hash(i + vec2(1.0, 0.0));
  float c = wn_hash(i + vec2(0.0, 1.0));
  float d = wn_hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float wn_fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * wn_noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

vec3 walnutColor(vec2 p, out float grain) {
  // Fade high-frequency detail with distance so the grain never shimmers into stripes.
  float px = max(fwidth(p.x), fwidth(p.y));
  float ringsAmt = 1.0 - smoothstep(0.0025, 0.012, px);
  float fineAmt = 1.0 - smoothstep(0.0006, 0.004, px);
  float warp = wn_fbm(p * vec2(1.6, 5.0));
  float rings = sin(p.y * 58.0 + warp * 7.0 + wn_fbm(p * vec2(1.2, 8.0)) * 3.5);
  float g = mix(0.5, smoothstep(-0.7, 0.95, rings), ringsAmt);
  float fine = mix(0.5, wn_noise(vec2(p.x * 18.0, p.y * 520.0)), fineAmt);
  grain = g * 0.78 + fine * 0.22;
  vec3 dark = vec3(0.133, 0.094, 0.059);  // #22180F
  vec3 light = vec3(0.227, 0.165, 0.122); // #3A2A1F
  return mix(dark, light, 0.2 + grain * 0.6);
}
