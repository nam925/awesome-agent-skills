// Reset reminder ring on the desk: additive, opacity driven from JS.
uniform vec3 uColor;
uniform float uOpacity;

void main() {
  gl_FragColor = vec4(uColor * 1.6 * uOpacity, 1.0);
  #include <colorspace_fragment>
}
