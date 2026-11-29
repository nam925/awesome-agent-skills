// Shared vertex shader: view-space normal/position, object-space position, uv.
varying vec3 vNormalV;
varying vec3 vViewPos;
varying vec3 vLocal;
varying vec2 vUv;

void main() {
  vUv = uv;
  vLocal = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vViewPos = mv.xyz;
  vNormalV = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
