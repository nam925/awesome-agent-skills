// The place around the hero desk: a night window onto the city, a polished floor,
// rows of colleagues' desks each with its own cube at its own level, the hero
// desk's props (monitors, keyboard, lamp, mug), and dust in the lamp light.
// Authored in 6 cm units (1 unit = one cube) and scaled to metres, so the rest of
// the scene (metres) is unchanged. Everything is code-generated.
//
// Draw-call budget (SPEC 6): static parts are merged into a few vertex-coloured
// meshes, the city is one composited plate, the bokeh is one point cloud, and
// the colleague desks are instanced. Phones get plain boxes and fewer extras.
// Fill-rate budget: everything but the brass uses Lambert, and there is no extra
// light (the lamp's pool is a decal).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Quality } from '../quality';
import { floorTexture, monitorTexture, radialTexture, rng, skylineTexture, skyTexture } from '../textures/office';
import { GLOW_STOPS } from '../../content/chapters';

/** Metres per authoring unit. */
export const U = 0.06;
const WINDOW_Z = -36;
const FLOOR_Y = -12.5;

/** Colleague desks and the share of credit left on each cube (0..1). */
const COLS = [-80, -40, 0, 40, 80];
const ROWS = [36, 72, 108];
const LEFT = [
  [0.72, 0.28, 0.91, 0.15, 0.58],
  [0.44, 0.81, 0.09, 0.63, 0.34],
  [0.97, 0.22, 0.49, 0.12, 0.76],
];

/** Same ramp as the hero cube (0 = plenty, 1 = running out), sampled in sRGB. */
function rampColor(used: number, out: THREE.Color) {
  const stops = GLOW_STOPS;
  let i = 0;
  while (i < stops.length - 2 && used > stops[i + 1].at) i++;
  const a = stops[i];
  const b = stops[i + 1];
  const t = Math.min(1, Math.max(0, (used - a.at) / (b.at - a.at)));
  return out.set(a.hex).lerp(new THREE.Color(b.hex), t);
}

// ---------- merge helpers ----------
const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s: number | [number, number, number] = 1) => {
  const sc = Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), sc);
};
const mul = (...ms: THREE.Matrix4[]) => ms.reduce((a, b) => a.clone().multiply(b));

/** Clone, transform and vertex-colour a geometry so it can be merged with others. */
function part(geo: THREE.BufferGeometry, color: string, m: THREE.Matrix4) {
  const g = (geo.index ? geo.toNonIndexed() : geo.clone()) as THREE.BufferGeometry;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
  g.applyMatrix4(m);
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(arr, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}
function merged(parts: THREE.BufferGeometry[]) {
  const g = mergeGeometries(parts, false)!;
  parts.forEach((p) => p.dispose());
  return g;
}

/** Sky and four skyline layers flattened onto one plate, as seen from the desk. */
function cityPlate(mobile: boolean) {
  const W = 1418;
  const TOP = 270;
  const BOTTOM = -310;
  const H = TOP - BOTTOM;
  const cw = mobile ? 1024 : 2048;
  const ch = Math.round((cw * H) / W);
  const cv = document.createElement('canvas');
  cv.width = cw;
  cv.height = ch;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, cw, ch);
  const sky = skyTexture();
  ctx.globalAlpha = 0.64;
  ctx.drawImage(sky.image as HTMLCanvasElement, 0, 0, cw, ((TOP + 150) / H) * ch);
  ctx.globalAlpha = 1;
  sky.dispose();
  // Each layer is projected onto the plate from roughly the desk's eye height.
  const eyeY = 2;
  const layers: [number, number, string, number, string, number][] = [
    [-210, 41, '#1a2448', 0.1, 'rgba(110,86,128,0.7)', -48],
    [-150, 42, '#111a38', 0.14, 'rgba(80,70,120,0.55)', -52],
    [-100, 43, '#0a1126', 0.2, 'rgba(50,56,100,0.4)', -56],
    [-66, 44, '#060a18', 0.26, 'rgba(26,34,70,0.25)', -58],
  ];
  for (const [z, seed, body, lit, haze, y] of layers) {
    const s = Math.abs(z) / 66;
    const h = 130 * s * 0.6;
    const cy = y + h / 2 - 8 * s;
    const k = 300 / Math.abs(z);
    const cy2 = eyeY + (cy - eyeY) * k;
    const h2 = h * k;
    const t = skylineTexture(seed, body, lit, haze);
    ctx.drawImage(t.image as HTMLCanvasElement, 0, ((TOP - (cy2 + h2 / 2)) / H) * ch, cw, (h2 / H) * ch);
    t.dispose();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, W, H, cy: (TOP + BOTTOM) / 2 };
}

export function createOffice(q: Quality) {
  const mobile = q.tier === 'mobile';
  const root = new THREE.Group();
  root.name = 'office';
  const g = new THREE.Group();
  g.scale.setScalar(U);
  root.add(g);
  const disposables: { dispose(): void }[] = [];
  const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);
  const add = <T extends THREE.Object3D>(m: T) => (g.add(m), m);
  // Phones use plain boxes; desktop gets rounded edges on the hero props.
  const box = (w: number, h: number, d: number, r = 0.08): THREE.BufferGeometry =>
    mobile ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));

  // ---- City beyond the window: one plate (1 draw call) ----
  const city = cityPlate(mobile);
  const plate = new THREE.Mesh(
    track(new THREE.PlaneGeometry(city.W, city.H)),
    track(new THREE.MeshBasicMaterial({ map: track(city.tex), fog: false, toneMapped: false, color: '#7a7076' })),
  );
  plate.position.set(0, city.cy, -300);
  add(plate);

  // ---- Out-of-focus city lights: one point cloud ----
  const r = rng(99);
  const BOKEH = mobile ? 28 : 64;
  const bPos = new Float32Array(BOKEH * 3);
  const bCol = new Float32Array(BOKEH * 3);
  const bSize = new Float32Array(BOKEH);
  const bSeed = new Float32Array(BOKEH);
  const palette = ['#ffb87a', '#ffd39b', '#8fb4ff', '#ff8fb0', '#b7d0ff'].map((h) => new THREE.Color(h));
  for (let i = 0; i < BOKEH; i++) {
    bPos.set([-90 + r() * 180, -10 + r() * 30, WINDOW_Z - 8 - r() * 24], i * 3);
    palette[Math.floor(r() * palette.length)].toArray(bCol, i * 3);
    bSize[i] = 1.2 + r() * 4;
    bSeed[i] = r();
  }
  const bGeo = track(new THREE.BufferGeometry());
  bGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  bGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3));
  bGeo.setAttribute('aSize', new THREE.BufferAttribute(bSize, 1));
  bGeo.setAttribute('aSeed', new THREE.BufferAttribute(bSeed, 1));
  const bokehU = { uTime: { value: 0 }, uViewH: { value: 900 } };
  add(
    new THREE.Points(
      bGeo,
      track(
        new THREE.ShaderMaterial({
          uniforms: bokehU,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          vertexColors: true,
          vertexShader: /* glsl */ `
            attribute float aSize; attribute float aSeed; uniform float uTime; uniform float uViewH;
            varying vec3 vColor; varying float vA;
            void main() {
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              // World diameter (after the group's scale) to pixels.
              float world = aSize * length(modelMatrix[0].xyz);
              gl_PointSize = clamp(world * projectionMatrix[1][1] * uViewH * 0.5 / -mv.z, 1.0, 160.0);
              vA = (0.03 + 0.08 * aSeed) * (0.75 + 0.25 * sin(uTime * 0.6 + aSeed * 40.0));
              vColor = color;
              gl_Position = projectionMatrix * mv;
            }`,
          fragmentShader: /* glsl */ `
            varying vec3 vColor; varying float vA;
            void main() {
              float d = length(gl_PointCoord - 0.5) * 2.0;
              float disc = smoothstep(1.0, 0.86, d);
              float rim = smoothstep(0.7, 0.92, d) * disc;
              float a = (0.55 * disc + 0.35 * rim) * vA * 5.0;
              gl_FragColor = vec4(vColor * a, a);
            }`,
        }),
      ),
    ),
  );

  // ---- Window frame and side walls (1 draw call) ----
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const frameParts: THREE.BufferGeometry[] = [];
  const fb = (w: number, h: number, d: number, x: number, y: number, z: number, c = '#120e0c') =>
    frameParts.push(part(unitBox, c, M(x, y, z, 0, 0, 0, [w, h, d])));
  for (let x = -120; x <= 120; x += 30) fb(1.4, 72, 1.6, x, FLOOR_Y + 36, WINDOW_Z);
  fb(260, 1.4, 3, 0, FLOOR_Y + 0.7, WINDOW_Z);
  fb(260, 2, 2, 0, 24, WINDOW_Z);
  fb(260, 0.9, 1.2, 0, 12, WINDOW_Z);
  fb(1, 80, 400, -130, FLOOR_Y + 40, 150, '#0e0b09');
  fb(1, 80, 400, 130, FLOOR_Y + 40, 150, '#0e0b09');
  add(new THREE.Mesh(track(merged(frameParts)), track(new THREE.MeshLambertMaterial({ vertexColors: true }))));

  // ---- Floor ----
  const ft = track(floorTexture());
  ft.repeat.set(40, 40);
  const floor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(520, 520)),
    track(new THREE.MeshLambertMaterial({ map: ft, color: '#8a7a70' })),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, FLOOR_Y, 120);
  add(floor);

  // ---- Colleagues' desks (instanced, plain boxes) ----
  const desks: { x: number; z: number; used: number }[] = [];
  ROWS.forEach((z, ri) => COLS.forEach((x, ci) => desks.push({ x, z, used: 1 - LEFT[ri][ci] })));
  const N = desks.length;
  const inst = (geo: THREE.BufferGeometry, mat: THREE.Material) => add(new THREE.InstancedMesh(track(geo), track(mat), N));
  // Top + leg panel, and seat + back, each merged into one instanced geometry.
  const deskGeo = merged([
    part(unitBox, '#3b2a1f', M(0, -0.6, 0, 0, 0, 0, [36, 1.2, 22])),
    part(unitBox, '#15110e', M(0, -6.85, 0, 0, 0, 0, [34, 11.3, 1])),
  ]);
  const deskMesh = inst(deskGeo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  const chairGeo = merged([
    part(unitBox, '#0b0807', M(0, 0, 0, 0, 0, 0, [8, 1.2, 8])),
    part(unitBox, '#0b0807', M(0, 3.2, 3.8, 0, 0, 0, [8, 6, 1.2])),
  ]);
  const chairMesh = inst(chairGeo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  const monMesh = inst(
    new THREE.BoxGeometry(12.8, 7.5, 0.5),
    new THREE.MeshLambertMaterial({ color: '#0e0c0b', emissive: '#1b2030', emissiveIntensity: 0.3 }),
  );
  const cubes = inst(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ toneMapped: false }));
  const poolTex = track(radialTexture());
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.5 });
  const deskPools = inst(new THREE.PlaneGeometry(22, 22), poolMat);
  let floorPools: THREE.InstancedMesh | null = null;
  if (!mobile) {
    const fm = poolMat.clone();
    fm.opacity = 0.28;
    floorPools = inst(new THREE.PlaneGeometry(64, 64), fm);
  }

  const m4 = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const eul = new THREE.Euler();
  const sc = new THREE.Vector3();
  const v = new THREE.Vector3();
  const place = (mesh: THREE.InstancedMesh, i: number, p: THREE.Vector3, rotY = 0, rotX = 0, s = 1) => {
    eul.set(rotX, rotY, 0);
    quat.setFromEuler(eul);
    m4.compose(p, quat, sc.setScalar(s));
    mesh.setMatrixAt(i, m4);
  };
  desks.forEach((d, i) => {
    place(deskMesh, i, v.set(d.x, 0, d.z));
    place(monMesh, i, v.set(d.x + (i % 2 ? 4 : -4), 5.4, d.z - 8), ((i % 3) - 1) * 0.12);
    place(chairMesh, i, v.set(d.x + (((i * 7) % 5) - 2) * 0.8, -5.5, d.z + 13), (((i * 3) % 7) - 3) * 0.12);
    place(cubes, i, v.set(d.x + 3, 1.3, d.z + 1.5), 0.3 + (i % 5) * 0.2, 0, 2.6);
    place(deskPools, i, v.set(d.x + 3, 0.05, d.z + 1.5), 0, -Math.PI / 2);
    if (floorPools) place(floorPools, i, v.set(d.x, FLOOR_Y + 0.05, d.z + 2), 0, -Math.PI / 2);
  });
  const colors = desks.map((d) => rampColor(d.used, new THREE.Color()).multiplyScalar(1.6));
  const tmp = new THREE.Color();
  colors.forEach((c, i) => {
    cubes.setColorAt(i, c);
    deskPools.setColorAt(i, c);
    floorPools?.setColorAt(i, c);
  });
  for (const m of [deskMesh, chairMesh, monMesh, cubes, deskPools, floorPools]) if (m) m.instanceMatrix.needsUpdate = true;

  // ---- Hero desk props, merged by material ----
  const props: THREE.BufferGeometry[] = [];
  const brassParts: THREE.BufferGeometry[] = [];
  const P = (geo: THREE.BufferGeometry, color: string, m: THREE.Matrix4, list = props) => {
    list.push(part(geo, color, m));
    geo.dispose();
  };
  // Legs and apron (the walnut top itself is desk.ts).
  for (const [x, z] of [[-21, -10], [21, -10], [-21, 10], [21, 10]]) P(box(1.2, 11.3, 1.2, 0.1), '#15110e', M(x, -6.85, z));
  P(box(44, 1.4, 22, 0.1), '#24170f', M(0, -1.3, 0));

  // Monitors: bezels and stands here; the two screens are separate (own textures).
  const monitorAt = (x: number, z: number, ry: number) => {
    const base = M(x, 7.2, z, 0, ry, 0);
    P(box(12.8, 7.5, 0.5, 0.14), '#0c0a09', base);
    P(box(1, 4.2, 0.6, 0.1), '#16120f', mul(base, M(0, -5.1, -0.45)));
    P(box(5.8, 0.3, 3.4, 0.1), '#16120f', mul(base, M(0, -7.1, -0.1)));
    return base;
  };
  const screensAt: [THREE.Matrix4, number, 'code' | 'dash', string][] = [
    [monitorAt(-8.6, -9, 0.2), 11, 'code', '#6f7590'],
    [monitorAt(7.6, -9.5, -0.22), 23, 'dash', '#7a7f96'],
  ];
  for (const [mat, seed, variant, tint] of screensAt) {
    const s = new THREE.Mesh(
      track(new THREE.PlaneGeometry(12.2, 6.9)),
      track(new THREE.MeshBasicMaterial({ map: track(monitorTexture(seed, variant)), toneMapped: false, color: tint })),
    );
    s.applyMatrix4(mul(mat, M(0, 0, 0.26)));
    add(s);
  }

  // Keyboard (about 46 cm) and mouse, front left: clear of the close shots and the data path.
  const kb = M(-9.2, 0.12, 7, 0, 0.08, 0, 0.5);
  P(box(15.4, 0.5, 5.6, 0.2), '#14110f', kb);
  if (!mobile) {
    const keyGeo = new THREE.BoxGeometry(0.92, 0.34, 0.92);
    [14, 14, 13, 12].forEach((count, ri) => {
      const rowW = count * 1.02;
      for (let i = 0; i < count; i++) props.push(part(keyGeo, '#221d1a', mul(kb, M(-rowW / 2 + i * 1.02 + 0.51 + (ri === 2 ? 0.3 : 0), 0.4, -2.0 + ri * 1.02))));
    });
    keyGeo.dispose();
  }
  P(box(2.1, 0.8, 3.3, 0.35), '#191513', M(-3.6, 0.22, 7.4, 0, -0.12, 0, 0.55));

  // Notebook, front right.
  const nb = M(16, 0.07, 1.5, 0, -0.35, 0, 0.45);
  P(box(8.6, 0.3, 11.6, 0.05), '#2a1a14', nb);
  P(box(8.2, 0.22, 11.2, 0.03), '#4a443d', mul(nb, M(0, 0.13, 0)));

  // Mug (about 9 cm) with coffee, back left by the lamp.
  const MUG: [number, number] = [-16, -6];
  const profile = [[0, 0], [1.05, 0], [1.12, 0.1], [1.12, 2.6], [1.0, 2.62], [1.0, 0.3], [0, 0.3]].map(
    ([x, y]) => new THREE.Vector2(x * 0.7, y * 0.7),
  );
  P(new THREE.LatheGeometry(profile, mobile ? 16 : 28), '#d9d2c4', M(MUG[0], 0, MUG[1]));
  P(new THREE.TorusGeometry(0.43, 0.11, 8, 16, Math.PI), '#d9d2c4', M(MUG[0] + 0.74, 1.05, MUG[1], 0, 0, -Math.PI / 2));
  P(new THREE.CircleGeometry(0.69, 20), '#2a160d', M(MUG[0], 1.54, MUG[1], -Math.PI / 2));

  // Brass lamp, back left, arm pointing back over the desk edge.
  const lamp = M(-20, 0, -10, 0, 1.6, 0);
  P(new THREE.CylinderGeometry(2.3, 2.5, 0.45, mobile ? 16 : 32), '#16120f', mul(lamp, M(0, 0.22, 0)));
  P(new THREE.CylinderGeometry(0.17, 0.17, 10.5, 8), '#a8884f', mul(lamp, M(1.7, 5.4, 0, 0, 0, -0.32)), brassParts);
  P(new THREE.CylinderGeometry(0.15, 0.15, 9.2, 8), '#a8884f', mul(lamp, M(6.1, 11.9, 0, 0, 0, 1.18)), brassParts);
  const head = mul(lamp, M(10.6, 13.6, 0, 0, 0, -0.5));
  P(new THREE.CylinderGeometry(0.7, 2.4, 2.6, mobile ? 16 : 32, 1, true), '#c9b28a', mul(head, M(0, -1.3, 0)), brassParts);

  add(new THREE.Mesh(track(merged(props)), track(new THREE.MeshLambertMaterial({ vertexColors: true }))));
  add(
    new THREE.Mesh(
      track(merged(brassParts)),
      track(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.85, side: THREE.DoubleSide })),
    ),
  );
  unitBox.dispose();

  // Bulb and its glow (desktop; phones keep under 30 draw calls).
  const bulbPos = new THREE.Vector3(0, -1.7, 0).applyMatrix4(head);
  if (!mobile) {
    const bulb = add(new THREE.Mesh(track(new THREE.SphereGeometry(0.75, 12, 8)), track(new THREE.MeshBasicMaterial({ color: '#ffd9a8', toneMapped: false }))));
    bulb.position.copy(bulbPos);
    const lampGlow = add(
      new THREE.Sprite(
        track(new THREE.SpriteMaterial({ map: poolTex, color: '#ffb27a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.45 })),
      ),
    );
    lampGlow.scale.setScalar(9);
    lampGlow.position.copy(bulbPos).add(new THREE.Vector3(0, -1, 0));
  }

  // The lamp's warm pool on the desk is a decal, not a light: a spot light would
  // add its cost to every lit pixel in the scene. Desktop only.
  if (!mobile) {
    const lampPool = add(
      new THREE.Mesh(
        track(new THREE.PlaneGeometry(16, 16)),
        track(new THREE.MeshBasicMaterial({ map: poolTex, color: '#ffb27a', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.32 })),
      ),
    );
    lampPool.rotation.x = -Math.PI / 2;
    lampPool.position.set(-17.5, 0.03, 3.7);
    lampPool.renderOrder = 1;
  }

  // Steam over the mug (desktop).
  const steam: THREE.Sprite[] = [];
  if (!mobile) {
    for (let i = 0; i < 3; i++) {
      steam.push(add(new THREE.Sprite(track(new THREE.SpriteMaterial({ map: poolTex, color: '#e8dccb', transparent: true, depthWrite: false, opacity: 0 })))));
    }
  }

  // ---- Dust in the lamp light (desktop) ----
  let dustU: { uTime: { value: number } } | null = null;
  if (!mobile) {
    const DUST = 200;
    const pos = new Float32Array(DUST * 3);
    const seed = new Float32Array(DUST);
    const dr = rng(5);
    for (let i = 0; i < DUST; i++) {
      pos.set([-24 + dr() * 30, 0.5 + dr() * 12, -12 + dr() * 20], i * 3);
      seed[i] = dr();
    }
    const geo = track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    const u = { uTime: { value: 0 }, uColor: { value: new THREE.Color('#ffcf9a') } };
    dustU = u;
    add(
      new THREE.Points(
        geo,
        track(
          new THREE.ShaderMaterial({
            uniforms: u,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexShader: /* glsl */ `
              attribute float aSeed; uniform float uTime; varying float vA;
              void main() {
                vec3 p = position;
                p.y += sin(uTime * 0.2 + aSeed * 6.28) * 0.7;
                p.x += sin(uTime * 0.13 + aSeed * 12.0) * 0.9;
                p.z += cos(uTime * 0.11 + aSeed * 9.0) * 0.9;
                vec4 mv = modelViewMatrix * vec4(p, 1.0);
                gl_PointSize = clamp(2.6 * (0.6 + aSeed) * (0.36 / -mv.z), 1.0, 7.0);
                vA = 0.25 + 0.75 * fract(aSeed * 7.0);
                gl_Position = projectionMatrix * mv;
              }`,
            fragmentShader: /* glsl */ `
              uniform vec3 uColor; varying float vA;
              void main() {
                float d = length(gl_PointCoord - 0.5);
                float a = smoothstep(0.5, 0.0, d) * vA * 0.55;
                gl_FragColor = vec4(uColor * a, a);
              }`,
          }),
        ),
      ),
    );
  }

  /** time: seconds; reduce: hold everything still; viewH: drawing-buffer height in px. */
  function update(time: number, reduce: boolean, viewH: number) {
    const t = reduce ? 0 : time;
    bokehU.uTime.value = t;
    bokehU.uViewH.value = viewH;
    if (dustU) dustU.uTime.value = t;
    steam.forEach((s, i) => {
      const k = (t * 0.18 + i / steam.length) % 1;
      s.position.set(MUG[0] + Math.sin(t * 0.9 + i * 2) * 0.35 * k, 2.0 + k * 3.2, MUG[1]);
      s.scale.setScalar(0.9 + k * 2.4);
      (s.material as THREE.SpriteMaterial).opacity = reduce ? 0 : Math.sin(k * Math.PI) * 0.14;
    });
    // Colleagues' cubes breathe; the ones running out pulse harder.
    if (!reduce) {
      desks.forEach((d, i) => {
        const urgency = d.used > 0.75 ? 0.45 : d.used > 0.5 ? 0.16 : 0.06;
        tmp.copy(colors[i]).multiplyScalar(1 + urgency * Math.sin(t * 2.2 + i * 1.7));
        cubes.setColorAt(i, tmp);
        deskPools.setColorAt(i, tmp);
      });
      if (cubes.instanceColor) cubes.instanceColor.needsUpdate = true;
      if (deskPools.instanceColor) deskPools.instanceColor.needsUpdate = true;
    }
  }

  /** Every texture the office uses, so warm-up can upload them before the first scroll. */
  function textures() {
    const out = new Set<THREE.Texture>();
    root.traverse((obj) => {
      const mat = (obj as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      for (const m of Array.isArray(mat) ? mat : mat ? [mat] : []) {
        const map = (m as THREE.MeshBasicMaterial).map;
        if (map) out.add(map);
      }
    });
    return [...out];
  }

  return {
    group: root,
    update,
    textures,
    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
