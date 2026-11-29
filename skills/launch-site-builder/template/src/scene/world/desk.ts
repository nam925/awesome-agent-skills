// Walnut desk, front edge, glow pool and (mobile) contact shadow.
import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  WebGLRenderTarget,
  type WebGLRenderer,
} from 'three';
import type { Quality } from '../quality';
import vert from '../shaders/common.vert.glsl?raw';
import walnut from '../shaders/walnut.glsl?raw';
import poolFrag from '../shaders/pool.frag.glsl?raw';
import { contactShadowTexture } from '../textures/plates';

export const DESK_W = 2.76;
export const DESK_D = 1.44;
/** Desk runs from z = -1.2 (against the back wall) to z = 1.8 (past every camera). */
export const DESK_Z = 0;
/** The room's base colour (#1C1612) in linear light, for fading the far desk into it. */
const ROOM_LINEAR = 'vec3(0.0116, 0.0080, 0.0060)';

export interface Desk {
  meshes: Mesh[];
  pool: Mesh;
  poolUniforms: ShaderMaterial['uniforms'];
  dispose(): void;
}

/**
 * Desktop: grain computed per pixel inside a matte Lambert material (lit by the
 * cube's point light, receives the key shadow). Matte avoids a grey specular sheen
 * at grazing camera angles, and is cheaper than a PBR material.
 */
function proceduralDeskMaterial() {
  const mat = new MeshLambertMaterial({ color: 0xffffff });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vDeskPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDeskPos = position.xy;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vDeskPos;\n${walnut}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float wnGrain;
        vec3 wn = walnutColor(vDeskPos, wnGrain);
        diffuseColor.rgb *= pow(wn, vec3(2.2));`,
      )
      // Fade the far desk into the room so there is no hard horizon line behind
      // the cube (local y grows towards the back wall; the cube sits at y = 0.3).
      .replace(
        '#include <tonemapping_fragment>',
        `float wnFar = 0.0; // v3: the desk has a real back edge in front of the window
        gl_FragColor.rgb = mix(gl_FragColor.rgb, ${ROOM_LINEAR}, wnFar);
        #include <tonemapping_fragment>`,
      );
  };
  mat.customProgramCacheKey = () => 'walnut-desk';
  return mat;
}

/** Mobile: render the same grain once into a texture, then use an unlit material. */
function bakedDeskMaterial(renderer: WebGLRenderer) {
  const size = 512;
  const rt = new WebGLRenderTarget(size, size / 2);
  rt.texture.colorSpace = SRGBColorSpace;
  const bakeMat = new ShaderMaterial({
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `varying vec2 vUv;\n${walnut}
      void main(){
        vec2 p = (vUv - 0.5) * vec2(${DESK_W.toFixed(1)}, ${DESK_D.toFixed(1)});
        float g;
        vec3 c = walnutColor(p, g);
        // Bake a soft key-light falloff and a dim room level.
        float light = 0.62 + 0.38 * exp(-dot(p * vec2(0.8, 1.6), p * vec2(0.8, 1.6)));
        // Far edge fades towards the room (no hard horizon); p.y grows towards the wall.
        float far = 0.0;
        // (0.2 sRGB x the material's 0.34 tint lands on the room's base level.)
        gl_FragColor = vec4(mix(c * light, vec3(0.2, 0.17, 0.15), far), 1.0);
      }`,
  });
  const quad = new Mesh(new PlaneGeometry(2, 2), bakeMat);
  const s = new Scene();
  s.add(quad);
  const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const prev = renderer.getRenderTarget();
  renderer.setRenderTarget(rt);
  renderer.render(s, cam);
  renderer.setRenderTarget(prev);
  quad.geometry.dispose();
  bakeMat.dispose();
  return { material: new MeshBasicMaterial({ map: rt.texture, color: new Color(0.34, 0.32, 0.31) }), rt };
}

export function createDesk(q: Quality, renderer: WebGLRenderer, glowColor: Color): Desk {
  const meshes: Mesh[] = [];
  let bakedRt: WebGLRenderTarget | undefined;

  let topMat: MeshLambertMaterial | MeshBasicMaterial;
  if (q.bakedDesk) {
    const baked = bakedDeskMaterial(renderer);
    topMat = baked.material;
    bakedRt = baked.rt;
  } else {
    topMat = proceduralDeskMaterial();
  }
  const top = new Mesh(new PlaneGeometry(DESK_W, DESK_D), topMat);
  top.rotation.x = -Math.PI / 2;
  top.position.z = DESK_Z;
  top.receiveShadow = q.shadows;
  top.name = 'deskTop';
  meshes.push(top);

  // Front edge: thin bevelled slab that catches rim light in wide shots.
  const edgeMat = new MeshStandardMaterial({ color: new Color('#2a1d14'), roughness: 0.5, envMapIntensity: 0.3 });
  const edge = new Mesh(new BoxGeometry(DESK_W, 0.03, 0.02), edgeMat);
  edge.position.set(0, -0.015, DESK_Z + DESK_D / 2);
  meshes.push(edge);

  // Glow pool (additive). On desktop the point light also lights the desk.
  const poolUniforms = {
    uColor: { value: glowColor },
    uIntensity: { value: q.bakedDesk ? 0.55 : 0.32 },
    uRadius: { value: 1 },
    uOffset: { value: [0, 0] as [number, number] },
  };
  const pool = new Mesh(
    new PlaneGeometry(0.62, 0.62),
    new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: poolFrag,
      uniforms: poolUniforms,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.0006;
  pool.renderOrder = 1;
  pool.name = 'glowPool';
  meshes.push(pool);

  if (!q.shadows) {
    const shadow = new Mesh(
      new PlaneGeometry(0.11, 0.11),
      new MeshBasicMaterial({ map: contactShadowTexture(), transparent: true, depthWrite: false, opacity: 0.9 }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.0009;
    shadow.renderOrder = 1;
    shadow.name = 'contactShadow';
    meshes.push(shadow);
  }

  return {
    meshes,
    pool,
    poolUniforms,
    dispose() {
      for (const m of meshes) {
        m.geometry.dispose();
        const mat = m.material as MeshBasicMaterial;
        mat.map?.dispose();
        mat.dispose();
      }
      bakedRt?.dispose();
    },
  };
}
