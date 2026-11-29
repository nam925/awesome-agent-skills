// One renderer, one scene, one persistent world (build-threejs-scroll-worlds).
// The caller drives frame() from the shared gsap.ticker.
import {
  ACESFilmicToneMapping,
  FogExp2,
  Color,
  Mesh,
  type Object3D,
  PCFShadowMap,
  PlaneGeometry,
  Raycaster,
  Scene,
  SRGBColorSpace,
  type SpriteMaterial,
  Vector2,
  WebGLRenderer,
} from 'three';
import { glowLinear, type RGB } from '../motion/glow';
import { CameraRig } from './camera';
import { Governor, qualityFor, type Tier } from './quality';
import type { Layout } from './state';
import { worldAt } from './world-state';
import { createCube } from './world/cube';
import { createDesk } from './world/desk';
import { createLights } from './world/lights';
import { createPath } from './world/path';
import { createRoom, createStudioEnvironment } from './world/room';
import { createOffice } from './world/office';
import { createPost } from './post';
import { PATH_STEPS } from '../content/chapters';

export interface FrameInput {
  /** Smoothed fractional chapter (render state). */
  c: number;
  layout: Layout;
  dt: number;
  time: number;
  hover: boolean;
  /** Load moment: screen brightness, glow core level, pool radius (0..1). */
  wake: { screen: number; core: number; pool: number };
  /** 0..1, sweeps the glow back to mint after a successful signup. */
  flash: number;
  reduceMotion: boolean;
  parallax: [number, number];
}

export interface SceneInfo {
  tier: Tier;
  dpr: number;
  bloom: boolean;
  shadows: boolean;
  calls: number;
  triangles: number;
  fps: number;
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/** Yields to the event loop (scheduler.yield where available). */
function yieldToMain(): Promise<void> {
  const s = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (s?.yield) return s.yield();
  return new Promise((r) => setTimeout(r, 0));
}

export async function createScene(canvas: HTMLCanvasElement, tier: Tier) {
  const q = qualityFor(tier);
  const renderer = new WebGLRenderer({
    canvas,
    antialias: q.antialias,
    alpha: false,
    powerPreference: 'high-performance',
    stencil: false,
  });
  let dpr = Math.min(window.devicePixelRatio || 1, q.dprCap);
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight, false);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(new Color('#1C1612'));
  renderer.shadowMap.enabled = q.shadows;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.info.autoReset = false;

  const scene = new Scene();
  const rig = new CameraRig((canvas.clientWidth || innerWidth) / (canvas.clientHeight || innerHeight));

  // Build in stages, yielding to the main thread between them, so scrolling and
  // input stay responsive while the world is assembled (no single long task).
  await yieldToMain();
  performance.mark('tkm:stage-env');
  // Phones skip the reflection environment (its prefiltering is the largest
  // start-up task); their materials are set up to read without it.
  const env = q.tier === 'desktop' ? createStudioEnvironment(renderer) : null;
  scene.environment = env?.texture ?? null;
  await yieldToMain();
  performance.mark('tkm:stage-cube');
  const cube = createCube(q);
  const glowColor = cube.uniforms.color;
  const room = createRoom(glowColor);
  const office = createOffice(q);
  scene.fog = new FogExp2(new Color('#120e0c'), 0.085);
  await yieldToMain();
  performance.mark('tkm:stage-desk');
  const desk = createDesk(q, renderer, glowColor);
  await yieldToMain();
  performance.mark('tkm:stage-path');
  const lights = createLights(q, glowColor);
  const path = createPath(q, glowColor);
  await yieldToMain();
  performance.mark('tkm:stage-done');

  scene.add(office.group, cube.rig, cube.ring, path.group, ...desk.meshes, ...lights.all);
  if (q.shadows) for (const m of cube.shadowCasters) m.castShadow = true;

  const contact = desk.meshes.find((m) => m.name === 'contactShadow');

  let post = q.bloom ? createPost(renderer, scene, rig.camera, canvas.clientWidth, canvas.clientHeight) : null;
  post?.setSize(canvas.clientWidth || innerWidth, canvas.clientHeight || innerHeight, dpr);

  const governor = new Governor(q, dpr, (step) => {
    if (step.kind === 'dpr') {
      dpr = step.value;
      renderer.setPixelRatio(dpr);
      resize();
    } else if (step.kind === 'bloom') {
      post?.dispose();
      post = null;
      (cube.halo.material as { opacity: number }).opacity = 0.85;
    } else if (step.kind === 'shadows') {
      // Turning shadows off would change every shader's defines and recompile them
      // all (a >1 s freeze). Instead the shadow map updates every third frame.
      renderer.shadowMap.autoUpdate = false;
      shadowEvery = 3;
    }
  });

  // Screen state, flip transition and blink bookkeeping.
  let screenKey = '';
  let pendingScreen: ReturnType<typeof worldAt>['screen'] | null = null;
  let flipT = -1;
  let blinkT = -1;
  let lastPacket = 0;
  let sinceDraw = 1;
  let shadowEvery = 1;
  let frameNo = 0;
  const lin: RGB = [0, 0, 0];

  function resize() {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    rig.setAspect(w / h);
    post?.setSize(w, h, dpr);
  }

  function frame(f: FrameInput) {
    const s = worldAt(f.c, f.layout);

    // Glow colour (OKLab ramp), swept back towards mint by the success flash.
    const g = s.glow * (1 - f.flash);
    glowLinear(g, lin);
    glowColor.setRGB(lin[0], lin[1], lin[2]);
    lights.glow.color.copy(glowColor);

    // Blink when the data packet reaches a station.
    for (const step of PATH_STEPS) {
      if ((lastPacket < step.at && s.packet >= step.at) || (lastPacket > step.at && s.packet <= step.at)) blinkT = 0;
    }
    lastPacket = s.packet;
    let blink = 0;
    if (blinkT >= 0 && !f.reduceMotion) {
      blinkT += f.dt;
      blink = blinkT < 0.15 ? blinkT / 0.15 : Math.max(0, 1 - (blinkT - 0.15) / 0.45);
      if (blinkT > 0.6) blinkT = -1;
    }

    const intensity = s.glowIntensity * f.wake.core * (f.hover ? 1.12 : 1) * (1 + 0.45 * blink);
    cube.uniforms.core.uIntensity.value = intensity;
    cube.uniforms.core.uTime.value = f.time;
    cube.uniforms.core.uBreath.value = f.reduceMotion ? 0 : 1;
    lights.glow.intensity = 0.045 * intensity;
    const haloMat = cube.halo.material as SpriteMaterial;
    haloMat.color.copy(glowColor); // SpriteMaterial copies colours on construction, so sync each frame
    haloMat.opacity = (post ? 0.35 : 0.85) * intensity;

    // Cube transform.
    cube.rig.rotation.set(s.cube.rotX, s.cube.rotY, s.cube.rotZ);
    cube.rig.position.y = 0.037 + s.cube.lift;

    // Pool follows the tilt; fades as the cube lifts away.
    desk.poolUniforms.uRadius.value = 0.15 + 0.85 * f.wake.pool;
    const off = desk.poolUniforms.uOffset.value as [number, number];
    off[0] = -Math.sin(s.cube.rotZ) * 0.12;
    off[1] = -Math.sin(s.cube.rotX) * 0.12;
    const liftFade = 1 - Math.min(1, s.cube.lift / 0.04) * 0.55;
    desk.poolUniforms.uIntensity.value = (q.bakedDesk ? 0.5 : 0.24) * intensity * liftFade;
    if (contact) (contact.material as { opacity: number }).opacity = 0.9 * (1 - Math.min(1, s.cube.lift / 0.03));

    // Screen: redraw on change; flip (220 ms, ease in-out) when its layout changes.
    cube.uniforms.screen.uOn.value = f.wake.screen;
    if (s.screen.key !== screenKey) {
      if (screenKey === '' || f.reduceMotion) {
        cube.screen.draw(s.screen);
        flipT = -1;
      } else {
        pendingScreen = s.screen;
        flipT = 0;
      }
      screenKey = s.screen.key;
    } else if (flipT < 0) {
      // Counting numbers: redraw at most 15 times a second (each redraw re-uploads the texture).
      sinceDraw += f.dt;
      if (sinceDraw >= 1 / 15 && cube.screen.draw(s.screen)) sinceDraw = 0;
    } else {
      pendingScreen = s.screen;
    }
    if (flipT >= 0) {
      flipT += f.dt;
      const t = Math.min(1, flipT / 0.22);
      if (t >= 0.5 && pendingScreen) {
        cube.screen.draw(pendingScreen);
        pendingScreen = null;
      }
      cube.uniforms.screen.uFlip.value = Math.sin(Math.PI * easeInOut(t));
      if (t >= 1) {
        flipT = -1;
        cube.uniforms.screen.uFlip.value = 0;
      }
    }

    // Reset reminder ring: 2.4 s pulse, scale 1 -> 1.18, opacity 0.9 -> 0, sine in-out.
    if (s.resetPulse) {
      if (f.reduceMotion) {
        cube.ring.scale.setScalar(1);
        cube.uniforms.ring.uOpacity.value = 0.5;
      } else {
        const phase = (f.time % 2.4) / 2.4;
        const e = 0.5 - 0.5 * Math.cos(Math.PI * phase);
        cube.ring.scale.setScalar(1 + 0.18 * e);
        cube.uniforms.ring.uOpacity.value = 0.9 * (1 - e);
      }
      cube.ring.visible = true;
    } else {
      cube.ring.visible = false;
    }

    path.update(s.stations, s.packet, glowColor);
    office.update(f.time, f.reduceMotion, renderer.domElement.height);

    rig.parallax = f.parallax;
    rig.apply(s.camera);

    renderer.info.reset();
    if (shadowEvery > 1 && ++frameNo % shadowEvery === 0) renderer.shadowMap.needsUpdate = true;
    if (post) post.render();
    else renderer.render(scene, rig.camera);

    governor.sample(f.dt * 1000);
    return s;
  }

  const raycaster = new Raycaster();
  const ndc = new Vector2();
  function hitCube(x: number, y: number) {
    ndc.set(x, y);
    raycaster.setFromCamera(ndc, rig.camera);
    return raycaster.intersectObject(cube.proxy, false).length > 0;
  }

  /** Compile all shaders behind the poster so the first scroll never stutters. */
  async function warmUp(f: FrameInput) {
    rig.apply(worldAt(f.c, f.layout).camera);
    // Upload the office's textures now: objects outside the opening shot would
    // otherwise upload them mid-scroll, the first time they come into view.
    for (const t of office.textures()) renderer.initTexture(t);
    // compile() only visits visible objects; show everything that appears later
    // (path stations, reset ring) so no shader compiles mid-scroll.
    const hidden = [path.group, cube.ring].filter((o) => !o.visible);
    hidden.forEach((o) => (o.visible = true));
    // The bloom passes' full-screen materials are not in the scene; attach them to
    // throwaway quads for the compile so they don't compile synchronously on frame 1.
    const quadGeo = new PlaneGeometry(1, 1);
    const quads = (post?.materials() ?? []).map((m) => {
      const q = new Mesh(quadGeo, m);
      q.frustumCulled = false;
      scene.add(q);
      return q;
    });
    // With bloom, the scene renders into an offscreen target, which uses different
    // shader variants (no tone mapping) — compile against that target.
    renderer.setRenderTarget(post ? post.composer.readBuffer : null);
    // Parallel compile where the browser supports it (Chrome); plain compile elsewhere
    // (Firefox/Safari lack KHR_parallel_shader_compile and three.js would warn).
    if (renderer.extensions.has('KHR_parallel_shader_compile')) {
      try {
        await renderer.compileAsync(scene, rig.camera);
      } catch {
        renderer.compile(scene, rig.camera);
      }
    } else {
      renderer.compile(scene, rig.camera);
    }
    renderer.setRenderTarget(null);
    // Also compile the direct-to-screen variants. The governor can turn bloom off
    // mid-scroll; without this every material would recompile in that frame.
    if (post) renderer.compile(scene, rig.camera);
    quads.forEach((q) => scene.remove(q));
    quadGeo.dispose();
    await yieldToMain();
    // Render once with everything visible, through the same path as real frames
    // (uploads geometry, textures and the shadow/bloom variants), then restore.
    performance.mark('tkm:warm-render');
    // Draw everything once regardless of the frustum, so geometry for shots later
    // in the page (the office, the far props) is on the GPU before the first scroll.
    const culled: Object3D[] = [];
    scene.traverse((o) => {
      if (o.frustumCulled) {
        o.frustumCulled = false;
        culled.push(o);
      }
    });
    if (post) post.render();
    else renderer.render(scene, rig.camera);
    for (const o of culled) o.frustumCulled = true;
    performance.mark('tkm:warm-rendered');
    hidden.forEach((o) => (o.visible = false));
    await yieldToMain();
    performance.mark('tkm:first-frame');
    frame(f);
    performance.mark('tkm:first-framed');
  }

  function info(): SceneInfo {
    return {
      tier,
      dpr,
      bloom: !!post,
      shadows: renderer.shadowMap.enabled,
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      fps: Math.round(governor.fps),
    };
  }

  function dispose() {
    post?.dispose();
    cube.dispose();
    desk.dispose();
    room.dispose();
    office.dispose();
    path.dispose();
    env?.dispose();
    renderer.dispose();
  }

  return { renderer, frame, resize, hitCube, warmUp, info, dispose };
}

export type World = Awaited<ReturnType<typeof createScene>>;
