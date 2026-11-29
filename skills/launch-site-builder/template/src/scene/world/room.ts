// Room box tinted by the glow, and the code-built PMREM "studio" environment:
// a dark box with three bright window cards (3d-metal-material) so metal and
// clearcoat have hard-edged reflections instead of grey plastic.
import {
  BackSide,
  BoxGeometry,
  Color,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  type Texture,
  type WebGLRenderer,
} from 'three';
import vert from '../shaders/common.vert.glsl?raw';
import roomFrag from '../shaders/room.frag.glsl?raw';

export function createRoom(glowColor: Color) {
  const uniforms = {
    uBase: { value: new Color('#1C1612') }, // Color() converts sRGB hex to linear
    uColor: { value: glowColor },
    uSpill: { value: 0.08 },
  };
  const mesh = new Mesh(
    new BoxGeometry(8, 4, 6),
    new ShaderMaterial({ vertexShader: vert, fragmentShader: roomFrag, uniforms, side: BackSide, depthWrite: false }),
  );
  // Back wall at z = -1.25, right behind the far edge of the desk.
  mesh.position.set(0, 1.6, 1.75);
  mesh.renderOrder = -1;
  mesh.name = 'room';
  return {
    mesh,
    dispose() {
      mesh.geometry.dispose();
      (mesh.material as ShaderMaterial).dispose();
    },
  };
}

export function createStudioEnvironment(renderer: WebGLRenderer): { texture: Texture; dispose(): void } {
  const studio = new Scene();
  const box = new Mesh(new BoxGeometry(6, 4, 6), new MeshBasicMaterial({ color: new Color(0.012, 0.011, 0.01), side: BackSide }));
  box.position.y = 1;
  studio.add(box);

  const cardGeo = new PlaneGeometry(1, 1);
  const cards: [number, number, number, number, number, number][] = [
    // x, y, z, width, height, intensity — each card faces the desk centre
    [-2.2, 1.6, 0.6, 1.4, 2.2, 5],
    [1.8, 2.4, -1.4, 2.2, 0.7, 3.2],
    [0.4, 2.9, 1.8, 1.2, 0.5, 2.2],
  ];
  const mats: MeshBasicMaterial[] = [];
  for (const [x, y, z, w, h, k] of cards) {
    const m = new MeshBasicMaterial({ color: new Color(0.85 * k, 0.9 * k, 1.0 * k) });
    mats.push(m);
    const card = new Mesh(cardGeo, m);
    card.position.set(x, y, z);
    card.scale.set(w, h, 1);
    card.lookAt(0, 0.3, 0);
    studio.add(card);
  }

  const pmrem = new PMREMGenerator(renderer);
  const rt = pmrem.fromScene(studio, 0.035, 0.1, 20, { size: 256 });
  pmrem.dispose();
  box.geometry.dispose();
  (box.material as MeshBasicMaterial).dispose();
  cardGeo.dispose();
  mats.forEach((m) => m.dispose());

  return { texture: rt.texture, dispose: () => rt.dispose() };
}
