// The Tokenometer cube: metal base, glowing frosted body, clear outer shell,
// screen, engraved back plate, base plate, reset ring and halo.
import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BASE_HEIGHT, CUBE_CENTER_Y, CUBE_SIZE } from '../../content/chapters';
import type { Quality } from '../quality';
import vert from '../shaders/common.vert.glsl?raw';
import coreFrag from '../shaders/glowCore.frag.glsl?raw';
import screenFrag from '../shaders/screen.frag.glsl?raw';
import ringFrag from '../shaders/ring.frag.glsl?raw';
import { ScreenCanvas } from '../textures/screenCanvas';
import { backPlateTexture, basePlateTexture, haloTexture } from '../textures/plates';

export interface Cube {
  rig: Group;
  proxy: Mesh;
  screen: ScreenCanvas;
  uniforms: {
    color: Color; // shared linear glow colour object
    core: ShaderMaterial['uniforms'];
    screen: ShaderMaterial['uniforms'];
    ring: ShaderMaterial['uniforms'];
  };
  ring: Mesh;
  halo: Sprite;
  shadowCasters: Mesh[];
  dispose(): void;
}

export function createCube(q: Quality): Cube {
  const color = new Color(0.2, 0.7, 0.4);
  const rig = new Group();
  rig.name = 'cubeRig';
  rig.position.set(0, CUBE_CENTER_Y, 0);
  rig.rotation.order = 'YXZ';

  const half = CUBE_SIZE / 2;

  // Glow core: slightly smaller than the shell.
  const coreGeo = new RoundedBoxGeometry(CUBE_SIZE * 0.965, CUBE_SIZE * 0.965, CUBE_SIZE * 0.965, q.boxSegments, 0.0075);
  const coreUniforms = {
    uColor: { value: color },
    uIntensity: { value: 1 },
    uTime: { value: 0 },
    uBreath: { value: 1 },
    uSize: { value: CUBE_SIZE },
  };
  const coreMat = new ShaderMaterial({ vertexShader: vert, fragmentShader: coreFrag, uniforms: coreUniforms });
  const core = new Mesh(coreGeo, coreMat);
  core.name = 'glowCore';
  rig.add(core);

  // Clear shell: reflections and clearcoat over the glow.
  const shellGeo = new RoundedBoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE, q.boxSegments, 0.008);
  const shellMat = q.physicalShell
    ? new MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.32,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        envMapIntensity: 0.9,
      })
    : new MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, transparent: true, opacity: 0.12, depthWrite: false, envMapIntensity: 0.8 });
  const shell = new Mesh(shellGeo, shellMat);
  shell.name = 'shell';
  shell.renderOrder = 2;
  rig.add(shell);

  // Anodised metal base band (3d-metal-material: metalness 1, varied roughness, lit by PMREM cards).
  const baseGeo = new RoundedBoxGeometry(CUBE_SIZE + 0.002, BASE_HEIGHT, CUBE_SIZE + 0.002, 2, 0.0028);
  // Desktop: true conductor lit by the studio environment. Phones have no
  // environment map, so the base reads as satin anodised (low metalness) instead of black.
  const baseMat =
    q.tier === 'desktop'
      ? new MeshStandardMaterial({ color: new Color('#6e655c'), metalness: 1, roughness: 0.34, envMapIntensity: 1.1 })
      : new MeshStandardMaterial({ color: new Color('#4a423b'), metalness: 0.3, roughness: 0.5 });
  const base = new Mesh(baseGeo, baseMat);
  base.position.y = -half - BASE_HEIGHT / 2;
  base.name = 'base';
  rig.add(base);

  // Screen on the front face.
  const screen = new ScreenCanvas();
  const screenUniforms = {
    uMap: { value: screen.texture },
    uColor: { value: color },
    uOn: { value: 1 },
    uFlip: { value: 0 },
    uGrid: { value: 0.18 },
  };
  const screenMat = new ShaderMaterial({
    vertexShader: vert,
    fragmentShader: screenFrag,
    uniforms: screenUniforms,
    transparent: true,
  });
  const screenSize = CUBE_SIZE * 0.78;
  const screenMesh = new Mesh(new PlaneGeometry(screenSize, screenSize), screenMat);
  screenMesh.position.set(0, 0.001, half + 0.00035);
  screenMesh.renderOrder = 3;
  screenMesh.name = 'screen';
  rig.add(screenMesh);

  // Engraved back plate and base plate share one plane geometry.
  const plateGeo = new PlaneGeometry(CUBE_SIZE * 0.8, CUBE_SIZE * 0.8);
  // Bead-blasted anodised aluminium: low metalness so the engraving reads in a dark room.
  const backMat = new MeshStandardMaterial({
    map: backPlateTexture(),
    metalness: 0.35,
    roughness: 0.5,
    envMapIntensity: 1.2,
  });
  const back = new Mesh(plateGeo, backMat);
  back.position.set(0, 0, -half - 0.00035);
  back.rotation.y = Math.PI;
  back.renderOrder = 3;
  rig.add(back);

  // The base plate faces away from the key light when the cube lies on its side,
  // so it carries a little self-illumination to keep the port and contacts readable.
  const baseTex = basePlateTexture();
  const bottomMat = new MeshStandardMaterial({
    map: baseTex,
    metalness: 0.35,
    roughness: 0.5,
    envMapIntensity: 1.2,
    emissive: new Color(0xffffff),
    emissiveMap: baseTex,
    emissiveIntensity: 0.22,
  });
  const bottom = new Mesh(plateGeo, bottomMat);
  bottom.position.set(0, -half - BASE_HEIGHT - 0.0003, 0);
  bottom.rotation.x = Math.PI / 2;
  rig.add(bottom);

  // Reset reminder ring around the base, on the desk (not part of the rig so it stays flat).
  const ringUniforms = { uColor: { value: color }, uOpacity: { value: 0 } };
  const ring = new Mesh(
    new TorusGeometry(CUBE_SIZE * 0.95, 0.0012, 6, 96),
    new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: ringFrag,
      uniforms: ringUniforms,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.0015;
  ring.name = 'resetRing';

  // Halo sprite: the glow look on phones (no bloom), subtle on desktop. No depth test:
  // the billboard would otherwise be cut by the desk plane, which drew a hard
  // horizontal line across the frame at desk level in every close shot.
  const halo = new Sprite(
    new SpriteMaterial({ map: haloTexture(), color, blending: AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: q.bloom ? 0.35 : 0.85 }),
  );
  halo.scale.setScalar(CUBE_SIZE * (q.bloom ? 4.5 : 5.5));
  halo.renderOrder = 4;
  rig.add(halo);

  // Raycast proxy: a plain box, never rendered.
  const proxy = new Mesh(new BoxGeometry(CUBE_SIZE * 1.2, CUBE_SIZE * 1.3, CUBE_SIZE * 1.2), new MeshBasicMaterial({ visible: false }));
  proxy.name = 'cubeProxy';
  rig.add(proxy);

  const shadowCasters = [core, base];

  return {
    rig,
    proxy,
    screen,
    ring,
    halo,
    shadowCasters,
    uniforms: { color, core: coreUniforms, screen: screenUniforms, ring: ringUniforms },
    dispose() {
      rig.traverse((o) => {
        const m = o as Mesh;
        m.geometry?.dispose();
        const mat = m.material as MeshStandardMaterial | undefined;
        mat?.map?.dispose();
        mat?.dispose?.();
      });
      ring.geometry.dispose();
      (ring.material as ShaderMaterial).dispose();
      screen.dispose();
    },
  };
}

export const CUBE_WORLD_CENTER = new Vector3(0, CUBE_CENTER_Y, 0);
