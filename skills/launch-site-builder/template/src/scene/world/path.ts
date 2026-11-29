// Chapter 3: the data path. Four small lit stations on the desk and a tube of
// light running GitHub Action -> relay -> phone -> Bluetooth -> cube.
import {
  AdditiveBlending,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CUBE_CENTER_Y, PATH_STEPS } from '../../content/chapters';
import type { Quality } from '../quality';
import vert from '../shaders/common.vert.glsl?raw';
import pathFrag from '../shaders/path.frag.glsl?raw';

export const STATION_POS: Vector3[] = [
  new Vector3(-0.64, 0, -0.2), // GitHub Action
  new Vector3(-0.45, 0, -0.03), // relay
  new Vector3(-0.28, 0, 0.11), // phone
  new Vector3(-0.13, 0, 0.06), // Bluetooth
];

export function createPath(q: Quality, glowColor: Color) {
  const group = new Group();
  group.name = 'pathStations';

  // One shared dark anodised material for all station bodies.
  const bodyMat = new MeshStandardMaterial({
    color: new Color('#5a4c40'),
    metalness: 0.35,
    roughness: 0.45,
    envMapIntensity: 1.4,
    emissive: new Color('#1c1612'),
  });

  const action = new Mesh(new RoundedBoxGeometry(0.075, 0.014, 0.052, 2, 0.003), bodyMat);
  action.position.copy(STATION_POS[0]).setY(0.007);

  const relay = new Mesh(new CylinderGeometry(0.018, 0.022, 0.075, 20), bodyMat);
  relay.position.copy(STATION_POS[1]).setY(0.0375);

  const phone = new Mesh(new RoundedBoxGeometry(0.038, 0.078, 0.007, 2, 0.003), bodyMat);
  phone.position.copy(STATION_POS[2]).setY(0.04);
  phone.rotation.set(-0.25, 0.35, 0);

  const bt = new Mesh(new TorusGeometry(0.016, 0.0022, 8, 40), bodyMat);
  bt.position.copy(STATION_POS[3]).setY(0.03);
  bt.rotation.y = 0.6;

  group.add(action, relay, phone, bt);

  // Station LEDs: one InstancedMesh (one draw call), per-instance colour.
  const ledMat = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const leds = new InstancedMesh(new SphereGeometry(0.0042, 12, 8), ledMat, 4);
  const ledPos = [
    new Vector3().copy(STATION_POS[0]).setY(0.016),
    new Vector3().copy(STATION_POS[1]).setY(0.08),
    new Vector3().copy(STATION_POS[2]).add(new Vector3(0, 0.083, -0.01)),
    new Vector3().copy(STATION_POS[3]).setY(0.05),
  ];
  const m = new Matrix4();
  ledPos.forEach((p, i) => {
    m.makeTranslation(p.x, p.y, p.z);
    leds.setMatrixAt(i, m);
    leds.setColorAt(i, new Color(0.05, 0.05, 0.05));
  });
  group.add(leds);

  // Path curve through the stations into the cube.
  const pts = [
    ledPos[0].clone().add(new Vector3(0.03, -0.006, 0)),
    new Vector3(-0.55, 0.004, -0.14),
    ledPos[1].clone().setY(0.03),
    new Vector3(-0.36, 0.005, 0.07),
    ledPos[2].clone().setY(0.03),
    new Vector3(-0.2, 0.02, 0.1),
    ledPos[3].clone(),
    new Vector3(-0.05, CUBE_CENTER_Y * 0.9, 0.02),
    new Vector3(-0.02, CUBE_CENTER_Y, 0),
  ];
  const curve = new CatmullRomCurve3(pts, false, 'centripetal');
  const pathUniforms = { uColor: { value: glowColor }, uPacket: { value: 0 }, uOpacity: { value: 0 } };
  const tube = new Mesh(
    new TubeGeometry(curve, q.tubeSegments, 0.0013, 6, false),
    new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: pathFrag,
      uniforms: pathUniforms,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  tube.name = 'pathLine';
  group.add(tube);

  // Packet progress thresholds (when each station lights, SPEC 4.3) and the
  // arc-length position of each station on the tube, so the light arrives
  // exactly as the LED turns on.
  const stationU = PATH_STEPS.map((s) => s.at);
  const arcU = ledPos.map((p) => {
    let best = 0;
    let bestD = Infinity;
    const tmp = new Vector3();
    for (let i = 0; i <= 400; i++) {
      curve.getPointAt(i / 400, tmp);
      const d = tmp.distanceToSquared(p);
      if (d < bestD) {
        bestD = d;
        best = i / 400;
      }
    }
    return best;
  });
  const fromP = [0, ...stationU, 1];
  const toU = [0, ...arcU, 1];
  const packetToU = (p: number) => {
    for (let i = 0; i < fromP.length - 1; i++) {
      if (p <= fromP[i + 1]) return toU[i] + (toU[i + 1] - toU[i]) * ((p - fromP[i]) / (fromP[i + 1] - fromP[i]));
    }
    return 1;
  };

  const tmpColor = new Color();
  const bodies: Object3D[] = [action, relay, phone, bt];

  return {
    group,
    uniforms: pathUniforms,
    /** visibility 0..1, packet 0..1 */
    update(visibility: number, packet: number, glow: Color) {
      group.visible = visibility > 0.001;
      if (!group.visible) return;
      const s = 0.6 + 0.4 * visibility;
      for (const b of bodies) b.scale.setScalar(s);
      pathUniforms.uOpacity.value = visibility;
      pathUniforms.uPacket.value = packetToU(packet);
      stationU.forEach((u, i) => {
        const lit = packet >= u ? 1 : Math.max(0, 1 - (u - packet) / 0.05) * 0.6;
        tmpColor.copy(glow).multiplyScalar(0.06 + 2.2 * lit * visibility);
        leds.setColorAt(i, tmpColor);
      });
      if (leds.instanceColor) leds.instanceColor.needsUpdate = true;
    },
    dispose() {
      group.traverse((o) => {
        const mm = o as Mesh;
        mm.geometry?.dispose();
      });
      bodyMat.dispose();
      ledMat.dispose();
      (tube.material as ShaderMaterial).dispose();
    },
  };
}
