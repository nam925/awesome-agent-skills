// Key (cool moonlight, the only shadow caster), the cube's practical point light, and a faint fill.
import { Color, DirectionalLight, HemisphereLight, PointLight } from 'three';
import { CUBE_CENTER_Y } from '../../content/chapters';
import type { Quality } from '../quality';

export function createLights(q: Quality, glowColor: Color) {
  const key = new DirectionalLight(new Color('#cfd2da'), 0.45);
  key.position.set(-1.1, 1.9, 1.3);
  key.target.position.set(0, 0, 0);
  key.castShadow = q.shadows;
  if (q.shadows) {
    key.shadow.mapSize.set(1024, 1024);
    const s = key.shadow.camera;
    s.left = -0.25;
    s.right = 0.25;
    s.top = 0.25;
    s.bottom = -0.25;
    s.near = 1.5;
    s.far = 3.5;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.002;
    key.shadow.radius = 4;
  }

  const glow = new PointLight(glowColor.clone(), 0.06, 0, 2);
  glow.position.set(0, CUBE_CENTER_Y, 0);

  const fill = new HemisphereLight(new Color('#4a4038'), new Color('#1c1612'), 0.16);

  return { key, glow, fill, all: [key, key.target, glow, fill] };
}
