// Data path tube: faint base line with a travelling packet of light.
uniform vec3 uColor;
uniform float uPacket;   // 0..1 along the path
uniform float uOpacity;  // station visibility

varying vec2 vUv;

void main() {
  float d = vUv.x - uPacket;
  float packet = exp(-d * d / 0.0016);
  float trail = (d < 0.0) ? exp(d / 0.12) * 0.35 : 0.0; // lit trail behind the packet
  float a = (0.15 + trail + packet) * uOpacity;
  vec3 col = uColor * (0.6 + packet * 2.2) * a;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
