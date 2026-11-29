// Desktop-only bloom chain (SPEC 3.2): RenderPass -> UnrealBloomPass -> OutputPass.
import { ShaderMaterial, Vector2, type Camera, type Material, type Scene, type WebGLRenderer } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export function createPost(renderer: WebGLRenderer, scene: Scene, camera: Camera, w: number, h: number) {
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(w, h), 0.6, 0.55, 0.85);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  /** Every ShaderMaterial the passes own, so they can be compiled ahead of time. */
  function materials() {
    const out: Material[] = [];
    const visit = (v: unknown) => {
      if (v instanceof ShaderMaterial) out.push(v);
      else if (Array.isArray(v)) v.forEach(visit);
    };
    for (const pass of composer.passes) for (const v of Object.values(pass)) visit(v);
    return out;
  }

  return {
    composer,
    materials,
    setSize(width: number, height: number, dpr: number) {
      composer.setPixelRatio(dpr);
      composer.setSize(width, height);
    },
    render() {
      composer.render();
    },
    dispose() {
      bloom.dispose();
      composer.dispose();
    },
  };
}
