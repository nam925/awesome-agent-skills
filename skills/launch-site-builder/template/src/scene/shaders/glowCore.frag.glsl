// Frosted glowing body: fresnel-weighted inner light, slight bottom-to-top gradient,
// optional 0.4 Hz breathing (off in reduced motion).
uniform vec3 uColor;      // linear
uniform float uIntensity; // 0..~1.3 (load moment, idle, hover)
uniform float uTime;
uniform float uBreath;    // 0 or 1
uniform float uSize;

varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec3 vLocal;
varying vec2 vUv;

void main() {
  vec3 n = normalize(vNormalV);
  vec3 v = normalize(-vViewPos);
  float fres = 1.0 - clamp(abs(dot(n, v)), 0.0, 1.0);
  float h = clamp(vLocal.y / uSize + 0.5, 0.0, 1.0);
  float breath = 1.0 + uBreath * 0.04 * sin(uTime * 6.2831853 * 0.4);
  vec3 col = uColor * (0.5 + 1.25 * pow(fres, 2.5)) * (0.82 + 0.3 * h);
  col *= uIntensity * breath;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
